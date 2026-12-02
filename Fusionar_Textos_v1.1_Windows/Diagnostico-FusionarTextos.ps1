$ExtensionId = 'com.nachocuevas.fusionartextos'
$Root = Join-Path $env:APPDATA 'Adobe\CEP\extensions'
$Ext = Join-Path $Root $ExtensionId
$Report = Join-Path $PSScriptRoot ("Diagnostico_FusionarTextos_" + (Get-Date -Format 'yyyyMMdd_HHmmss') + ".txt")
$Required = @('CSXS\manifest.xml','index.html','host\FusionarTextos.jsx','js\main.js','css\styles.css')
$lines = [System.Collections.Generic.List[string]]::new()
$lines.Add('=== Fusionar Textos - Diagnóstico Windows ===')
$lines.Add("Fecha: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')")
$lines.Add("Windows: $([Environment]::OSVersion.VersionString)")
$lines.Add("Usuario: $env:USERNAME")
$lines.Add("Carpeta CEP: $Root")
$lines.Add("Carpeta extensión: $Ext")
$lines.Add('')
if (Test-Path $Ext) { $lines.Add('[OK] Existe la carpeta de la extensión') } else { $lines.Add('[ERROR] No existe la carpeta de la extensión') }
foreach ($item in $Required) {
  if (Test-Path (Join-Path $Ext $item)) { $lines.Add("[OK] $item") } else { $lines.Add("[FALTA] $item") }
}
foreach ($runtime in @('11.0','12.0')) {
  $key = "HKCU:\Software\Adobe\CSXS.$runtime"
  $value = (Get-ItemProperty -Path $key -Name PlayerDebugMode -ErrorAction SilentlyContinue).PlayerDebugMode
  $lines.Add("CSXS.$runtime PlayerDebugMode: $(if ($null -eq $value) {'no configurado'} else {$value})")
}
$logRoot = Join-Path $env:LOCALAPPDATA 'Temp'
$lines.Add('')
$lines.Add("Logs CEP (si existen) en ubicaciones habituales bajo $env:LOCALAPPDATA y $env:TEMP; no se modifican.")
$lines.Add("Illustrator instalado: " + (Test-Path (Join-Path $env:ProgramFiles 'Adobe')))
$lines.Add('')
$lines.Add('Este diagnóstico es de solo lectura. No cambia archivos ni el Registro.')
$lines | Set-Content -LiteralPath $Report -Encoding UTF8
$lines | ForEach-Object { Write-Host $_ }
Write-Host ''
Write-Host "Informe guardado en: $Report" -ForegroundColor Green
Write-Host 'Si solicitas ayuda, adjunta este informe y especifica la versión exacta de Windows e Illustrator.'
