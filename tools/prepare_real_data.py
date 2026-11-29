"""Validate consented browser transcripts and make speaker-disjoint private splits.

No data is uploaded. Manually typed or edited entries are excluded.
"""
import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LABELS = {"force", "friction", "unknown"}
LANGUAGES = {"hi", "hinglish", "en"}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=Path, default=ROOT / "data/private/exports")
    parser.add_argument("--output", type=Path, default=ROOT / "data/private/real-v1")
    parser.add_argument("--aliases", type=Path, default=ROOT / "data/private/speaker_aliases.json")
    parser.add_argument("--pilot", action="store_true", help="Prepare a one-speaker audit set without training splits")
    args = parser.parse_args()
    aliases = json.loads(args.aliases.read_text(encoding="utf-8")) if args.aliases.exists() else {}
    if not isinstance(aliases, dict) or any(not isinstance(key, str) or not isinstance(value, str)
                                            for key, value in aliases.items()):
        raise SystemExit("Speaker aliases must be a JSON object mapping old codes to canonical codes")
    files = sorted(args.input.glob("*.json"))
    if not files:
        raise SystemExit(f"No collector JSON exports found in {args.input}")

    accepted, skipped = [], Counter()
    seen_ids, seen_same_speaker = set(), set()
    for file in files:
        payload = json.loads(file.read_text(encoding="utf-8"))
        if payload.get("schema_version") != 1 or not isinstance(payload.get("entries"), list):
            raise SystemExit(f"Invalid collector export: {file}")
        for row in payload["entries"]:
            if not isinstance(row, dict):
                raise SystemExit(f"Invalid entry in {file}")
            if row.get("source") != "browser_speech_recognition":
                skipped["not_unedited_browser_asr"] += 1
                continue
            if row.get("consent") is not True or row.get("meaning_preserved") is not True:
                skipped["missing_review_or_consent"] += 1
                continue
            speaker, text, label, language = (row.get(key) for key in
                                               ("speaker_id", "text", "label", "language"))
            if (not isinstance(speaker, str) or not re.fullmatch(r"[A-Za-z0-9_-]{4,40}", speaker)
                    or not isinstance(text, str) or not 4 <= len(text.strip()) <= 300
                    or label not in LABELS or language not in LANGUAGES):
                raise SystemExit(f"Invalid reviewed entry in {file}: {row.get('id', 'missing id')}")
            speaker = aliases.get(speaker, speaker)
            if not re.fullmatch(r"[A-Za-z0-9_-]{4,40}", speaker):
                raise SystemExit(f"Invalid canonical speaker code for entry in {file}")
            row_id = row.get("id")
            if not isinstance(row_id, str) or not row_id or row_id in seen_ids:
                raise SystemExit(f"Missing or repeated entry id in {file}: {row_id}")
            seen_ids.add(row_id)
            cleaned = " ".join(text.split())
            duplicate_key = (speaker, cleaned.casefold(), label, language)
            if duplicate_key in seen_same_speaker:
                skipped["duplicate_same_speaker"] += 1
                continue
            seen_same_speaker.add(duplicate_key)
            accepted.append({"text": cleaned, "label": label, "language": language,
                             "speaker_id": speaker, "template_id": f"voice_{row_id}",
                             "provenance": "consented_browser_asr_reviewed"})

    speakers = sorted({row["speaker_id"] for row in accepted},
                      key=lambda speaker: hashlib.sha256(speaker.encode()).hexdigest())
    if args.pilot:
        default_output = ROOT / "data/private/real-v1"
        pilot_dir = ROOT / "data/private/pilot-v1" if args.output == default_output else args.output
        pilot_dir.mkdir(parents=True, exist_ok=True)
        (pilot_dir / "intent_pilot.jsonl").write_text(
            "".join(json.dumps(row, ensure_ascii=False) + "\n" for row in accepted), encoding="utf-8")
        manifest = {
            "provenance": "Consented, reviewed browser ASR transcripts only; no audio or names",
            "files_read": len(files), "speakers": len(speakers), "examples": len(accepted),
            "by_label": dict(Counter(row["label"] for row in accepted)),
            "by_language": dict(Counter(row["language"] for row in accepted)),
            "skipped": dict(skipped), "training_ready": False,
            "warning": "One-speaker pilot for audit only. No train/validation/test split or general accuracy claim."
        }
        (pilot_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        print(json.dumps(manifest, indent=2))
        return
    if len(speakers) < 3:
        raise SystemExit(f"Need at least 3 distinct consenting speakers for separate train, validation and test; found {len(speakers)}. No split written.")
    train_end = min(len(speakers) - 2, max(1, round(len(speakers) * .6)))
    val_end = min(len(speakers) - 1, max(train_end + 1, round(len(speakers) * .8)))
    split_speakers = {"train": set(speakers[:train_end]),
                      "val": set(speakers[train_end:val_end]),
                      "test": set(speakers[val_end:])}
    splits = {name: [row for row in accepted if row["speaker_id"] in members]
              for name, members in split_speakers.items()}
    for name, rows in splits.items():
        missing = LABELS - {row["label"] for row in rows}
        if missing:
            raise SystemExit(f"{name} split is missing {', '.join(sorted(missing))}. Collect each setting from every speaker; no split written.")
    phrase_split = {}
    for name, rows in splits.items():
        for row in rows:
            key = row["text"].casefold()
            previous = phrase_split.setdefault(key, name)
            if previous != name:
                raise SystemExit(f"Exact phrase appears across speaker splits: {row['text']!r}. Collect varied wording; no split written.")

    args.output.mkdir(parents=True, exist_ok=True)
    for name, rows in splits.items():
        (args.output / f"intent_{name}.jsonl").write_text(
            "".join(json.dumps(row, ensure_ascii=False) + "\n" for row in rows), encoding="utf-8")
    manifest = {
        "provenance": "Consented, reviewed browser ASR transcripts only; no audio or names",
        "files_read": len(files), "speakers": len(speakers), "skipped": dict(skipped),
        "splits": {name: {"speakers": len(split_speakers[name]), "examples": len(rows),
                          "by_label": dict(Counter(row["label"] for row in rows)),
                          "by_language": dict(Counter(row["language"] for row in rows))}
                   for name, rows in splits.items()},
        "warning": "Speaker codes are self-reported. Browser recognition may use a network service. This split alone does not establish general learner accuracy."
    }
    (args.output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
