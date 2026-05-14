@echo off
cd /d "%~dp0"
echo [Google Ads Guys] Installing dependencies...
call npm.cmd install
if errorlevel 1 (
  echo Install failed. Press any key to exit.
  pause >nul
  exit /b 1
)
echo.
echo [Google Ads Guys] Starting dev server at http://localhost:3000
echo Press Ctrl+C in this window to stop the server.
echo.
call npm.cmd run dev
