# Fusionar Textos v1.1 — Windows (experimental)

**Estado: NO PROBADO EN UN EQUIPO WINDOWS REAL.** Este paquete se prepara para recibir pruebas de la comunidad. No se garantiza todavía su instalación ni su funcionamiento.

## Contenido

- `Instalar-FusionarTextos.bat`: instala la extensión para el usuario actual.
- `Desinstalar-FusionarTextos.bat`: elimina únicamente la carpeta propia de Fusionar Textos.
- `Diagnostico-FusionarTextos.bat`: genera un informe y recopila los registros CEP de Illustrator que encuentre.
- `Extension\\`: contiene los archivos de la extensión CEP.

## Instalación

1. Cierra Adobe Illustrator.
2. Descomprime el paquete completo.
3. Ejecuta `Instalar-FusionarTextos.bat`.
4. Vuelve a abrir Illustrator y busca Fusionar Textos en el menú de extensiones disponible en tu versión.

No requiere permisos de administrador: instala en `%APPDATA%\\Adobe\\CEP\\extensions` y configura PlayerDebugMode en el Registro del usuario actual para los runtimes CEP 11 y 12.

## Desinstalación

Cierra Illustrator y ejecuta `Desinstalar-FusionarTextos.bat`. El desinstalador no elimina las preferencias PlayerDebugMode, ya que pueden ser utilizadas por otras extensiones CEP.

## Diagnóstico y recopilación de registros

1. Si Illustrator presenta un problema, intenta reproducirlo primero.
2. Cierra Illustrator para que los registros se terminen de escribir.
3. Ejecuta `Diagnostico-FusionarTextos.bat`.
4. Busca junto al script el informe `Diagnostico_FusionarTextos_*.txt` y la carpeta `Logs_CEP_*`.
5. Adjunta ambos elementos al [issue de GitHub](https://github.com/Nacho-Cuevas/fusionar-textos/issues).

El diagnóstico examina las carpetas temporales del usuario (`%TEMP%` y `%LOCALAPPDATA%\\Temp`) y busca registros de Illustrator como:

- `CEP*-ILST*.log` — registros principales de CEP/PlugPlug.
- `CEPHtmlEngine*ILST*.log` — registros del motor HTML de CEP.
- `csxs*-ILST*.log` — formato de registro de versiones anteriores.
- `cef_debug.log` — registro CEF, si existe.

Copia como máximo los 20 registros más recientes que encuentre, con un límite de 5 MB por archivo. Los archivos originales no se modifican. Si no encuentra registros, el informe lo indicará; comprueba que has abierto Illustrator y reproducido el problema antes de volver a ejecutarlo.

El diagnóstico también informa de los valores PlayerDebugMode y LogLevel de las claves CSXS.10, CSXS.11 y CSXS.12. No cambia el Registro ni activa automáticamente el registro detallado.

**Privacidad:** los registros pueden incluir nombres de usuario, rutas locales y otra información técnica del equipo. Revísalos antes de publicarlos o compartirlos. Si contienen datos privados, ocúltalos antes de adjuntarlos.

## Limitaciones conocidas

- Requiere una versión de Illustrator que incluya y permita cargar extensiones CEP.
- El instalador no puede confirmar por sí solo que el panel se abra o que las operaciones de Illustrator funcionen.
- El paquete debe probarse en Windows con la versión concreta de Illustrator antes de considerarse estable.
- La ubicación y disponibilidad de los registros pueden variar según la versión de CEP y la instalación de Adobe.

## Cómo colaborar

Abre un [issue](https://github.com/Nacho-Cuevas/fusionar-textos/issues) e indica versión de Windows, versión exacta de Illustrator, resultado de instalación, apertura del panel y pruebas de fusión. Adjunta el informe TXT y la carpeta de registros CEP si procede.

**Una herramienta de Nacho Cuevas y ChatGPT.**
