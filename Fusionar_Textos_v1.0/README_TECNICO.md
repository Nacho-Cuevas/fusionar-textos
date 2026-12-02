# Fusionar Textos

## Arquitectura

La solución separa dos capas:

- **Cliente CEP** (`index.html`, `css/styles.css`, `js/main.js`): interfaz,
  validación visual y llamadas al puente CEP.
- **Motor host** (`host/FusionarTextos.jsx`): único componente que accede
  al DOM de Illustrator y ejecuta operaciones sobre documentos.

La comunicación se realiza mediante `window.__adobe_cep__.evalScript()`.
No se incluye `CSInterface.js`: se utiliza directamente la API CEP mínima
necesaria para ejecutar ExtendScript.

## API del motor ExtendScript

- `$._FusionarTextos.inspectSelection()`
  Devuelve número de objetos seleccionados y TextFrames directos detectados.
- `$._FusionarTextos.preview(cleanSpaces, removeLineBreaks)`
  Ordena los cuadros, aplica las opciones de limpieza y devuelve texto para
  la vista previa. Conserva referencias temporales a los cuadros originales.
- `$._FusionarTextos.insert(removeOriginals)`
  Crea el nuevo cuadro de texto. Solo después de crearlo intenta eliminar
  los originales si la opción está activada.

Todas las funciones devuelven un objeto JSON serializado como texto:
`{ "ok": true|false, "data": {...}, "message": "..." }`.

## Seguridad de la operación

La eliminación de originales está desactivada por defecto. El motor crea
primero el cuadro fusionado y solo después intenta eliminar los originales.
La vista previa se invalida al cambiar las opciones de limpieza.

## Ordenación

Se calcula el centro vertical y la altura de cada cuadro a partir de
`geometricBounds`. Se aplica una tolerancia del 35 % de la altura mediana,
con un mínimo de 2,5 puntos. Cada fila se ordena de izquierda a derecha.

## Pruebas recomendadas

1. Dos cuadros en la misma línea.
2. Cuatro idiomas en una columna.
3. Dos filas con leves diferencias de alineación.
4. Textos con retornos, tabulaciones y espacios repetidos.
5. Texto con acentos, eñes, símbolos y caracteres no latinos.
6. Selección mixta de texto y objetos no textuales.
7. Documento sin selección y documento sin cuadros de texto.
8. Eliminación de originales desactivada y activada.
9. Documento con varias mesas de trabajo y capas.

## Pendiente de validación en Illustrator real

Este entorno de generación no ejecuta Illustrator. Antes de distribuir
internamente, hay que probar el manifiesto y el runtime CEP en la versión
exacta de Illustrator 2027 instalada en la empresa.


## Funciones añadidas en v1.1.0
- El separador se selecciona en el panel y se aplica entre los cuadros ordenados.
- La conservación de formato copia atributos de carácter por posición de origen, incluidos fuente, tamaño, interlineado, tracking, escalas, desplazamiento de línea base, subrayado, tachado, relleno y trazo, cuando Illustrator permite asignarlos.
- La conservación de formato no garantiza reproducir atributos de párrafo, estilos de objeto, efectos de apariencia, transparencias ni ajustes especiales de texto. Revisar visualmente el resultado antes de producción.
- El mapeo de caracteres se calcula junto con la normalización de espacios para mantener la correspondencia con los caracteres originales.


## Diálogo de originales (v1.1.1)
Cuando `preserveFormatting` está activado, la interfaz muestra un diálogo antes de insertar. El usuario puede mantener originales, eliminarlos o cancelar. La decisión se pasa a `engine.insert(removeOriginals)`; no se elimina ningún original antes de que el nuevo TextFrame se haya creado. La casilla secundaria de eliminación se oculta mientras se conserva el formato.


## Corrección de trazo (v1.1.2)
La copia de atributos ya no transfiere strokeColor, strokeWeight ni
overprintStroke dentro del bucle genérico. Se inicializa cada carácter de
destino con NoColor y peso 0; si el carácter de origen expone un color de
trazo distinto de NoColor, se copian entonces sus atributos de trazo.


## Funciones añadidas en v1.2.1
- Separador «Ninguna»: concatena el contenido de los cuadros sin insertar caracteres entre ellos.
- En modo «Ninguna», permite elegir entre iniciar el nuevo cuadro en el punto de inserción de la primera caja ordenada o aproximar las posiciones visuales originales.
- La aproximación de posiciones utiliza desplazamiento de línea base por fragmento y tracking adicional en las uniones. Illustrator no permite asignar coordenadas X/Y independientes a fragmentos dentro de un único TextFrame; el resultado puede requerir ajuste manual y no garantiza coincidencia geométrica exacta.
- Añadida alineación de párrafo: izquierda, centrada, derecha y justificar todas las líneas.
- En el modo de conservación de posiciones se fuerza alineación izquierda, porque aplicar centrado/derecha/justificación alteraría las posiciones relativas calculadas.
- La alineación se aplica a los párrafos de la nueva caja. En una fusión sin saltos de párrafo, su efecto puede ser poco visible.
- Se conserva el tratamiento de NoColor para evitar añadir trazos que no existían en los originales.

## Pruebas recomendadas específicas v1.2.1
1. «Ninguna» + posición de primera caja, con textos de distintas fuentes.
2. «Ninguna» + conservar posiciones, con cajas a distintas alturas y separaciones horizontales.
3. «Ninguna» + conservar posiciones con textos solapados.
4. Cada alineación de párrafo con separadores de espacio, coma y salto de línea.
5. Conservar formatos activado y desactivado; verificar que no aparece trazo no deseado.
6. Confirmar que mantener/eliminar originales/cancelar sigue funcionando.
