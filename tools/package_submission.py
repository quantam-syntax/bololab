"""Copy only public BoloLab files into an empty local submission folder."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "submission"
ROOT_FILES = (
    ".gitignore", ".dockerignore", "Dockerfile", "docker-compose.yml", "README.md",
    "index.html", "style.css", "style-v2.css", "style-v3.css", "collect.html", "collect.css",
    "tests.html", "tests.js", "extra-tests.js", "extra-command-tests.js", "integration.html", "integration.js", "serve.ps1", "start.ps1",
    "requirements-ml.txt", "train-muril.ps1",
)


def copy(relative):
    source = ROOT / relative
    destination = TARGET / relative
    if not source.is_file() or destination.exists():
        raise SystemExit(f"Missing source or existing destination: {relative}")
    destination.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, destination)


def main():
    if not TARGET.is_dir() or any(TARGET.iterdir()):
        raise SystemExit("submission/ must already exist and be empty; no files were overwritten")
    public = list(ROOT_FILES)
    public += [path.relative_to(ROOT) for path in (ROOT / "docs").glob("*.md")]
    public += [path.relative_to(ROOT) for path in (ROOT / "src").glob("*.js")]
    public += [path.relative_to(ROOT) for path in (ROOT / "tools").iterdir()
               if path.is_file() and path.suffix in {".js", ".py"}]
    public += [path.relative_to(ROOT) for path in (ROOT / "data").glob("intent*") if path.is_file()]
    public.append(Path("output/pdf/BoloLab-pitch-deck.pdf"))
    for relative in public:
        copy(relative)
    print(f"Copied {len(public)} public files to {TARGET}")


if __name__ == "__main__":
    main()
