@echo off
cd /d "%~dp0"
if not exist "node_modules\electron\dist\electron.exe" (
 call npm.cmd install --no-fund
 if errorlevel 1 (pause & exit /b 1)
)
start "" "%~dp0node_modules\electron\dist\electron.exe" "%~dp0."
