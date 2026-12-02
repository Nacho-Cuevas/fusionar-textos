# Fusionar Textos

Extensión independiente para Adobe Illustrator que permite fusionar varias cajas de texto en una sola, conservando el contenido y ofreciendo opciones de separación, alineación, posicionamiento y conservación de formatos individuales.

**Una herramienta de Nacho Cuevas y ChatGPT.**

## Descarga e instalación

La descarga oficial para instalar la extensión está disponible en [Releases](https://github.com/Nacho-Cuevas/fusionar-textos/releases).

Descarga el ZIP de la versión correspondiente, descomprímelo y sigue las instrucciones incluidas en el paquete. No utilices los archivos sueltos del repositorio como instalador.

[Descargar Fusionar Textos v1.0](https://github.com/Nacho-Cuevas/fusionar-textos/releases/download/v1.0/Fusionar_Textos_v1.0_macOS_CEP.zip)

## Código fuente

El código de la versión 1.0 se organiza en la carpeta [Fusionar_Textos_v1.0](./Fusionar_Textos_v1.0/).

| Carpeta o archivo | Contenido |
|---|---|
| [CSXS](./Fusionar_Textos_v1.0/CSXS/) | Manifiesto de registro de la extensión CEP |
| [css](./Fusionar_Textos_v1.0/css/) | Estilos visuales del panel |
| [js](./Fusionar_Textos_v1.0/js/) | Lógica de la interfaz y comunicación con Illustrator |
| [index.html](./Fusionar_Textos_v1.0/index.html) | Estructura de la interfaz |
| [README técnico](./Fusionar_Textos_v1.0/README_TECNICO.md) | Notas técnicas del proyecto |
| [Historial de cambios](./Fusionar_Textos_v1.0/CHANGELOG.md) | Cambios de la versión |

El motor ExtendScript de Illustrator (host/FusionarTextos.jsx) también debe formar parte del código fuente. Antes de considerar el repositorio como una copia íntegra y reproducible del ZIP distribuido, se debe verificar que dicho archivo y el resto de los recursos coincidan exactamente con el paquete oficial.

## Tecnología y compatibilidad

- Extensión CEP para Adobe Illustrator.
- Interfaz: HTML, CSS y JavaScript.
- Motor de Illustrator: ExtendScript (JSX).
- Paquete de instalación: macOS.
- Desarrollado y probado en el entorno de Adobe Illustrator 2027 indicado en la documentación.

La compatibilidad con otras versiones de Illustrator y otros sistemas debe comprobarse antes de su uso.

## Licencia

Este proyecto se distribuye bajo la **Licencia MIT**. Esto permite utilizar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y vender copias del software, siempre que se incluya el aviso de copyright y el texto de permiso correspondiente.

El software se proporciona "tal cual", sin garantías de ningún tipo. Consulta el texto completo en el archivo [LICENSE](./LICENSE).

Copyright (c) 2026 Nacho Cuevas.

## Créditos

**Una herramienta de Nacho Cuevas y ChatGPT.**
