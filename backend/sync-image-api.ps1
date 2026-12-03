# อัปเดต endpoint สร้างภาพบนเซิร์ฟเวอร์ Windows แล้วรีสตาร์ท AiMentorAPI
# รันบนเครื่องเซิร์ฟเวอร์ (PowerShell เป็น Admin) จากโฟลเดอร์ backend ที่คัดลอกโค้ดใหม่มาแล้ว
$ErrorActionPreference = 'Stop'

$service = 'AiMentorAPI'
$root = $PSScriptRoot

Write-Host "ตรวจไฟล์ image API ใน $root ..." -ForegroundColor Cyan
$need = @(
  'controllers\image_gen.py',
  'routers\chat_router.py',
  'main.py'
)
foreach ($rel in $need) {
  $path = Join-Path $root $rel
  if (-not (Test-Path $path)) {
    Write-Host "ไม่พบ $rel — คัดลอก backend ให้ครบก่อน" -ForegroundColor Red
    exit 1
  }
}

# ยืนยันว่า chat_router มี generate-image
$router = Get-Content (Join-Path $root 'routers\chat_router.py') -Raw
if ($router -notmatch 'generate-image') {
  Write-Host "chat_router.py ยังไม่มี generate-image — ใช้ไฟล์จากเครื่องพัฒนาล่าสุด" -ForegroundColor Red
  exit 1
}

Write-Host "รีสตาร์ทบริการ $service ..." -ForegroundColor Cyan
# PowerShell ไม่รัน nssm จากโฟลเดอร์ปัจจุบันอัตโนมัติ — ต้องใส่ .\ หรือ path เต็ม
$nssmCmd = $null
foreach ($candidate in @(
  (Join-Path $root 'nssm.exe'),
  (Join-Path $root 'nssm'),
  'C:\nssm\nssm.exe',
  'C:\Program Files\nssm\nssm.exe',
  'C:\Tools\nssm\nssm.exe'
)) {
  if (Test-Path $candidate) { $nssmCmd = $candidate; break }
}
if (-not $nssmCmd) {
  $fromPath = Get-Command nssm -ErrorAction SilentlyContinue
  if ($fromPath) { $nssmCmd = $fromPath.Source }
}

if ($nssmCmd) {
  Write-Host "ใช้ NSSM: $nssmCmd" -ForegroundColor DarkGray
  & $nssmCmd restart $service
} else {
  Write-Host "ไม่พบ nssm — ลอง Restart-Service แทน" -ForegroundColor Yellow
  Restart-Service $service -Force
}

Start-Sleep -Seconds 3
try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/openapi.json' -UseBasicParsing -TimeoutSec 10
  if ($r.Content -match 'generate-image') {
    Write-Host "สำเร็จ — พบ /api/chat/generate-image แล้ว" -ForegroundColor Green
  } else {
    Write-Host "บริการขึ้นแล้ว แต่ยังไม่เห็น generate-image ใน openapi — ตรวจ Application path ของ NSSM" -ForegroundColor Yellow
  }
} catch {
  Write-Host "ยังเรียก http://127.0.0.1:8000 ไม่ได้: $_" -ForegroundColor Yellow
}
