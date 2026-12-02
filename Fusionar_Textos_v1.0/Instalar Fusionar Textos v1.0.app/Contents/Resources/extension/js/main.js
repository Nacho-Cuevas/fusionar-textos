/*
 * Fusionar Textos
 * Controlador de interfaz CEP.
 * No accede al DOM de Illustrator: toda operación se delega al JSX.
 */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var mergeButton = $("mergeButton");
  var insertButton = $("insertButton");
  var refreshButton = $("refreshButton");
  var countNode = $("textCount");
  var previewNode = $("previewText");
  var statusNode = $("status");
  var statusText = $("statusText");
  var previewState = $("previewState");
  var previewReady = false;
  var selectedSeparator = "space";
  var selectedAlignment = "left";
  var selectedPositionMode = "first";
  var separatorValues = { none: "", space: " ", comma: ", ", semicolon: "; ", newline: "\r", tab: "\t" };

  function setStatus(message, type) {
    statusText.textContent = message || "";
    statusNode.className = "status" + (type ? " " + type : "");
  }

  function setPreviewReady(ready) {
    previewReady = !!ready;
    insertButton.disabled = !previewReady;
    previewState.textContent = previewReady ? "Preparada" : "Pendiente";
    previewState.className = previewReady ? "state-pill ready" : "state-pill";
  }

  function parseHostResponse(raw) {
    if (!raw || raw === "EvalScript error.") {
      throw new Error("No se ha podido comunicar con Illustrator. Comprueba que el panel se ejecuta dentro de Illustrator.");
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      throw new Error("La respuesta del motor de Illustrator no tiene un formato válido: " + raw);
    }
  }

  function callHost(expression, callback) {
    if (!window.__adobe_cep__ || typeof window.__adobe_cep__.evalScript !== "function") {
      setStatus("El panel no detecta el puente CEP. Ábrelo desde Illustrator, no desde un navegador.", "error");
      return;
    }
    try {
      window.__adobe_cep__.evalScript(expression, function (raw) {
        try {
          callback(parseHostResponse(raw));
        } catch (err) {
          setStatus(err.message || String(err), "error");
        }
      });
    } catch (err) {
      setStatus(err.message || String(err), "error");
    }
  }

  function refreshSelection() {
    callHost("$._FusionarTextos.inspectSelection()", function (result) {
      if (!result.ok) {
        countNode.textContent = "0";
        setStatus(result.message || "No se puede consultar la selección.", "error");
        return;
      }
      var count = result.data.textFrameCount || 0;
      countNode.textContent = String(count);
      if (count < 2) {
        setStatus("Selecciona dos o más cuadros de texto editables para comenzar.", "");
      } else {
        setStatus("Se han detectado " + count + " cuadros de texto. Puedes generar la vista previa.", "success");
      }
    });
  }

  function generatePreview() {
    setPreviewReady(false);
    previewNode.value = "";
    mergeButton.disabled = true;
    setStatus("Procesando selección y ordenando los cuadros…", "");
    var clean = $("cleanSpaces").checked ? "true" : "false";
    var lineBreaks = $("removeLineBreaks").checked ? "true" : "false";
    var preserve = $("preserveFormatting").checked ? "true" : "false";
    var keepPositions = $("keepOriginalPositions").checked ? "true" : "false";
    var separator = JSON.stringify(separatorValues[selectedSeparator]);
    var positionMode = JSON.stringify(selectedPositionMode);
    var alignment = JSON.stringify(selectedAlignment);
    callHost("$._FusionarTextos.preview(" + clean + "," + lineBreaks + "," + separator + "," + preserve + "," + keepPositions + "," + positionMode + "," + alignment + ")", function (result) {
      mergeButton.disabled = false;
      if (!result.ok) {
        countNode.textContent = String((result.data && result.data.count) || 0);
        setStatus(result.message || "No se ha podido generar la vista previa.", "error");
        return;
      }
      countNode.textContent = String(result.data.count);
      previewNode.value = result.data.text || "";
      setPreviewReady(true);
      setStatus("Vista previa generada con " + result.data.count + " cuadros de texto. Revisa el orden antes de insertar.", "success");
    });
  }

  var originalsDialog = $("originalsDialog");
  var pendingInsert = false;

  function showOriginalsDialog() {
    pendingInsert = true;
    originalsDialog.hidden = false;
    originalsDialog.setAttribute("aria-hidden", "false");
    $("keepOriginalsButton").focus();
  }

  function hideOriginalsDialog() {
    pendingInsert = false;
    originalsDialog.hidden = true;
    originalsDialog.setAttribute("aria-hidden", "true");
  }

  function performInsert(removeOriginals) {
    if (!previewReady) return;
    hideOriginalsDialog();
    insertButton.disabled = true;
    setStatus("Insertando el nuevo cuadro de texto…", "");
    var remove = removeOriginals ? "true" : "false";
    callHost("$._FusionarTextos.insert(" + remove + ")", function (result) {
      if (!result.ok) {
        insertButton.disabled = false;
        setStatus(result.message || "No se ha podido insertar el texto.", "error");
        return;
      }
      setPreviewReady(false);
      previewState.textContent = "Insertado";
      previewNode.value = result.data.text || previewNode.value;
      var message = result.message || "Texto insertado correctamente.";
      if (remove === "true") {
        message += " Cuadros originales eliminados: " + result.data.deletedCount + " de " + result.data.originalCount + ".";
      } else {
        message += " Los cuadros originales se han mantenido.";
      }
      setStatus(message, result.message && result.message.indexOf("no se pudieron") !== -1 ? "warning" : "success");
      refreshSelection();
    });
  }

  function insertText() {
    if (!previewReady) return;
    // Al conservar formatos, la decisión sobre los originales se solicita
    // expresamente en cada inserción; no se utiliza la casilla secundaria.
    if ($("preserveFormatting").checked) {
      showOriginalsDialog();
      return;
    }
    performInsert($("removeOriginals").checked);
  }

  function updateOriginalsControl() {
    var preserve = $("preserveFormatting").checked;
    $("removeOriginalsRow").hidden = preserve;
  }

  mergeButton.addEventListener("click", generatePreview);
  insertButton.addEventListener("click", insertText);
  $("keepOriginalsButton").addEventListener("click", function () { if (pendingInsert) performInsert(false); });
  $("deleteOriginalsButton").addEventListener("click", function () { if (pendingInsert) performInsert(true); });
  $("cancelInsertButton").addEventListener("click", function () {
    hideOriginalsDialog();
    setStatus("Inserción cancelada. No se ha modificado ningún cuadro de texto.", "");
  });
  originalsDialog.addEventListener("click", function (event) {
    if (event.target === originalsDialog) {
      hideOriginalsDialog();
      setStatus("Inserción cancelada. No se ha modificado ningún cuadro de texto.", "");
    }
  });
  refreshButton.addEventListener("click", refreshSelection);

  // Cambiar opciones invalida la vista previa anterior: evita insertar
  // contenido calculado con unos ajustes distintos a los visibles.
  $("cleanSpaces").addEventListener("change", function () { setPreviewReady(false); });
  $("removeLineBreaks").addEventListener("change", function () { setPreviewReady(false); });
  $("preserveFormatting").addEventListener("change", function () { setPreviewReady(false); updateOriginalsControl(); });

  var separatorButtons = document.querySelectorAll(".separator-button");
  for (var i = 0; i < separatorButtons.length; i++) {
    separatorButtons[i].addEventListener("click", function () {
      selectedSeparator = this.getAttribute("data-separator");
      for (var j = 0; j < separatorButtons.length; j++) {
        var active = separatorButtons[j] === this;
        separatorButtons[j].classList.toggle("active", active);
        separatorButtons[j].setAttribute("aria-pressed", active ? "true" : "false");
      }
      updatePositionModeVisibility();
      setStatus("Separador seleccionado. Genera de nuevo la vista previa para aplicar el cambio.", "");
    });
  }

  function updatePositionModeVisibility() {
    var showPositionControls = selectedSeparator === "none";
    $("positionModeSection").hidden = !showPositionControls;
    $("positionOptions").hidden = !($("keepOriginalPositions").checked && showPositionControls);
    $("newLayoutNote").hidden = $("keepOriginalPositions").checked;
    updateAlignmentAvailability();
    setPreviewReady(false);
  }

  function updateAlignmentAvailability() {
    var preserveLayout = selectedSeparator === "none" && $("keepOriginalPositions").checked && selectedPositionMode === "preserve";
    for (var i = 0; i < alignmentButtons.length; i++) {
      alignmentButtons[i].disabled = preserveLayout;
      alignmentButtons[i].title = preserveLayout
        ? "La conservación de posiciones requiere alineación izquierda."
        : "";
    }
    $("alignmentNote").textContent = preserveLayout
      ? "La alineación izquierda se aplica automáticamente para respetar los desplazamientos originales."
      : "La alineación se aplica a los párrafos de la nueva caja de texto.";
  }

  $("keepOriginalPositions").addEventListener("change", function () {
    updatePositionModeVisibility();
    setStatus(this.checked
      ? "Se intentará conservar la ubicación original. Elige el modo y genera la vista previa."
      : "Se generará una composición nueva con el separador y la alineación seleccionados.", "");
  });

  var positionRadios = document.querySelectorAll('input[name="positionMode"]');
  for (var pr = 0; pr < positionRadios.length; pr++) {
    positionRadios[pr].addEventListener("change", function () {
      if (this.checked) {
        selectedPositionMode = this.value;
        setPreviewReady(false);
        updateAlignmentAvailability();
        setStatus("Modo de posición actualizado. Genera de nuevo la vista previa.", "");
      }
    });
  }

  var alignmentButtons = document.querySelectorAll(".alignment-button");
  for (var ab = 0; ab < alignmentButtons.length; ab++) {
    alignmentButtons[ab].addEventListener("click", function () {
      selectedAlignment = this.getAttribute("data-align");
      for (var k = 0; k < alignmentButtons.length; k++) {
        var activeAlign = alignmentButtons[k] === this;
        alignmentButtons[k].classList.toggle("active", activeAlign);
        alignmentButtons[k].setAttribute("aria-pressed", activeAlign ? "true" : "false");
      }
      setPreviewReady(false);
      setStatus("Alineación actualizada. Genera de nuevo la vista previa.", "");
    });
  }

  updatePositionModeVisibility();
  updateOriginalsControl();

  if (window.__adobe_cep__) {
    refreshSelection();
  } else {
    setStatus("Vista de desarrollo: abre esta extensión desde Illustrator para utilizarla.", "error");
  }
})();
