# เปิด backend (FastAPI) ที่พอร์ต 8000
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$python = Join-Path $root 'venv\Scripts\python.exe'

if (-not (Test-Path $python)) {
  Write-Host "ไม่พบ venv ที่ $python — สร้างใหม่ก่อนแล้วค่อยรัน" -ForegroundColor Red
  exit 1
}

Set-Location $root
& $python -m uvicorn main:app --host 127.0.0.1 --port 8000 @args
