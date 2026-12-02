FUSIONAR TEXTOS: FUSIONAR TEXTOS v1.0
===================================

PAQUETE
-------
Extensión CEP para Adobe Illustrator en macOS.
Interfaz: HTML + CSS + JavaScript.
Motor Illustrator: ExtendScript (.jsx).

INSTALACIÓN
-----------
1. Descomprime el ZIP en una carpeta local.
2. Cierra Illustrator.
3. Abre con doble clic "Instalar Fusionar Textos v1.0.app" y confirma la instalación.
   No requiere contraseña de administrador: instala únicamente en la carpeta
   CEP de la cuenta macOS que ejecuta el instalador.
4. Vuelve a abrir Illustrator.
5. Busca el panel en Ventana > Extensiones (heredadas) >
   Fusionar Textos. Según la versión/idioma de Illustrator,
   el apartado puede aparecer como Ventana > Extensiones.

Si macOS muestra una advertencia de seguridad, haz clic derecho sobre la app,
selecciona Abrir y confirma. No es necesario usar Terminal ni cambiar permisos.

Si no aparece:
- Ejecuta diagnose.command y revisa el resultado.
- Consulta ~/Library/Logs/CSXS/ para encontrar errores de carga.
- Confirma que tu compilación de Illustrator 2027 todavía incluye CEP.

La app instaladora copia la extensión a:
~/Library/Application Support/Adobe/CEP/extensions/

También habilita PlayerDebugMode para CSXS.11 y CSXS.12, necesario
para cargar extensiones CEP no firmadas durante pruebas internas.

USO
---
1. Abre un documento de Illustrator.
2. Selecciona directamente dos o más cuadros de texto editables.
3. Abre el panel Fusionar Textos.
4. Pulsa "Fusionar textos".
5. Comprueba el número de cuadros y revisa la vista previa.
6. Si el resultado es correcto, pulsa "Insertar texto".
   Si está activada la conservación de formatos, el panel preguntará si
   quieres eliminar los cuadros originales, mantenerlos o cancelar.
   Con el separador «Ninguna» puedes activar opcionalmente «Conservar la
   ubicación original de las cajas de texto». Si no se activa, se genera
   una composición nueva con el separador y la alineación elegidos.
7. El nuevo cuadro se crea en la capa activa, en la posición superior
   izquierda del conjunto seleccionado.
8. Con la conservación de formatos activada, la decisión sobre los
   originales se solicita mediante un diálogo en cada inserción.
   Si está desactivada, se utiliza la casilla de eliminación de originales.

ORDENACIÓN
----------
Los cuadros se ordenan por posición geométrica:
- De arriba abajo.
- De izquierda a derecha cuando pertenecen a la misma línea.

Se usa el centro vertical de cada cuadro y una tolerancia basada en la
altura media de los cuadros para agrupar elementos de una misma línea.

LIMPIEZA
--------
- "Limpiar espacios duplicados": normaliza tabulaciones y espacios repetidos.
- "Eliminar saltos de línea": convierte retornos de línea en espacios.
- Los cuadros se unen con un espacio entre contenidos.

LIMITACIONES IMPORTANTES
------------------------
- Solo se procesan objetos TextFrame seleccionados directamente.
  El texto dentro de grupos no se extrae automáticamente.
- El formato individual se puede conservar mediante la opción correspondiente.
- El nuevo objeto es texto de punto (Point Type), no texto de área.
- La conservación de formatos se limita a los atributos de carácter
  compatibles con Illustrator; los atributos de párrafo y efectos
  especiales pueden requerir revisión manual.
- La posición del nuevo cuadro se calcula a partir de los límites
  geométricos de los cuadros seleccionados.
- La vista previa se genera sobre la selección existente. No cambies
  los objetos seleccionados entre la vista previa y la inserción.
- No se ha certificado el comportamiento con todas las versiones,
  compilaciones, idiomas o arquitecturas de Illustrator 2027.

COMPATIBILIDAD CEP / ILLUSTRATOR 2027
-------------------------------------
El manifiesto declara Illustrator 30.0 o posterior y un runtime CEP
mínimo 11.0. Illustrator 2027 puede tener cambios en la disponibilidad
de CEP según la compilación y el runtime instalado.

Adobe ha anunciado la transición de Illustrator a UXP durante 2027 y
la retirada gradual de CEP. Este paquete es una implementación CEP
para pruebas; no se debe considerar certificada para producción hasta
validar que la compilación concreta de Illustrator 2027 carga paneles CEP.

Si el panel no aparece:
1. Confirma que la carpeta existe en la ruta indicada.
2. Reinicia Illustrator.
3. Comprueba si el menú "Extensiones (heredadas)" está disponible.
4. Revisa los registros en ~/Library/Logs/CSXS/
5. Confirma con el administrador de Illustrator qué runtime CEP está
   incluido y si la carga de extensiones CEP está permitida.

DESINSTALACIÓN
--------------
Cierra Illustrator y ejecuta uninstall.command.
La desinstalación elimina la carpeta de extensión, pero no revierte
PlayerDebugMode. Para desactivarlo manualmente:
defaults delete com.adobe.CSXS.11 PlayerDebugMode
defaults delete com.adobe.CSXS.12 PlayerDebugMode

ESTRUCTURA
----------
CSXS/manifest.xml       Registro de extensión CEP
host/FusionarTextos.jsx Motor de fusión e inserción para Illustrator
js/main.js             Controlador de interfaz y puente CEP
css/styles.css         Estilos del panel
index.html              Interfaz HTML
install.command         Instalador por usuario para macOS
uninstall.command       Desinstalador


## Novedades v1.1.1
Al conservar los formatos, el panel pregunta en cada inserción si se
eliminan o mantienen las cajas originales, y permite cancelar.

## Novedades v1.1.0
El panel incorpora botones para elegir el separador entre cuadros y una casilla para conservar los atributos tipográficos de carácter. Tras cambiar cualquiera de estas opciones, pulsa de nuevo «Fusionar textos» para actualizar la vista previa.


## Novedades v1.1.2
Se corrige la transferencia del atributo de trazo al conservar formatos:
los caracteres sin trazo en los originales se mantienen sin trazo en el
texto fusionado. Solo se copia el trazo cuando el carácter de origen tiene
un color de trazo real.


## Novedades de esta entrega (versión interna 1.2.2)
- Nuevo separador «Ninguna».
- Con «Ninguna», puedes iniciar el resultado en la posición de la primera caja o intentar conservar las posiciones visuales de los fragmentos.
- Añadida alineación de párrafo: izquierda, centrado, derecha y justificar todas las líneas.
- Nota: conservar posiciones visuales dentro de una única caja es una aproximación basada en tracking y desplazamiento de línea base. Las métricas tipográficas pueden producir diferencias; revisa el resultado en Illustrator.
- En el modo de conservación de posiciones se fuerza alineación izquierda para no alterar los desplazamientos relativos.


## Ajuste final de usabilidad
- El botón «Fusionar textos» se sitúa inmediatamente encima del área de previsualización.
- El botón «Insertar texto» queda inmediatamente debajo de la previsualización.
- La versión visible para los usuarios es v1.0; la versión técnica interna del paquete CEP es 1.2.2.


IDENTIDAD Y CONVIVENCIA
-----------------------
Esta edición utiliza el identificador CEP com.nachocuevas.fusionartextos y se instala en una carpeta independiente. No reemplaza ni desinstala otras extensiones de fusión de textos.

CRÉDITO
-------
Una herramienta de Nacho Cuevas y ChatGPT.
