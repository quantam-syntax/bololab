# Run in a normal PowerShell window with internet access from this project folder.
# Downloads public packages and google/muril-base-cased; requires no API key.
param([ValidateSet(2, 4)][int]$BatchSize = 4)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$pythonExe = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $pythonExe)) {
    Write-Error 'The .venv Python is missing. Create it with Python 3.11+: python -m venv .venv'
    exit 1
}

Write-Host 'Installing the CUDA PyTorch wheel...'
& $pythonExe -m pip install torch --index-url https://download.pytorch.org/whl/cu128
if ($LASTEXITCODE -ne 0) { throw 'PyTorch install failed. Check internet access to download.pytorch.org.' }

Write-Host 'Installing the remaining training packages...'
& $pythonExe -m pip install -r requirements-ml.txt
if ($LASTEXITCODE -ne 0) { throw 'Package install failed. Check internet access to pypi.org.' }

Write-Host 'Training and evaluating MuRIL. The pretrained weights will download from huggingface.co...'
& $pythonExe tools/train_muril.py --batch-size $BatchSize
if ($LASTEXITCODE -ne 0) { throw 'MuRIL training failed. Read the error above; no trained result should be claimed.' }

Write-Host 'Training finished. Review data\intent-muril-report.json before using the model in the app.'
