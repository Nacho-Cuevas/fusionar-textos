# Fusionar Textos v1.1 — Multiplataforma

Esta publicación reúne las descargas para macOS y Windows.

## Descargas

- **macOS — versión estable y probada:** `Fusionar_Textos_v1.0_macOS_CEP.zip`. Es exactamente el mismo archivo publicado en la Release v1.0; no se ha reconstruido ni modificado.
- **Windows — versión experimental:** `Fusionar_Textos_v1.1_Windows_CEP_EXPERIMENTAL_REGENERADO.zip`. Incluye instalador, desinstalador, herramienta de diagnóstico y extensión CEP. El diagnóstico recopila los registros CEP de Illustrator que encuentra en las carpetas temporales del usuario.

## Estado de compatibilidad

- **macOS:** probada y funcionando correctamente en Adobe Illustrator 2027 (v31.0) sobre macOS Tahoe 26.2. Se mantiene la descarga independiente en la Release v1.0.
- **Windows:** paquete generado automáticamente y comprobado estructuralmente, pero todavía **NO probado en un equipo Windows real**. Se publica para solicitar colaboración y pruebas de la comunidad. No debe considerarse una versión estable.

## Pruebas solicitadas para Windows

Agradecemos que las personas voluntarias indiquen:

- Versión y edición de Windows.
- Versión exacta de Adobe Illustrator.
- Si el instalador finaliza correctamente y el panel aparece en Illustrator.
- Si se pueden fusionar varias cajas de texto y si funcionan las opciones principales.
- Si el desinstalador elimina la extensión correctamente.
- El informe TXT generado por la herramienta de diagnóstico, si aparece algún problema; adjunta también la carpeta de registros CEP si procede.

Para informar de errores o proponer mejoras, abre un [issue](https://github.com/Nacho-Cuevas/fusionar-textos/issues).

## Integridad de los paquetes

**macOS v1.0**

SHA-256: `33078f0a122f39ef7e5b561c1bd2ef9ab0ebbe86243267ad16c4e92e384fac45`

**Windows v1.1 experimental — paquete regenerado**

Archivo: `Fusionar_Textos_v1.1_Windows_CEP_EXPERIMENTAL_REGENERADO.zip`

SHA-256: `5fc21e0e518e00c4e31a427f68b1103178019792734881c639581d66e9583208`

El ZIP de Windows se ha regenerado mediante GitHub Actions para incorporar la mejora del diagnóstico CEP. Se ha comprobado que el artefacto se genera correctamente y que su huella SHA-256 coincide con la publicada en GitHub. Esta comprobación no sustituye las pruebas de instalación y funcionamiento en Windows.

## Créditos y licencia

**Una herramienta de Nacho Cuevas y ChatGPT.**

Licencia MIT. Copyright (c) 2026 Nacho Cuevas.
