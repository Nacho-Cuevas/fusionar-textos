# Fusionar Textos

Extensión CEP para Adobe Illustrator en macOS que permite combinar dos o más cuadros de texto seleccionados en un único cuadro editable.

**Una herramienta de Nacho Cuevas y ChatGPT.**

## Funciones
- Vista previa antes de insertar el resultado.
- Separadores: ninguno, espacio, coma, punto y coma, salto de línea y tabulación.
- Limpieza opcional de espacios duplicados y saltos de línea.
- Conservación opcional de formatos individuales de carácter.
- Opción de mantener, eliminar o cancelar la eliminación de los cuadros originales.
- Opciones de ubicación y alineación del resultado.

## Instalación en macOS
1. Descarga y descomprime el paquete ZIP de la versión.
2. Cierra Illustrator.
3. Abre `Instalar Fusionar Textos v1.0.app` y confirma.
4. Abre Illustrator y busca **Fusionar Textos** en `Ventana > Extensiones (heredadas)` o en el menú de extensiones disponible en tu versión.

La instalación se realiza en la carpeta CEP de tu usuario, sin privilegios de administrador. El instalador puede activar `PlayerDebugMode` para los runtimes CEP 11 y 12, necesario para extensiones CEP no firmadas.

## Compatibilidad y limitaciones
- Extensión CEP; requiere que la compilación instalada de Illustrator incluya y permita cargar CEP.
- Solo procesa cuadros `TextFrame` seleccionados directamente; no extrae automáticamente texto anidado en grupos.
- La conservación de formato se limita a atributos de carácter compatibles con Illustrator.
- La aproximación de posiciones visuales dentro de una única caja puede requerir ajustes manuales.
- No se certifica el comportamiento en todas las versiones, idiomas o arquitecturas de Illustrator.

## Desinstalación
Cierra Illustrator y ejecuta `uninstall.command`. Solo elimina la carpeta CEP propia de Fusionar Textos.

## Estructura
- `CSXS/manifest.xml`: manifiesto CEP.
- `host/FusionarTextos.jsx`: motor ExtendScript.
- `js/main.js`: interfaz y puente CEP.
- `css/styles.css`: estilos.
- `index.html`: panel.
- `Instalar Fusionar Textos v1.0.app`: instalador gráfico.
- `diagnose.command`: diagnóstico de instalación.
- `uninstall.command`: desinstalador.
