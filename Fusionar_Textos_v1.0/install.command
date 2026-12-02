#!/bin/bash
set -e
SOURCE_DIR="$(cd "$(dirname "$0")" && pwd)"
EXTENSION_ID="com.nachocuevas.fusionartextos"
TARGET_ROOT="$HOME/Library/Application Support/Adobe/CEP/extensions"
TARGET_DIR="$TARGET_ROOT/$EXTENSION_ID"
mkdir -p "$TARGET_ROOT"
if [ -d "$TARGET_DIR" ]; then mv "$TARGET_DIR" "$TARGET_DIR.backup.$(date +%Y%m%d-%H%M%S)"; fi
mkdir -p "$TARGET_DIR"
ditto "$SOURCE_DIR/CSXS" "$TARGET_DIR/CSXS"
ditto "$SOURCE_DIR/host" "$TARGET_DIR/host"
ditto "$SOURCE_DIR/js" "$TARGET_DIR/js"
ditto "$SOURCE_DIR/css" "$TARGET_DIR/css"
cp "$SOURCE_DIR/index.html" "$TARGET_DIR/index.html"
defaults write com.adobe.CSXS.11 PlayerDebugMode -string "1" 2>/dev/null || true
defaults write com.adobe.CSXS.12 PlayerDebugMode -string "1" 2>/dev/null || true
echo "Instalación completada en $TARGET_DIR"
