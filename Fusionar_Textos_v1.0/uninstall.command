#!/bin/bash
set -e
TARGET_DIR="$HOME/Library/Application Support/Adobe/CEP/extensions/com.nachocuevas.fusionartextos"
if [ -d "$TARGET_DIR" ]; then
  rm -rf "$TARGET_DIR"
  echo "Fusionar Textos se ha eliminado."
else
  echo "No se ha encontrado la extensión en la carpeta de usuario."
fi
read -r -p "Pulsa Intro para cerrar..."
