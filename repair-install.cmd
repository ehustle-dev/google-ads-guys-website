@echo off
cd /d "%~dp0"
echo Clearing npm cache (fixes many "corrupted tarball" / zlib errors)...
call npm.cmd cache clean --force
echo.
if exist node_modules (
  echo Removing node_modules...
  rmdir /s /q node_modules
)
if exist package-lock.json (
  echo Removing package-lock.json...
  del /f /q package-lock.json
)
echo.
echo Fresh install (always fetch from registry, not a bad cache entry)...
call npm.cmd install --prefer-online
if errorlevel 1 (
  echo.
  echo Install still failed. Try: disable VPN, pause antivirus for npm, or use another network.
  pause
  exit /b 1
)
echo.
echo Done. Run dev.cmd or: npm.cmd run dev
pause
