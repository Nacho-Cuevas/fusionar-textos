#!/bin/bash
EXT="$HOME/Library/Application Support/Adobe/CEP/extensions/com.nachocuevas.fusionartextos"
echo "=== Fusionar Textos CEP diagnostic ==="
echo
if [ -d "$EXT" ]; then
  echo "[OK] Extension folder exists:"
  echo "$EXT"
else
  echo "[ERROR] Extension folder not found:"
  echo "$EXT"
fi
echo
for f in CSXS/manifest.xml index.html host/FusionarTextos.jsx js/main.js css/styles.css; do
  if [ -f "$EXT/$f" ]; then echo "[OK] $f"; else echo "[MISSING] $f"; fi
done
echo
echo "CEP debug preferences:"
defaults read com.adobe.CSXS.11 PlayerDebugMode 2>/dev/null || echo "CSXS.11: not set"
defaults read com.adobe.CSXS.12 PlayerDebugMode 2>/dev/null || echo "CSXS.12: not set"
echo
echo "Recent CEP log files:"
LOG="$HOME/Library/Logs/CSXS"
if [ -d "$LOG" ]; then
  ls -lt "$LOG" | head -15
else
  echo "No ~/Library/Logs/CSXS folder found."
fi
echo
echo "Finished. No settings or files were changed."
read -r -p "Press Return to close..."
