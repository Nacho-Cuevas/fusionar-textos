$ErrorActionPreference = 'Continue'

$ExtensionId = 'com.nachocuevas.fusionartextos'
$Root = Join-Path $env:APPDATA 'Adobe\CEP\extensions'
$Ext = Join-Path $Root $ExtensionId
$Stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
$Report = Join-Path $PSScriptRoot ("Diagnostico_FusionarTextos_" + $Stamp + ".txt")
$LogFolder = Join-Path $PSScriptRoot ("Logs_CEP_" + $Stamp)
$Required = @('CSXS\manifest.xml','index.html','host\FusionarTextos.jsx','js\main.js','css\styles.css')
$lines = [System.Collections.Generic.List[string]]::new()

function Add-Line([string]$Text) {
  $script:lines.Add($Text)
}

Add-Line '=== Fusionar Textos - Diagnóstico Windows ==='
Add-Line "Fecha: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Add-Line "Windows: $([Environment]::OSVersion.VersionString)"
Add-Line "PowerShell: $($PSVersionTable.PSVersion)"
Add-Line "Usuario: $env:USERNAME"
Add-Line "Carpeta CEP: $Root"
Add-Line "Carpeta extensión: $Ext"
Add-Line ''

if (Test-Path $Ext) { Add-Line '[OK] Existe la carpeta de la extensión' }
else { Add-Line '[ERROR] No existe la carpeta de la extensión' }

foreach ($item in $Required) {
  if (Test-Path (Join-Path $Ext $item)) { Add-Line "[OK] $item" }
  else { Add-Line "[FALTA] $item" }
}

Add-Line ''
Add-Line '--- Preferencias CEP (Registro del usuario actual) ---'
foreach ($runtime in @('10','11','12')) {
  $key = "HKCU:\Software\Adobe\CSXS.$runtime"
  $values = Get-ItemProperty -Path $key -ErrorAction SilentlyContinue
  if ($null -eq $values) {
    Add-Line "CSXS.$runtime : clave no encontrada"
  } else {
    $player = $values.PlayerDebugMode
    $level = $values.LogLevel
    Add-Line "CSXS.$runtime PlayerDebugMode: $(if ($null -eq $player) {'no configurado'} else {$player})"
    Add-Line "CSXS.$runtime LogLevel: $(if ($null -eq $level) {'no configurado (valor predeterminado de Adobe)'} else {$level})"
  }
}

Add-Line ''
Add-Line '--- Búsqueda de registros CEP de Illustrator ---'
$tempRoots = @()
if ($env:TEMP) { $tempRoots += $env:TEMP }
$localTemp = Join-Path $env:LOCALAPPDATA 'Temp'
if ($localTemp -and ($tempRoots -notcontains $localTemp)) { $tempRoots += $localTemp }

$logFiles = @()
foreach ($folder in $tempRoots) {
  Add-Line "Carpeta examinada: $folder"
  if (Test-Path -LiteralPath $folder) {
    try {
      $found = Get-ChildItem -LiteralPath $folder -File -ErrorAction SilentlyContinue |
        Where-Object {
          $_.Name -match '^(CEP\d+|csxs\d+)-ILST.*\.log$' -or
          $_.Name -match '^CEPHtmlEngine.*ILST.*\.log$' -or
          $_.Name -ieq 'cef_debug.log'
        }
      $logFiles += $found
    } catch {
      Add-Line "No se pudo examinar $folder : $($_.Exception.Message)"
    }
  } else {
    Add-Line 'La carpeta no existe o no está accesible.'
  }
}

$logFiles = @($logFiles | Sort-Object FullName -Unique | Sort-Object LastWriteTime -Descending)
$maxFiles = 20
$maxBytes = 5MB
$copied = 0
$skippedLarge = 0
$skippedExtra = 0

if ($logFiles.Count -gt 0) {
  New-Item -ItemType Directory -Force -Path $LogFolder | Out-Null
  foreach ($file in $logFiles) {
    if ($copied -ge $maxFiles) {
      $skippedExtra++
      continue
    }
    if ($file.Length -gt $maxBytes) {
      Add-Line "[OMITIDO por superar 5 MB] $($file.Name) — $([math]::Round($file.Length / 1MB, 2)) MB"
      $skippedLarge++
      continue
    }
    try {
      $destination = Join-Path $LogFolder $file.Name
      Copy-Item -LiteralPath $file.FullName -Destination $destination -Force -ErrorAction Stop
      Add-Line "[COPIADO] $($file.Name) — $([math]::Round($file.Length / 1KB, 1)) KB — modificado: $($file.LastWriteTime)"
      $copied++
    } catch {
      Add-Line "[ERROR al copiar] $($file.Name): $($_.Exception.Message)"
    }
  }
  if ($skippedExtra -gt 0) { Add-Line "[AVISO] Se omitieron $skippedExtra registros adicionales por el límite de $maxFiles archivos." }
  if ($skippedLarge -gt 0) { Add-Line "[AVISO] Se omitieron $skippedLarge registros grandes. No se modificaron los originales." }
  Add-Line "Copia de los registros: $LogFolder"
} else {
  Add-Line '[NO ENCONTRADOS] No se localizaron registros CEP de Illustrator en las carpetas temporales examinadas.'
  Add-Line 'Abre Illustrator, reproduce el problema y vuelve a ejecutar el diagnóstico.'
}

Add-Line ''
Add-Line '--- Información adicional ---'
$programFilesAdobe = Join-Path $env:ProgramFiles 'Adobe'
$programFilesX86 = [Environment]::GetEnvironmentVariable('ProgramFiles(x86)')
Add-Line "Carpeta Adobe en Program Files: $(Test-Path $programFilesAdobe)"
if ($programFilesX86) {
  $programFilesX86Adobe = Join-Path $programFilesX86 'Adobe'
  Add-Line "Carpeta Adobe en Program Files (x86): $(Test-Path $programFilesX86Adobe)"
}
Add-Line "Carpeta de instalación de la extensión: $Ext"
Add-Line ''
Add-Line 'El diagnóstico no modifica la extensión ni el Registro. Solo lee y copia registros CEP.'
Add-Line 'Los registros pueden contener nombres de usuario, rutas locales y datos técnicos del equipo.'
Add-Line 'Revísalos antes de compartirlos públicamente. Adjunta el TXT y la carpeta Logs_CEP correspondiente al solicitar ayuda.'

$lines | Set-Content -LiteralPath $Report -Encoding UTF8
$lines | ForEach-Object { Write-Host $_ }
Write-Host ''
Write-Host "Informe guardado en: $Report" -ForegroundColor Green
if ($copied -gt 0) { Write-Host "$copied registro(s) CEP copiados en: $LogFolder" -ForegroundColor Green }
Write-Host 'Adjunta el informe TXT y la carpeta de registros al solicitar ayuda.'
