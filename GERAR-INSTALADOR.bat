@echo off
setlocal
cd /d "%~dp0"
title Ze - Gerar instalador Windows
where node.exe >nul 2>&1 || (echo Node.js nao encontrado. Instale o Node.js primeiro. & pause & exit /b 1)
where npm.cmd >nul 2>&1 || (echo npm nao encontrado. & pause & exit /b 1)
echo [1/2] Instalando dependencias do Electron...
call npm.cmd install --no-fund
if errorlevel 1 goto erro
echo [2/2] Gerando instalador Windows x64...
set CSC_IDENTITY_AUTO_DISCOVERY=false
call npm.cmd run dist
if errorlevel 1 goto erro
if not exist "dist\Ze-Setup-0.2.2.exe" goto erro
echo Instalador pronto. Abra Ze-Setup-0.2.2.exe na pasta dist.
explorer "%~dp0dist"
pause
exit /b 0
:erro
echo Nao foi possivel gerar o instalador. Envie o erro mostrado acima.
pause
exit /b 1
