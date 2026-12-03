# ตรวจว่า AiMentorAPI ชี้โฟลเดอร์/.env ชุดไหน — แล้วรีสตาร์ทให้ตรงกับ E:\aimentor\backend
$ErrorActionPreference = 'Continue'
$service = 'AiMentorAPI'
$wantRoot = 'E:\aimentor\backend'

Write-Host "=== fix service DB ===" -ForegroundColor Cyan
Write-Host "Want AppDirectory: $wantRoot"

$nssm = $null
foreach ($c in @(
  (Join-Path $wantRoot 'nssm.exe'),
  'C:\nssm\nssm.exe',
  'C:\Program Files\nssm\nssm.exe',
  'C:\Tools\nssm\nssm.exe'
)) {
  if (Test-Path -LiteralPath $c) { $nssm = $c; break }
}
if (-not $nssm) {
  $cmd = Get-Command nssm -ErrorAction SilentlyContinue
  if ($cmd) { $nssm = $cmd.Source }
}

if ($nssm) {
  Write-Host "NSSM: $nssm" -ForegroundColor DarkGray
  Write-Host "Current AppDirectory:" -ForegroundColor Yellow
  & $nssm get $service AppDirectory
  Write-Host "Current AppEnvironmentExtra:" -ForegroundColor Yellow
  & $nssm get $service AppEnvironmentExtra

  Write-Host "Setting AppDirectory -> $wantRoot" -ForegroundColor Cyan
  & $nssm set $service AppDirectory $wantRoot

  # ให้ service อ่าน .env ชุดเดียวกับที่เราแก้รหัส
  $envFile = Join-Path $wantRoot '.env'
  if (Test-Path -LiteralPath $envFile) {
    Write-Host "Found .env:" -ForegroundColor Green
    Get-Content -LiteralPath $envFile | ForEach-Object {
      if ($_ -match '^(DB_|JWT_)') { Write-Host "  $_" }
    }
  } else {
    Write-Host "WARNING: no .env at $envFile" -ForegroundColor Red
  }
} else {
  Write-Host "nssm not found - using Restart-Service only" -ForegroundColor Yellow
}

Write-Host "Restarting $service ..." -ForegroundColor Cyan
try {
  if ($nssm) { & $nssm restart $service } else { Restart-Service -Name $service -Force }
} catch {
  Restart-Service -Name $service -Force
}

Start-Sleep -Seconds 3

Write-Host "Test login on service..." -ForegroundColor Cyan
$body = '{"email":"phipbat@gmail.com","password":"12345678"}'
try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/api/auth/login' -Method POST -Body $body -ContentType 'application/json; charset=utf-8' -UseBasicParsing -TimeoutSec 15
  Write-Host "LOGIN OK status=$($r.StatusCode)" -ForegroundColor Green
  Write-Host $r.Content.Substring(0, [Math]::Min(160, $r.Content.Length))
} catch {
  $resp = $_.Exception.Response
  if ($resp) {
    $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
    $text = $reader.ReadToEnd()
    Write-Host "LOGIN FAIL: $text" -ForegroundColor Red
  } else {
    Write-Host "LOGIN FAIL: $($_.Exception.Message)" -ForegroundColor Red
  }
  Write-Host ""
  Write-Host "ถ้ายัง 401: เปิด .env ของโฟลเดอร์ที่ service ใช้จริง แล้วตั้ง DB_NAME=aimentor ให้ตรง" -ForegroundColor Yellow
}
