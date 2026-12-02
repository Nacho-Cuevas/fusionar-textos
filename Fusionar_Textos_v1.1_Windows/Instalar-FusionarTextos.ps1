$ErrorActionPreference = 'Stop'
$Source = Join-Path $PSScriptRoot 'Extension'
$ExtensionId = 'com.nachocuevas.fusionartextos'
$TargetRoot = Join-Path $env:APPDATA 'Adobe\CEP\extensions'
$Target = Join-Path $TargetRoot $ExtensionId
$Required = @('CSXS\manifest.xml','index.html','host\FusionarTextos.jsx','js\main.js','css\styles.css')

Write-Host 'Fusionar Textos - Instalador Windows v1.1' -ForegroundColor Cyan
if (-not (Test-Path $Source)) { throw "No se encuentra la carpeta Extension: $Source" }
foreach ($item in $Required) {
  if (-not (Test-Path (Join-Path $Source $item))) { throw "Falta un archivo necesario: $item" }
}
New-Item -ItemType Directory -Force -Path $TargetRoot | Out-Null
if (Test-Path $Target) {
  $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
  $backup = "$Target.backup.$stamp"
  Move-Item -LiteralPath $Target -Destination $backup
  Write-Host "Copia de seguridad creada: $backup"
}
Copy-Item -LiteralPath $Source -Destination $Target -Recurse
if (-not (Test-Path (Join-Path $Target 'CSXS\manifest.xml'))) { throw 'La copia de la extensión no se ha completado.' }

# CEP no firmado: habilita el modo de depuración solo para el usuario actual.
# No requiere privilegios de administrador.
foreach ($runtime in @('11.0','12.0')) {
  $key = "HKCU:\Software\Adobe\CSXS.$runtime"
  New-Item -Path $key -Force | Out-Null
  New-ItemProperty -Path $key -Name PlayerDebugMode -PropertyType String -Value '1' -Force | Out-Null
}
Write-Host ''
Write-Host 'Instalación completada.' -ForegroundColor Green
Write-Host "Destino: $Target"
Write-Host 'Cierra y vuelve a abrir Illustrator. Busca Fusionar Textos en Ventana > Extensiones (heredadas), si tu versión ofrece ese menú.'
Write-Host 'La carga de extensiones CEP depende de que tu instalación de Illustrator incluya y permita CEP.'
