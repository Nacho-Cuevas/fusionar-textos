# Fusionar Textos para Windows — versión preliminar

Esta carpeta contiene los instaladores y herramientas de diagnóstico para Windows. El motor ExtendScript y la interfaz CEP son los mismos que utiliza el paquete macOS; no se ha creado una versión distinta de la lógica de fusión.

## Requisito importante

La instalación solo funcionará en una versión de Adobe Illustrator para Windows que incluya y permita cargar extensiones CEP. Que el instalador termine correctamente no garantiza que Illustrator ofrezca el menú de extensiones CEP. La disponibilidad de CEP depende de la compilación instalada de Illustrator.

Esta adaptación es preliminar y necesita pruebas en un equipo Windows real antes de considerarse una versión estable.

## Instalación

1. Descarga el repositorio completo o el paquete Windows que se publique para esta versión y descomprímelo.
2. Mantén la carpeta \`windows\` dentro de \`Fusionar_Textos_v1.0\`, junto a las carpetas \`CSXS\`, \`host\`, \`js\` y \`css\`.
3. Cierra Illustrator.
4. Ejecuta \`windows\\Instalar-Fusionar-Textos.bat\`.
5. Abre Illustrator y comprueba si aparece **Fusionar Textos** en **Ventana > Extensiones (heredadas)**.

No se requieren permisos de administrador: la extensión se instala en el perfil del usuario actual. El instalador conserva una copia de seguridad si ya existe una instalación con el mismo identificador.

## Desinstalación

Cierra Illustrator y ejecuta \`windows\\Desinstalar-Fusionar-Textos.bat\`. Se elimina únicamente la carpeta de Fusionar Textos del perfil actual. No se modifican otras extensiones ni se eliminan las preferencias CEP compartidas.

## Diagnóstico

Ejecuta \`windows\\Diagnostico-Fusionar-Textos.bat\` para comprobar los archivos instalados y el valor de \`PlayerDebugMode\` de los runtimes CEP 11 y 12.

## Qué se ha adaptado

- Ruta de instalación de extensiones CEP para Windows: \`%APPDATA%\\Adobe\\CEP\\extensions\`.
- Instalación y desinstalación por usuario.
- Activación de \`PlayerDebugMode\` en el registro del usuario actual.
- Diagnóstico básico de archivos y preferencias CEP.

## Estado de validación

- El código compartido HTML, CSS, JavaScript y ExtendScript se reutiliza sin cambios específicos de sistema operativo conocidos.
- El instalador PowerShell y los archivos BAT están preparados para Windows.
- No se ha ejecutado Illustrator en Windows desde este entorno. Por tanto, no se certifica todavía la carga del panel ni el comportamiento de las funciones dentro de Illustrator.
- Antes de publicar una versión estable, hay que probar la instalación y las funciones de fusión, conservación de formato, separadores, alineación, posiciones y gestión de originales en Illustrator para Windows.

**Créditos:** Una herramienta de Nacho Cuevas y ChatGPT.
