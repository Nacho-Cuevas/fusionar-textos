# Fusionar Textos - Desinstalador Windows
$ErrorActionPreference = "Stop"
$ExtensionId = "com.nachocuevas.fusionartextos"
$TargetDir = Join-Path (Join-Path $env:APPDATA "Adobe\CEP\extensions") $ExtensionId

$Illustrator = Get-Process -Name "Illustrator" -ErrorAction SilentlyContinue
if ($Illustrator) {
    throw "Cierra Adobe Illustrator antes de desinstalar Fusionar Textos."
}

if (Test-Path $TargetDir) {
    Remove-Item -Path $TargetDir -Recurse -Force
    Write-Host "Fusionar Textos se ha desinstalado."
} else {
    Write-Host "No se ha encontrado Fusionar Textos en el perfil actual."
}
Write-Host "No se han eliminado PlayerDebugMode ni las copias de seguridad."
