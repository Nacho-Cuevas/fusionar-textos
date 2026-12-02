$ErrorActionPreference = 'Stop'
$ExtensionId = 'com.nachocuevas.fusionartextos'
$Target = Join-Path (Join-Path $env:APPDATA 'Adobe\CEP\extensions') $ExtensionId
Write-Host 'Fusionar Textos - Desinstalador Windows v1.1' -ForegroundColor Cyan
if (Test-Path $Target) {
  Remove-Item -LiteralPath $Target -Recurse -Force
  Write-Host 'Fusionar Textos se ha eliminado.' -ForegroundColor Green
} else {
  Write-Host 'No se encontró la carpeta de la extensión. No se ha modificado nada.'
}
Write-Host 'No se han eliminado las preferencias CSXS PlayerDebugMode, porque pueden ser utilizadas por otras extensiones de Adobe.'
