# Fusionar Textos

Extensión independiente para Adobe Illustrator que permite fusionar varias cajas de texto en una sola, conservando el contenido y ofreciendo opciones de separación, alineación, posicionamiento y conservación de formatos individuales.

**Una herramienta de Nacho Cuevas y ChatGPT.**

## Descarga e instalación

La versión pública disponible actualmente es la **v1.0 para macOS**, probada y funcionando correctamente en el entorno indicado en esta documentación. La descarga oficial está disponible en [Releases](https://github.com/Nacho-Cuevas/fusionar-textos/releases).

[Descargar Fusionar Textos v1.0 para macOS](https://github.com/Nacho-Cuevas/fusionar-textos/releases/download/v1.0/Fusionar_Textos_v1.0_macOS_CEP.zip)

**Windows:** estamos preparando una versión experimental para solicitar pruebas de la comunidad. Ya están publicados los scripts preliminares de [instalación, desinstalación y diagnóstico para Windows](./Fusionar_Textos_v1.1_Windows/README_WINDOWS.md), pero el paquete ZIP todavía debe generarse y validarse en un equipo real. No descargues ni instales archivos de macOS en Windows.

## Código fuente

El contenido completo del paquete v1.0 está publicado en [Fusionar_Textos_v1.0](./Fusionar_Textos_v1.0/). Incluye los archivos de la extensión, el motor ExtendScript, los instaladores y la documentación original del ZIP.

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

El código fuente se ha extraído directamente del ZIP oficial de la Release v1.0. El flujo de sincronización comprobó que el archivo descargado desde GitHub coincide con el SHA-256 esperado antes de publicarlo.

- SHA-256 del ZIP oficial: `33078f0a122f39ef7e5b561c1bd2ef9ab0ebbe86243267ad16c4e92e384fac45`
- [Comprobaciones SHA-256 de los archivos publicados](./SOURCE_CHECKSUMS.sha256)

## Tecnología y compatibilidad

- Extensión CEP para Adobe Illustrator.
- Interfaz: HTML, CSS y JavaScript.
- Motor de Illustrator: ExtendScript (JSX).
- **macOS:** paquete disponible, probado y funcionando correctamente en Adobe Illustrator 2027.
- **Windows:** adaptación en preparación; todavía no existe un instalador publicado ni pruebas de funcionamiento en un equipo Windows real.

Cuando publiquemos el paquete experimental para Windows, indicaremos expresamente que está pendiente de validación y pediremos a la comunidad que comparta sus resultados. La compatibilidad con otras versiones de Illustrator y otros entornos debe comprobarse antes de su uso.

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
