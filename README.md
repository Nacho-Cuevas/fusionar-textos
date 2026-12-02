# Fusionar Textos

Extensión independiente para Adobe Illustrator que permite fusionar varias cajas de texto en una sola, conservando el contenido y ofreciendo opciones de separación, alineación, posicionamiento y conservación de formatos individuales.

**Una herramienta de Nacho Cuevas y ChatGPT.**

## Descarga e instalación

La **v1.0 para macOS** está probada y funcionando correctamente. Se mantiene disponible como descarga independiente para quien prefiera utilizar únicamente esa versión.

[Descargar Fusionar Textos v1.0 para macOS](https://github.com/Nacho-Cuevas/fusionar-textos/releases/download/v1.0/Fusionar_Textos_v1.0_macOS_CEP.zip)

La **[Release v1.1 Multiplataforma ya está publicada](https://github.com/Nacho-Cuevas/fusionar-textos/releases/tag/v1.1)** e incluye dos paquetes:

- **macOS:** el mismo ZIP original de la v1.0, sin reconstruir ni modificar.
- **Windows:** paquete experimental con instalador, desinstalador, extensión CEP y herramienta de diagnóstico que recopila los registros CEP de Illustrator disponibles.

La versión de Windows se ha generado y comprobado estructuralmente, pero todavía **NO se ha probado en un equipo Windows real**. Se publica para solicitar colaboración y pruebas de la comunidad; no debe considerarse una versión estable.

La v1.0 para macOS seguirá disponible en todo momento. No descargues ni instales el paquete de macOS en Windows.

Consulta las [notas de la Release v1.1](./RELEASE_NOTES_v1.1.md) y las [instrucciones específicas de Windows](./Fusionar_Textos_v1.1_Windows/README_WINDOWS.md).

## Código fuente

El contenido completo del paquete macOS v1.0 está publicado en [Fusionar_Textos_v1.0](./Fusionar_Textos_v1.0/). Incluye los archivos de la extensión, el motor ExtendScript, los instaladores y la documentación original del ZIP.

- [Manifiesto CEP](./Fusionar_Textos_v1.0/CSXS/manifest.xml)
- [Interfaz HTML](./Fusionar_Textos_v1.0/index.html)
- [Estilos CSS](./Fusionar_Textos_v1.0/css/styles.css)
- [JavaScript de la interfaz](./Fusionar_Textos_v1.0/js/main.js)
- [Motor ExtendScript](./Fusionar_Textos_v1.0/host/FusionarTextos.jsx)
- [Instalador para macOS](./Fusionar_Textos_v1.0/Instalar%20Fusionar%20Textos%20v1.0.app/)
- [Instrucciones de instalación](./Fusionar_Textos_v1.0/README_INSTALACION.txt)
- [Documentación técnica](./Fusionar_Textos_v1.0/README_TECNICO.md)
- [Historial de cambios](./Fusionar_Textos_v1.0/CHANGELOG.md)

Los archivos dentro de la aplicación instaladora incluyen la copia de la extensión utilizada por dicho instalador.

### Verificación de integridad

El código fuente se extrajo directamente del ZIP oficial de la Release v1.0. El flujo de sincronización comprobó que el archivo descargado desde GitHub coincide con el SHA-256 esperado.

- SHA-256 del ZIP macOS v1.0: `33078f0a122f39ef7e5b561c1bd2ef9ab0ebbe86243267ad16c4e92e384fac45`
- [Comprobaciones SHA-256 de los archivos del código fuente macOS](./SOURCE_CHECKSUMS.sha256)

**ZIP Windows v1.1 experimental:** `Fusionar_Textos_v1.1_Windows_CEP_EXPERIMENTAL_REGENERADO.zip`

SHA-256: `5fc21e0e518e00c4e31a427f68b1103178019792734881c639581d66e9583208`

Este es el paquete regenerado que incorpora la mejora del diagnóstico y que está adjunto a la Release v1.1. La comprobación estructural no sustituye las pruebas de instalación y funcionamiento en un equipo Windows real.

## Tecnología y compatibilidad

- Extensión CEP para Adobe Illustrator.
- Interfaz: HTML, CSS y JavaScript.
- Motor de Illustrator: ExtendScript (JSX).
- **macOS:** versión v1.0 disponible, probada y funcionando correctamente en Adobe Illustrator 2027 (v31.0).
- **Windows:** paquete v1.1 experimental generado; pendiente de pruebas de instalación y funcionamiento en un equipo real.

La compatibilidad con otras versiones de Illustrator y otros entornos debe comprobarse antes de su uso.

## Licencia

Este proyecto se distribuye bajo la **Licencia MIT**. Esto permite utilizar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y vender copias del software, siempre que se incluya el aviso de copyright y el texto de permiso correspondiente.

El software se proporciona "tal cual", sin garantías de ningún tipo. Consulta el texto completo en el archivo [LICENSE](./LICENSE).

Copyright (c) 2026 Nacho Cuevas.

## Créditos

**Una herramienta de Nacho Cuevas y ChatGPT.**

## Contribuir

¿Has encontrado un error o tienes alguna idea para mejorar Fusionar Textos? ¡Tu colaboración es bienvenida!

Puedes [abrir un *issue*](https://github.com/Nacho-Cuevas/fusionar-textos/issues) para informar de un problema o proponer una mejora, o enviar una [*pull request*](https://github.com/Nacho-Cuevas/fusionar-textos/pulls) con tus cambios.

Para ayudarnos a revisar tu aportación, incluye cuando corresponda:

- La versión de Adobe Illustrator que utilizas y tu sistema operativo.
- Una descripción clara del problema o de la mejora que propones.
- Los pasos necesarios para reproducir el problema.
- Capturas de pantalla u otros archivos que puedan ayudar a entenderlo.

¡Gracias por contribuir al proyecto!
