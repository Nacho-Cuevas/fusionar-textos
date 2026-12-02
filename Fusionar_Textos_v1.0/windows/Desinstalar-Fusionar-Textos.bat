@echo off
title Desinstalar Fusionar Textos
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Desinstalar-Windows.ps1"
if errorlevel 1 (
  echo.
  echo La desinstalacion no se ha completado. Lee el mensaje anterior.
)
echo.
pause
