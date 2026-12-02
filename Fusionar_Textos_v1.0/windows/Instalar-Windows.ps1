# Fusionar Textos - Instalador Windows
# Instala la extensión CEP en el perfil del usuario actual. No requiere administrador.
$ErrorActionPreference = "Stop"
$SourceRoot = Split-Path -Parent $PSScriptRoot
$ExtensionId = "com.nachocuevas.fusionartextos"
$TargetRoot = Join-Path $env:APPDATA "Adobe\CEP\extensions"
$TargetDir = Join-Path $TargetRoot $ExtensionId

$Required = @(
    "CSXS\manifest.xml",
    "host\FusionarTextos.jsx",
    "js\main.js",
    "css\styles.css",
    "index.html"
)
foreach ($Item in $Required) {
    if (-not (Test-Path (Join-Path $SourceRoot $Item))) {
        throw "Falta un archivo necesario: $Item. Ejecuta el instalador desde la carpeta windows del paquete completo."
    }
}

$Illustrator = Get-Process -Name "Illustrator" -ErrorAction SilentlyContinue
if ($Illustrator) {
    throw "Cierra Adobe Illustrator antes de instalar Fusionar Textos y vuelve a ejecutar el instalador."
}

New-Item -ItemType Directory -Path $TargetRoot -Force | Out-Null

if (Test-Path $TargetDir) {
    $Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $BackupDir = "$TargetDir.backup.$Stamp"
    Move-Item -Path $TargetDir -Destination $BackupDir
    Write-Host "Copia de seguridad creada: $BackupDir"
}

New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
foreach ($Folder in @("CSXS", "host", "js", "css")) {
    Copy-Item -Path (Join-Path $SourceRoot $Folder) -Destination $TargetDir -Recurse -Force
}
Copy-Item -Path (Join-Path $SourceRoot "index.html") -Destination $TargetDir -Force

# Habilita la carga de extensiones CEP no firmadas para el usuario actual.
# Es una preferencia compartida por las extensiones CEP de Adobe de ese runtime.
foreach ($Runtime in @("CSXS.11", "CSXS.12")) {
    $RegistryPath = "HKCU:\Software\Adobe\$Runtime"
    New-Item -Path $RegistryPath -Force | Out-Null
    New-ItemProperty -Path $RegistryPath -Name "PlayerDebugMode" -PropertyType String -Value "1" -Force | Out-Null
}

Write-Host ""
Write-Host "Instalación completada."
Write-Host "Extensión: $TargetDir"
Write-Host "Abre Illustrator y busca Fusionar Textos en Ventana > Extensiones (heredadas), si tu versión incluye CEP."
Write-Host "La copia de seguridad anterior, si existía, se ha conservado."
