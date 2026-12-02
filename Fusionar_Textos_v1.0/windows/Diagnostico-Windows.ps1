# Fusionar Textos - Diagnóstico Windows
$ExtensionId = "com.nachocuevas.fusionartextos"
$TargetDir = Join-Path (Join-Path $env:APPDATA "Adobe\CEP\extensions") $ExtensionId

Write-Host "=== Diagnóstico Fusionar Textos CEP para Windows ==="
Write-Host ""
if (Test-Path $TargetDir) {
    Write-Host "[OK] Carpeta de extensión: $TargetDir"
} else {
    Write-Host "[ERROR] No se encuentra la carpeta: $TargetDir"
}
Write-Host ""
foreach ($Item in @("CSXS\manifest.xml","index.html","host\FusionarTextos.jsx","js\main.js","css\styles.css")) {
    if (Test-Path (Join-Path $TargetDir $Item)) {
        Write-Host "[OK] $Item"
    } else {
        Write-Host "[FALTA] $Item"
    }
}
Write-Host ""
Write-Host "Preferencias CEP del usuario:"
foreach ($Runtime in @("CSXS.11","CSXS.12")) {
    $RegistryPath = "HKCU:\Software\Adobe\$Runtime"
    try {
        $Value = (Get-ItemProperty -Path $RegistryPath -Name "PlayerDebugMode" -ErrorAction Stop).PlayerDebugMode
        Write-Host "$Runtime PlayerDebugMode = $Value"
    } catch {
        Write-Host "$Runtime PlayerDebugMode = no configurado"
    }
}
Write-Host ""
Write-Host "Perfil de usuario: $env:USERPROFILE"
Write-Host "Carpeta temporal: $env:TEMP"
Write-Host "El diagnóstico no modifica archivos ni preferencias."
