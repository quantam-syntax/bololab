"""Fine-tune MuRIL for BoloLab setting intent classification.

Requires Python 3.11+, a CUDA PyTorch install, and requirements-ml.txt.
No model is downloaded or trained by the normal keyless app startup.
"""
import argparse
import json
import os
import platform
from pathlib import Path

import numpy as np
import sklearn
import torch
import transformers
from sklearn.metrics import accuracy_score, f1_score
from transformers import (
    AutoModelForSequenceClassification,
    AutoTokenizer,
    DataCollatorWithPadding,
    Trainer,
    TrainingArguments,
)

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
BASE_MODEL = "google/muril-base-cased"
FULL_LABELS = ["amplitude", "angle", "force", "friction", "mass", "pull",
               "speed", "stiffness", "strength", "unknown"]
CORE_LABELS = ["force", "friction", "unknown"]
LABELS = FULL_LABELS


def load_rows(split, data_dir=DATA):
    path = data_dir / f"intent_{split}.jsonl"
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line]


class IntentDataset(torch.utils.data.Dataset):
    def __init__(self, rows, tokenizer):
        self.rows = rows
        self.tokens = tokenizer([row["text"] for row in rows], truncation=True,
                                max_length=96)

    def __len__(self):
        return len(self.rows)

    def __getitem__(self, index):
        item = {key: value[index] for key, value in self.tokens.items()}
        item["labels"] = LABELS.index(self.rows[index]["label"])
        return item


def evaluate(rows, decisions):
    expected = [row["label"] for row in rows]
    unknown = sum(a == "unknown" and b != "unknown" for a, b in zip(expected, decisions))
    valid_indices = [i for i, label in enumerate(expected) if label != "unknown"]
    per_language = {}
    for language in sorted({row["language"] for row in rows}):
        indices = [i for i, row in enumerate(rows) if row["language"] == language]
        per_language[language] = {
            "total": len(indices),
            "accuracy": sum(expected[i] == decisions[i] for i in indices) / len(indices),
        }
    return {
        "accuracy": float(accuracy_score(expected, decisions)),
        "macro_f1": float(f1_score(expected, decisions, labels=LABELS, average="macro", zero_division=0)),
        "valid_command_recovery": sum(expected[i] == decisions[i] for i in valid_indices) / len(valid_indices),
        "false_action_predictions_on_unknown": unknown,
        "by_language": per_language,
        "per_label_f1": dict(zip(LABELS, map(float, f1_score(expected, decisions,
                                                              labels=LABELS, average=None, zero_division=0)))),
    }


def decisions_from_logits(logits, threshold):
    logits = np.asarray(logits)
    shifted = logits - logits.max(axis=1, keepdims=True)
    probabilities = np.exp(shifted)
    probabilities /= probabilities.sum(axis=1, keepdims=True)
    return [LABELS[int(np.argmax(row))] if float(np.max(row)) >= threshold else "unknown"
            for row in probabilities]


def main():
    global LABELS
    parser = argparse.ArgumentParser()
    parser.add_argument("--batch-size", type=int, default=4)
    parser.add_argument("--epochs", type=int, default=10)
    parser.add_argument("--learning-rate", type=float, default=5e-5)
    parser.add_argument("--evaluate-only", action="store_true")
    parser.add_argument("--data-dir", type=Path, default=DATA)
    args = parser.parse_args()
    if not torch.cuda.is_available():
        raise SystemExit("CUDA PyTorch is required for this local training recipe; no training was run.")

    data_dir = args.data_dir.resolve()
    private_data = data_dir != DATA.resolve()
    LABELS = CORE_LABELS if private_data else FULL_LABELS
    train, val, test = (load_rows(split, data_dir) for split in ("train", "val", "test"))
    template_ids = [{row["template_id"] for row in rows} for rows in (train, val, test)]
    if any(template_ids[i] & template_ids[j] for i, j in ((0, 1), (0, 2), (1, 2))):
        raise SystemExit("Data leakage: template IDs overlap between splits")
    if any({row["label"] for row in rows} != set(LABELS) for rows in (train, val, test)):
        raise SystemExit("Every split must contain every label")
    speaker_sets = [{row["speaker_id"] for row in rows if "speaker_id" in row}
                    for rows in (train, val, test)]
    if any(speaker_sets) and (not all(speaker_sets) or any(speaker_sets[i] & speaker_sets[j]
        for i, j in ((0, 1), (0, 2), (1, 2)))):
        raise SystemExit("Speaker leakage or missing speaker IDs across splits")

    output = ROOT / "artifacts" / ("muril-intent-real-v1" if private_data else "muril-intent-v2")
    source = str(output / "best") if args.evaluate_only else BASE_MODEL
    local_only = args.evaluate_only or os.environ.get("HF_HUB_OFFLINE") == "1"
    tokenizer = AutoTokenizer.from_pretrained(source, local_files_only=local_only)
    model = AutoModelForSequenceClassification.from_pretrained(
        source, local_files_only=local_only, num_labels=len(LABELS),
        id2label=dict(enumerate(LABELS)), label2id={name: i for i, name in enumerate(LABELS)}
    )
    arguments = TrainingArguments(
        output_dir=str(output), seed=42, data_seed=42,
        num_train_epochs=args.epochs, learning_rate=args.learning_rate, weight_decay=0.01,
        per_device_train_batch_size=args.batch_size,
        per_device_eval_batch_size=args.batch_size,
        gradient_accumulation_steps=1,
        fp16=True, eval_strategy="epoch", save_strategy="epoch",
        load_best_model_at_end=True, metric_for_best_model="macro_f1",
        greater_is_better=True, save_total_limit=1,
        logging_steps=10, report_to=[], dataloader_num_workers=0,
    )

    def compute_metrics(prediction):
        logits = prediction.predictions[0] if isinstance(prediction.predictions, tuple) else prediction.predictions
        predicted = np.argmax(logits, axis=1)
        return {"macro_f1": f1_score(prediction.label_ids, predicted,
                                      labels=list(range(len(LABELS))), average="macro", zero_division=0)}

    trainer = Trainer(
        model=model, args=arguments,
        train_dataset=IntentDataset(train, tokenizer),
        eval_dataset=IntentDataset(val, tokenizer),
        data_collator=DataCollatorWithPadding(tokenizer),
        processing_class=tokenizer,
        compute_metrics=compute_metrics,
    )
    if not args.evaluate_only:
        trainer.train()
        trainer.save_model(str(output / "best"))
        tokenizer.save_pretrained(str(output / "best"))

    val_logits = trainer.predict(IntentDataset(val, tokenizer)).predictions
    test_logits = trainer.predict(IntentDataset(test, tokenizer)).predictions
    thresholds = [0.10, 0.12, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35,
                  0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 0.95]
    options = [(threshold, evaluate(val, decisions_from_logits(val_logits, threshold)))
               for threshold in thresholds]
    safe = [option for option in options if option[1]["false_action_predictions_on_unknown"] == 0]
    selected = max(safe or options, key=lambda option: option[1]["macro_f1"])[0]
    predictions = decisions_from_logits(test_logits, selected)
    baseline_path = DATA / "intent-local-report.json"
    baseline = (json.loads(baseline_path.read_text(encoding="utf-8"))
                if not private_data and baseline_path.exists() else None)
    baseline_metrics = evaluate(test, baseline["shipped_baseline_decisions"]) if baseline else None
    result = evaluate(test, predictions)
    recovery_gain = (result["valid_command_recovery"] - baseline_metrics["valid_command_recovery"]
                     if baseline_metrics else None)
    passed = (result["macro_f1"] >= 0.85 and result["false_action_predictions_on_unknown"] == 0
              and recovery_gain is not None and recovery_gain >= 0.10)
    report = {
        "model": BASE_MODEL, "labels": LABELS, "threshold": selected,
        "data_provenance": "private_consented_browser_asr" if private_data else "team_authored_templates",
        "training_config": {"epochs": args.epochs, "learning_rate": args.learning_rate,
                            "batch_size": args.batch_size, "gradient_accumulation_steps": 1},
        "train_examples": len(train), "validation_examples": len(val), "test_examples": len(test),
        "validation": evaluate(val, decisions_from_logits(val_logits, selected)),
        "validation_thresholds": [{"threshold": threshold, **metrics}
                                  for threshold, metrics in options],
        "test": result, "baseline_test": baseline_metrics,
        "valid_command_recovery_gain": recovery_gain, "passes_app_gate": passed,
        "errors": [{"text": row["text"], "language": row["language"],
                    "expected": row["label"], "predicted": predictions[i]}
                   for i, row in enumerate(test) if predictions[i] != row["label"]],
        "runtime": {"python": platform.python_version(), "torch": torch.__version__,
                    "transformers": transformers.__version__, "sklearn": sklearn.__version__,
                    "gpu": torch.cuda.get_device_name(0)},
        "limits": ("Self-reported speaker codes and browser ASR transcripts; no learner outcome test."
                   if private_data else
                   "Team-authored templates only; no independent learner speakers or real ASR transcripts."),
    }
    (data_dir / "intent-muril-report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False),
                                                    encoding="utf-8")
    print(json.dumps({"test": result, "recovery_gain": recovery_gain,
                      "passes_app_gate": passed}, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
