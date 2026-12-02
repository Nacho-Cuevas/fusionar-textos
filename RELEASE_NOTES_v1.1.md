# Fusionar Textos v1.1 — Multiplataforma

Esta publicación reúne las descargas para macOS y Windows.

## Descargas

- **macOS — versión estable y probada:** `Fusionar_Textos_v1.0_macOS_CEP.zip`. Es exactamente el mismo archivo publicado en la Release v1.0; no se ha reconstruido ni modificado.
- **Windows — versión experimental:** `Fusionar_Textos_v1.1_Windows_CEP_EXPERIMENTAL.zip`. Incluye instalador, desinstalador, herramienta de diagnóstico y extensión CEP.

## Estado de compatibilidad

- **macOS:** probada y funcionando correctamente en Adobe Illustrator 2027 (v31.0) sobre macOS Tahoe 26.2. Se mantiene la descarga independiente en la Release v1.0.
- **Windows:** paquete generado automáticamente y comprobado estructuralmente, pero todavía NO probado en un equipo Windows real. Se publica para solicitar colaboración y pruebas de la comunidad. No debe considerarse una versión estable.

## Pruebas solicitadas para Windows

Agradecemos que las personas voluntarias indiquen:

- Versión y edición de Windows.
- Versión exacta de Adobe Illustrator.
- Si el instalador finaliza correctamente y el panel aparece en Illustrator.
- Si se pueden fusionar varias cajas de texto y si funcionan las opciones principales.
- Si el desinstalador elimina la extensión correctamente.
- El informe TXT generado por la herramienta de diagnóstico, si aparece algún problema.

Para informar de errores o proponer mejoras, abre un [issue](https://github.com/Nacho-Cuevas/fusionar-textos/issues).

## Integridad de los paquetes

**macOS v1.0**

SHA-256: `33078f0a122f39ef7e5b561c1bd2ef9ab0ebbe86243267ad16c4e92e384fac45`

**Windows v1.1 experimental**

SHA-256: `7634a78ece4936e72bcf48d1929eb1e4947b6e7b37a51cea82b834a203359841`

El paquete Windows que se adjuntó inicialmente se generó en GitHub Actions y se comprobó estructuralmente. **Después de publicar la Release v1.1 se ha mejorado el diagnóstico en el código fuente para recopilar los registros CEP de Illustrator.** La descarga ZIP adjunta a la Release debe regenerarse para incorporar esta mejora; hasta entonces, la mejora está disponible en el código fuente de esta rama. Esta comprobación no sustituye las pruebas de instalación y funcionamiento en Windows.

## Créditos y licencia

**Una herramienta de Nacho Cuevas y ChatGPT.**

Licencia MIT. Copyright (c) 2026 Nacho Cuevas.
