# Fusionar Textos v1.1 — Windows (experimental)

**Estado: NO PROBADO EN UN EQUIPO WINDOWS REAL.** Este paquete se prepara para recibir pruebas de la comunidad. No se garantiza todavía su instalación ni su funcionamiento.

## Contenido

- `Instalar-FusionarTextos.bat`: instala la extensión para el usuario actual.
- `Desinstalar-FusionarTextos.bat`: elimina únicamente la carpeta propia de Fusionar Textos.
- `Diagnostico-FusionarTextos.bat`: genera un informe de solo lectura.
- `Extension\`: debe contener los archivos de la extensión CEP.

## Instalación

1. Cierra Adobe Illustrator.
2. Descomprime el paquete completo.
3. Ejecuta `Instalar-FusionarTextos.bat`.
4. Vuelve a abrir Illustrator y busca Fusionar Textos en el menú de extensiones disponible en tu versión.

No requiere permisos de administrador: instala en `%APPDATA%\Adobe\CEP\extensions` y configura PlayerDebugMode en el Registro del usuario actual para los runtimes CEP 11 y 12.

## Desinstalación

Cierra Illustrator y ejecuta `Desinstalar-FusionarTextos.bat`. El desinstalador no elimina las preferencias PlayerDebugMode, ya que pueden ser utilizadas por otras extensiones CEP.

## Diagnóstico

Ejecuta `Diagnostico-FusionarTextos.bat`. Se creará un informe TXT junto al script. El diagnóstico no modifica archivos ni el Registro.

## Limitaciones conocidas

- Requiere una versión de Illustrator que incluya y permita cargar extensiones CEP.
- El instalador no puede confirmar por sí solo que el panel se abra o que las operaciones de Illustrator funcionen.
- El paquete debe probarse en Windows con la versión concreta de Illustrator antes de considerarse estable.

## Cómo colaborar

Abre un [issue](https://github.com/Nacho-Cuevas/fusionar-textos/issues) e indica versión de Windows, versión de Illustrator, resultado de instalación, apertura del panel y pruebas de fusión. Adjunta el informe generado por el diagnóstico y capturas si procede.

**Una herramienta de Nacho Cuevas y ChatGPT.**
