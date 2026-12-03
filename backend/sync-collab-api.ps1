# Update collab + project folders API on Windows server, then restart AiMentorAPI.
# Run as Administrator:
#   cd E:\aimentor\backend
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\sync-collab-api.ps1
# Or:
#   .\sync-collab-api.cmd

$ErrorActionPreference = 'Continue'
$service = 'AiMentorAPI'
$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

Write-Host ""
Write-Host "=== sync-collab-api ===" -ForegroundColor Cyan
Write-Host "Folder: $root"

function Fail([string]$msg) {
  Write-Host "FAILED: $msg" -ForegroundColor Red
  Write-Host ""
  Write-Host "Manual steps:" -ForegroundColor Yellow
  Write-Host "  1) Copy latest backend files to this server"
  Write-Host "  2) cd $root"
  Write-Host "  3) python migrate_project_collab.py"
  Write-Host "  4) python migrate_project_folders.py"
  Write-Host "  5) Restart-Service $service"
  exit 1
}

Set-Location -LiteralPath $root

$need = @(
  'controllers\collab_controller.py',
  'controllers\chat_controller.py',
  'routers\chat_router.py',
  'models.py',
  'migrate_project_collab.py',
  'migrate_project_folders.py',
  'migrate_session_folder.py',
  'migrate_session_ai_mode.py',
  'main.py'
)
foreach ($rel in $need) {
  $path = Join-Path $root $rel
  if (-not (Test-Path -LiteralPath $path)) {
    Fail "Missing $rel - copy latest backend first"
  }
  Write-Host "  OK $rel" -ForegroundColor DarkGray
}

$routerPath = Join-Path $root 'routers\chat_router.py'
$router = Get-Content -LiteralPath $routerPath -Raw -ErrorAction Stop
if ($router -notmatch 'members/search') {
  Fail "chat_router.py has no members/search - copy latest file"
}
if ($router -notmatch 'presence') {
  Fail "chat_router.py has no presence - copy latest file"
}
if ($router -notmatch '/folders') {
  Fail "chat_router.py has no /folders - copy latest file"
}
Write-Host "chat_router.py OK (members/search + presence + folders)" -ForegroundColor Green

$pythonCandidates = @(
  (Join-Path $root '.venv\Scripts\python.exe'),
  (Join-Path $root 'venv\Scripts\python.exe'),
  (Join-Path $root '.venv\Scripts\python3.exe'),
  (Join-Path $root 'venv\Scripts\python3.exe')
)
$python = $null
foreach ($p in $pythonCandidates) {
  if (Test-Path -LiteralPath $p) { $python = $p; break }
}
if (-not $python) {
  foreach ($name in @('py', 'python', 'python3')) {
    $cmd = Get-Command $name -ErrorAction SilentlyContinue
    if ($cmd) { $python = $cmd.Source; break }
  }
}
if (-not $python) {
  Fail "Python not found (.venv / venv / py / python)"
}
Write-Host "Python: $python" -ForegroundColor DarkGray

function Run-Migrate([string]$scriptName) {
  Write-Host "Running $scriptName ..." -ForegroundColor Cyan
  $migrateScript = Join-Path $root $scriptName
  if ($python -match '[\\/]py\.exe$') {
    & $python -3 $migrateScript
  } else {
    & $python $migrateScript
  }
  $migrateCode = 0
  if ($null -ne $LASTEXITCODE) { $migrateCode = [int]$LASTEXITCODE }
  if ($migrateCode -ne 0) {
    Fail "$scriptName exited with code $migrateCode"
  }
  Write-Host "$scriptName OK" -ForegroundColor Green
}

Run-Migrate 'migrate_project_collab.py'
Run-Migrate 'migrate_project_folders.py'
Run-Migrate 'migrate_session_folder.py'
Run-Migrate 'migrate_session_ai_mode.py'
if ($router -notmatch 'ai-mode') {
  Write-Host "WARN: chat_router.py has no ai-mode endpoint - copy latest file" -ForegroundColor Yellow
}

$nssmCmd = $null
foreach ($candidate in @(
  (Join-Path $root 'nssm.exe'),
  (Join-Path $root 'nssm'),
  'C:\nssm\nssm.exe',
  'C:\Program Files\nssm\nssm.exe',
  'C:\Tools\nssm\nssm.exe'
)) {
  if (Test-Path -LiteralPath $candidate) { $nssmCmd = $candidate; break }
}
if (-not $nssmCmd) {
  $fromPath = Get-Command nssm -ErrorAction SilentlyContinue
  if ($fromPath) { $nssmCmd = $fromPath.Source }
}

Write-Host "Restarting service $service ..." -ForegroundColor Cyan
$restarted = $false
if ($nssmCmd) {
  Write-Host "NSSM: $nssmCmd" -ForegroundColor DarkGray
  & $nssmCmd restart $service
  if (($null -eq $LASTEXITCODE) -or ($LASTEXITCODE -eq 0)) {
    $restarted = $true
  } else {
    Write-Host "nssm restart code $LASTEXITCODE - trying Restart-Service" -ForegroundColor Yellow
  }
}

if (-not $restarted) {
  try {
    Restart-Service -Name $service -Force -ErrorAction Stop
    $restarted = $true
    Write-Host "Restart-Service OK" -ForegroundColor Green
  } catch {
    Write-Host "Service restart failed: $($_.Exception.Message)" -ForegroundColor Yellow
    Write-Host "Looking for similar service names:" -ForegroundColor Yellow
    Get-Service | Where-Object { $_.Name -match 'mentor|ai|uvicorn|aimentor' } | Format-Table Name, Status -AutoSize
  }
}

Start-Sleep -Seconds 4

Write-Host "Checking http://127.0.0.1:8000/openapi.json ..." -ForegroundColor Cyan
try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/openapi.json' -UseBasicParsing -TimeoutSec 15
  $body = [string]$r.Content
  $okSearch = $body -match 'members/search'
  $okPresence = $body -match '/presence'
  $okMembers = $body -match '/members'
  $okFolders = $body -match '/folders'
  if ($okSearch -and $okPresence -and $okMembers -and $okFolders) {
    Write-Host "SUCCESS - members / search / presence / folders found" -ForegroundColor Green
    exit 0
  }
  Write-Host "Service is up but openapi incomplete:" -ForegroundColor Yellow
  Write-Host "  members=$okMembers  search=$okSearch  presence=$okPresence  folders=$okFolders"
  Write-Host "Check NSSM AppDirectory points to: $root" -ForegroundColor Yellow
  if ($nssmCmd) {
    & $nssmCmd get $service AppDirectory
    & $nssmCmd get $service Application
  }
  exit 2
} catch {
  Write-Host "Cannot reach http://127.0.0.1:8000 : $($_.Exception.Message)" -ForegroundColor Yellow
  Write-Host "Wait a few seconds and retry, or check $service logs" -ForegroundColor Yellow
  exit 2
}
