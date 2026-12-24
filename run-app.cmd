@echo off
setlocal
cd /d "%~dp0"
if exist "%~dp0.runtime\node.exe" (
  set "PATH=%~dp0.runtime;%PATH%"
)
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Node.js is missing. Install Node.js and reopen your terminal.
  exit /b 1
)
node.exe node_modules\next\dist\bin\next dev --hostname 0.0.0.0
