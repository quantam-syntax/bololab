"""Focused checks for real-transcript privacy and speaker split rules."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).with_name("prepare_real_data.py")
LABELS = ["force", "friction", "unknown"]


class PreparationChecks(unittest.TestCase):
    def make_export(self, folder, speakers):
        entries = []
        for speaker in speakers:
            for label in LABELS:
                entries.append({"id": f"{speaker}-{label}", "speaker_id": speaker,
                                "text": f"{speaker} {label} natural command 5", "label": label,
                                "language": "hinglish", "source": "browser_speech_recognition",
                                "consent": True, "meaning_preserved": True})
        entries.append({"id": "manual-example", "speaker_id": speakers[0],
                        "text": "typed force 10", "label": "force", "language": "hi",
                        "source": "manual_edited", "consent": True, "meaning_preserved": True})
        (folder / "session.json").write_text(json.dumps({"schema_version": 1, "entries": entries}),
                                             encoding="utf-8")

    def test_disjoint_speakers_and_manual_exclusion(self):
        with tempfile.TemporaryDirectory() as location:
            root = Path(location)
            source, destination = root / "exports", root / "prepared"
            source.mkdir()
            self.make_export(source, ["speaker-a", "speaker-b", "speaker-c"])
            result = subprocess.run([sys.executable, str(SCRIPT), "--input", str(source),
                                     "--output", str(destination)], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            rows = {split: [json.loads(line) for line in
                            (destination / f"intent_{split}.jsonl").read_text(encoding="utf-8").splitlines()]
                    for split in ("train", "val", "test")}
            speaker_sets = [{row["speaker_id"] for row in rows[split]} for split in rows]
            self.assertEqual(sum(len(rows[split]) for split in rows), 9)
            self.assertEqual(len(set.union(*speaker_sets)), 3)
            self.assertEqual(sum(len(group) for group in speaker_sets), 3)
            self.assertTrue(all({row["label"] for row in group} == set(LABELS) for group in rows.values()))
            self.assertTrue(all(row["provenance"] == "consented_browser_asr_reviewed"
                                for group in rows.values() for row in group))

    def test_two_speakers_do_not_create_split(self):
        with tempfile.TemporaryDirectory() as location:
            root = Path(location)
            source, destination = root / "exports", root / "prepared"
            source.mkdir()
            self.make_export(source, ["speaker-a", "speaker-b"])
            result = subprocess.run([sys.executable, str(SCRIPT), "--input", str(source),
                                     "--output", str(destination)], capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("at least 3", result.stderr)
            self.assertFalse(destination.exists())

    def test_single_speaker_pilot_has_no_training_split(self):
        with tempfile.TemporaryDirectory() as location:
            root = Path(location)
            source = root / "exports"
            source.mkdir()
            self.make_export(source, ["speaker-a"])
            result = subprocess.run([sys.executable, str(SCRIPT), "--input", str(source),
                                     "--output", str(root / "pilot"), "--pilot"],
                                    capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            report = json.loads(result.stdout)
            self.assertEqual(report["speakers"], 1)
            self.assertEqual(report["examples"], 3)
            self.assertFalse(report["training_ready"])

    def test_aliases_keep_returning_person_in_one_group(self):
        with tempfile.TemporaryDirectory() as location:
            root = Path(location)
            source = root / "exports"
            source.mkdir()
            self.make_export(source, ["speaker-old", "speaker-new"])
            aliases = root / "aliases.json"
            aliases.write_text(json.dumps({"speaker-new": "speaker-old"}), encoding="utf-8")
            result = subprocess.run([sys.executable, str(SCRIPT), "--input", str(source),
                                     "--output", str(root / "pilot"), "--aliases", str(aliases),
                                     "--pilot"], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            report = json.loads(result.stdout)
            self.assertEqual(report["speakers"], 1)


if __name__ == "__main__":
    unittest.main()
