@echo off
cd /d "%~dp0"
echo Running sync-collab-api.ps1 ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync-collab-api.ps1"
set ERR=%ERRORLEVEL%
echo.
echo Exit code: %ERR%
pause
exit /b %ERR%
