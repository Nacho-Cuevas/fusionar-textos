@echo off
title Instalar Fusionar Textos
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Instalar-Windows.ps1"
if errorlevel 1 (
  echo.
  echo La instalacion no se ha completado. Lee el mensaje anterior.
)
echo.
pause
