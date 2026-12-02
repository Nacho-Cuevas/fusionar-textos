/*
 * Fusionar Textos
 * Motor de Illustrator (ExtendScript)
 * Versión 1.2.0
 *
 * Este archivo es la única capa que accede al DOM de Illustrator.
 * No contiene código de interfaz.
 */
#target illustrator

if (typeof $._FusionarTextos === "undefined") {
    $._FusionarTextos = {};
}

(function (engine) {
    var cachedFrames = [];
    var cachedText = "";
    var cachedBounds = null;
    var cachedCharMap = [];
    var cachedPreserveFormatting = false;
    var cachedPositionMode = "new";
    var cachedKeepOriginalPositions = false;
    var cachedAlignment = "left";
    var cachedOrderedItems = [];

    function jsonEscape(value) {
        return String(value)
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"')
            .replace(/\r/g, "\\r")
            .replace(/\n/g, "\\n")
            .replace(/\t/g, "\\t")
            .replace(/\u0008/g, "\\b")
            .replace(/\u000C/g, "\\f");
    }

    function toJSON(value) {
        if (value === null || typeof value === "undefined") return "null";
        if (typeof value === "string") return '"' + jsonEscape(value) + '"';
        if (typeof value === "number" || typeof value === "boolean") return String(value);
        if (value instanceof Array) {
            var a = [];
            for (var i = 0; i < value.length; i++) a.push(toJSON(value[i]));
            return "[" + a.join(",") + "]";
        }
        var pairs = [];
        for (var key in value) {
            if (value.hasOwnProperty(key)) pairs.push(toJSON(key) + ":" + toJSON(value[key]));
        }
        return "{" + pairs.join(",") + "}";
    }

    function response(ok, data, message) {
        return toJSON({
            ok: !!ok,
            data: data || {},
            message: message || ""
        });
    }

    function getDocument() {
        if (app.documents.length < 1) {
            throw new Error("No hay ningún documento abierto en Illustrator.");
        }
        return app.activeDocument;
    }

    function getSelectedTextFrames() {
        var doc = getDocument();
        var selection = doc.selection;
        var frames = [];
        if (!selection || selection.length === 0) return frames;

        // Solo se procesan cuadros de texto seleccionados directamente.
        // No se recorren grupos ni elementos anidados de forma implícita.
        for (var i = 0; i < selection.length; i++) {
            try {
                if (selection[i] && selection[i].typename === "TextFrame") {
                    frames.push(selection[i]);
                }
            } catch (ignore) {}
        }
        return frames;
    }

    function getFrameInfo(frame, index) {
        var b = frame.geometricBounds; // [left, top, right, bottom]
        var left = Number(b[0]);
        var top = Number(b[1]);
        var right = Number(b[2]);
        var bottom = Number(b[3]);
        return {
            frame: frame,
            index: index,
            text: String(frame.contents),
            left: left,
            top: top,
            right: right,
            bottom: bottom,
            centerY: (top + bottom) / 2,
            height: Math.abs(top - bottom)
        };
    }

    function median(values) {
        if (!values.length) return 12;
        values.sort(function (a, b) { return a - b; });
        var mid = Math.floor(values.length / 2);
        return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
    }

    function sortFrames(frames) {
        var items = [];
        var heights = [];
        var i;
        for (i = 0; i < frames.length; i++) {
            var item = getFrameInfo(frames[i], i);
            items.push(item);
            if (item.height > 0) heights.push(item.height);
        }

        // La tolerancia se adapta al tamaño tipográfico medio.
        // Se evita que pequeñas diferencias de coordenadas creen filas nuevas.
        var tolerance = Math.max(2.5, median(heights) * 0.35);

        // Primero se ordena estrictamente por coordenada vertical.
        // La agrupación en filas se realiza en un segundo paso para evitar
        // comparadores mixtos no transitivos cuando hay pequeñas desviaciones.
        items.sort(function (a, b) {
            if (a.centerY !== b.centerY) return b.centerY - a.centerY;
            return a.index - b.index;
        });

        // Agrupación por líneas: una vez ordenados verticalmente,
        // los elementos cuya coordenada central cae dentro de la tolerancia
        // de la línea se ordenan horizontalmente.
        var rows = [];
        for (i = 0; i < items.length; i++) {
            var placed = false;
            for (var r = 0; r < rows.length; r++) {
                if (Math.abs(items[i].centerY - rows[r].anchorY) <= tolerance) {
                    rows[r].items.push(items[i]);
                    rows[r].sumY += items[i].centerY;
                    rows[r].anchorY = rows[r].sumY / rows[r].items.length;
                    placed = true;
                    break;
                }
            }
            if (!placed) {
                rows.push({
                    anchorY: items[i].centerY,
                    sumY: items[i].centerY,
                    items: [items[i]]
                });
            }
        }

        rows.sort(function (a, b) { return b.anchorY - a.anchorY; });
        var ordered = [];
        for (r = 0; r < rows.length; r++) {
            rows[r].items.sort(function (a, b) {
                if (a.left !== b.left) return a.left - b.left;
                return a.index - b.index;
            });
            for (i = 0; i < rows[r].items.length; i++) ordered.push(rows[r].items[i]);
        }
        return ordered;
    }

    function normalizeTextWithMap(text, cleanSpaces, removeLineBreaks) {
        var source = String(text);
        var chars = [];
        var indexes = [];
        var i = 0;
        // Mantener un índice de origen por carácter permite trasladar los
        // atributos tipográficos incluso cuando se normalizan espacios.
        while (i < source.length) {
            var ch = source.charAt(i);
            if (ch === "\r" && i + 1 < source.length && source.charAt(i + 1) === "\n") {
                chars.push("\n"); indexes.push(i); i += 2; continue;
            }
            if (ch === "\r") ch = "\n";
            if (ch === "\u00A0") ch = " ";
            chars.push(ch); indexes.push(i); i++;
        }
        if (removeLineBreaks) {
            for (i = 0; i < chars.length; i++) {
                if (chars[i] === "\n") chars[i] = " ";
            }
        }
        if (cleanSpaces) {
            var outChars = [], outIndexes = [];
            for (i = 0; i < chars.length; i++) {
                var c = chars[i];
                if (c === "\t" || c === "\f" || c === "\v") c = " ";
                if (c === " " && outChars.length && outChars[outChars.length - 1] === " ") continue;
                outChars.push(c); outIndexes.push(indexes[i]);
            }
            chars = outChars; indexes = outIndexes;
            if (removeLineBreaks) {
                while (chars.length && chars[0] === " ") { chars.shift(); indexes.shift(); }
                while (chars.length && chars[chars.length - 1] === " ") { chars.pop(); indexes.pop(); }
            } else {
                // Quitar espacios horizontales al principio/final de cada línea.
                var c2 = [], i2 = [], atLineStart = true;
                for (i = 0; i < chars.length; i++) {
                    if (chars[i] === "\n") {
                        while (c2.length && c2[c2.length - 1] === " ") { c2.pop(); i2.pop(); }
                        c2.push(chars[i]); i2.push(indexes[i]); atLineStart = true;
                    } else if (atLineStart && chars[i] === " ") {
                        continue;
                    } else {
                        c2.push(chars[i]); i2.push(indexes[i]);
                        if (chars[i] !== " ") atLineStart = false;
                    }
                }
                while (c2.length && c2[c2.length - 1] === " ") { c2.pop(); i2.pop(); }
                chars = c2; indexes = i2;
            }
        }
        return { text: chars.join(""), indexes: indexes };
    }

    function copyCharacterFormatting(newFrame, charMap) {
        // Atributos de carácter habituales de Illustrator. Se copian por
        // carácter para conservar mezclas de tipografías, tamaños y colores.
        var properties = [
            "textFont", "size", "leading", "tracking", "horizontalScale", "verticalScale",
            "baselineShift", "capitalization", "kerningMethod", "autoKerning", "ligature",
            "discretionaryLigature", "contextualLigature", "figureStyle", "fractions",
            "ordinals", "swash", "titling", "connectionForms", "stylisticAlternates",
            "ornaments", "underline", "strikeThrough", "fillColor",
            "overprintFill", "akiLeft", "akiRight", "noBreak"
        ];
        var copied = 0;
        for (var i = 0; i < charMap.length; i++) {
            var ref = charMap[i];
            if (!ref || !ref.frame) continue;
            try {
                var sourceChars = ref.frame.textRange.characters;
                var targetChars = newFrame.textRange.characters;
                var sourceAttr = sourceChars[ref.index].characterAttributes;
                var targetAttr = targetChars[i].characterAttributes;
                for (var p = 0; p < properties.length; p++) {
                    try { targetAttr[properties[p]] = sourceAttr[properties[p]]; } catch (ignoreProperty) {}
                }

                // Illustrator puede devolver un color de trazo por defecto
                // aunque visualmente el carácter de origen no tenga trazo.
                // No se copia a ciegas: primero se inicializa el destino como
                // "Sin color" y solo se transfiere un trazo real del original.
                try {
                    var sourceStroke = sourceAttr.strokeColor;
                    var sourceStrokeType = sourceStroke && sourceStroke.typename
                        ? String(sourceStroke.typename) : "";
                    var sourceHasStroke = sourceStroke && sourceStrokeType !== "NoColor";
                    targetAttr.strokeColor = new NoColor();
                    targetAttr.strokeWeight = 0;
                    targetAttr.overprintStroke = false;
                    if (sourceHasStroke) {
                        targetAttr.strokeColor = sourceStroke;
                        try { targetAttr.strokeWeight = sourceAttr.strokeWeight; } catch (ignoreStrokeWeight) {}
                        try { targetAttr.overprintStroke = sourceAttr.overprintStroke; } catch (ignoreOverprintStroke) {}
                    }
                } catch (ignoreStroke) {}
                copied++;
            } catch (ignoreCharacter) {}
        }
        return copied;
    }

    function applyParagraphAlignment(frame, alignment) {
        var value = Justification.LEFT;
        if (alignment === "center") value = Justification.CENTER;
        else if (alignment === "right") value = Justification.RIGHT;
        else if (alignment === "justify") {
            value = Justification.FULLJUSTIFYLASTLINEFULL;
            if (typeof value === "undefined") value = Justification.FULLJUSTIFY;
        }
        try { frame.textRange.paragraphAttributes.justification = value; } catch (ignoreParagraphAlignment) {}
    }

    function applyVisualOffsets(newFrame, orderedItems, charMap) {
        // Aproxima la posición visual original dentro de una única secuencia de texto:
        // baselineShift por carácter y tracking adicional en cada unión.
        // Illustrator no ofrece posiciones X/Y independientes por fragmento dentro
        // de un único TextFrame; las métricas de fuente pueden producir pequeñas diferencias.
        var targetChars = newFrame.textRange.characters;
        var firstPos = orderedItems[0].frame.position;
        var previousRef = null;
        var previousTargetIndex = -1;
        var adjusted = 0;
        for (var i = 0; i < charMap.length; i++) {
            var ref = charMap[i];
            if (!ref || !ref.frame) continue;
            if (previousRef && previousRef.frame !== ref.frame) {
                try {
                    var prevBounds = previousRef.frame.geometricBounds;
                    var nextBounds = ref.frame.geometricBounds;
                    var gap = Number(nextBounds[0]) - Number(prevBounds[2]);
                    var prevSourceChar = previousRef.frame.textRange.characters[previousRef.index];
                    var prevSize = Number(prevSourceChar.characterAttributes.size);
                    if (prevSize > 0 && previousTargetIndex >= 0) {
                        var targetPrevAttr = targetChars[previousTargetIndex].characterAttributes;
                        var existingTracking = Number(targetPrevAttr.tracking) || 0;
                        targetPrevAttr.tracking = existingTracking + (gap / prevSize) * 1000;
                    }
                } catch (ignoreTrackingOffset) {}
            }
            try {
                var sourcePosition = ref.frame.position;
                var deltaY = Number(sourcePosition[1]) - Number(firstPos[1]);
                var sourceChar = ref.frame.textRange.characters[ref.index];
                var sourceShift = Number(sourceChar.characterAttributes.baselineShift) || 0;
                targetChars[i].characterAttributes.baselineShift = sourceShift + deltaY;
                adjusted++;
            } catch (ignoreBaselineOffset) {}
            previousRef = ref;
            previousTargetIndex = i;
        }
        return adjusted;
    }

    function calculateUnionBounds(items) {
        var left = items[0].left;
        var top = items[0].top;
        for (var i = 1; i < items.length; i++) {
            if (items[i].left < left) left = items[i].left;
            if (items[i].top > top) top = items[i].top;
        }
        return [left, top];
    }

    engine.inspectSelection = function () {
        try {
            var frames = getSelectedTextFrames();
            return response(true, {
                selectedCount: app.activeDocument.selection ? app.activeDocument.selection.length : 0,
                textFrameCount: frames.length
            }, "");
        } catch (e) {
            return response(false, { selectedCount: 0, textFrameCount: 0 }, e.message || String(e));
        }
    };

    engine.preview = function (cleanSpaces, removeLineBreaks, separator, preserveFormatting, keepOriginalPositions, positionMode, alignment) {
        try {
            var frames = getSelectedTextFrames();
            if (frames.length < 2) {
                cachedFrames = [];
                cachedText = "";
                cachedBounds = null;
                cachedCharMap = [];
                return response(false, {
                    count: frames.length,
                    text: ""
                }, "Selecciona al menos dos cuadros de texto editables.");
            }

            var ordered = sortFrames(frames);
            var contents = [];
            var charMap = [];
            var joiner = typeof separator === "string" ? separator : " ";
            for (var i = 0; i < ordered.length; i++) {
                var normalized = normalizeTextWithMap(ordered[i].text, cleanSpaces, removeLineBreaks);
                contents.push(normalized.text);
                for (var c = 0; c < normalized.indexes.length; c++) {
                    charMap.push({ frame: ordered[i].frame, index: normalized.indexes[c] });
                }
                if (i < ordered.length - 1) {
                    for (var j = 0; j < joiner.length; j++) {
                        var lastIndex = Math.max(0, ordered[i].text.length - 1);
                        charMap.push({ frame: ordered[i].frame, index: lastIndex });
                    }
                }
            }

            cachedFrames = [];
            for (i = 0; i < ordered.length; i++) cachedFrames.push(ordered[i].frame);
            cachedText = contents.join(joiner);
            cachedCharMap = charMap;
            cachedPreserveFormatting = preserveFormatting === true;
            cachedKeepOriginalPositions = keepOriginalPositions === true;
            cachedPositionMode = cachedKeepOriginalPositions
                ? (positionMode === "preserve" ? "preserve" : "first")
                : "new";
            cachedAlignment = alignment || "left";
            cachedOrderedItems = ordered;
            if (cachedPositionMode === "new") {
                // Composición nueva: anclar la caja en el extremo superior izquierdo
                // del conjunto, sin aplicar desplazamientos individuales de origen.
                cachedBounds = calculateUnionBounds(ordered);
            } else {
                var firstAnchor = ordered[0].frame.position;
                cachedBounds = [Number(firstAnchor[0]), Number(firstAnchor[1])];
            }

            return response(true, {
                count: ordered.length,
                text: cachedText,
                preserveFormatting: cachedPreserveFormatting,
                positionMode: cachedPositionMode,
                alignment: cachedAlignment
            }, "Vista previa generada.");
        } catch (e) {
            cachedFrames = [];
            cachedText = "";
            cachedBounds = null;
            cachedCharMap = [];
            return response(false, {}, e.message || String(e));
        }
    };

    engine.insert = function (removeOriginals) {
        try {
            var doc = getDocument();
            if (cachedFrames.length < 2 || cachedText === "" || !cachedBounds) {
                throw new Error("Primero debes generar una vista previa válida.");
            }

            // Crear el nuevo cuadro antes de tocar los originales.
            var newFrame = doc.textFrames.add();
            newFrame.kind = TextType.POINTTEXT;
            newFrame.contents = cachedText;
            newFrame.position = [cachedBounds[0], cachedBounds[1]];
            try { newFrame.name = "Fusionar Textos - Textos fusionados"; } catch (ignoreName) {}
            var formattedCharacters = 0;
            if (cachedPreserveFormatting) {
                formattedCharacters = copyCharacterFormatting(newFrame, cachedCharMap);
            }
            var visuallyAdjustedFragments = 0;
            if (cachedPositionMode === "preserve") {
                visuallyAdjustedFragments = applyVisualOffsets(newFrame, cachedOrderedItems, cachedCharMap);
                // La alineación izquierda es necesaria para que el tracking de cada
                // unión conserve el punto de inicio calculado de cada fragmento.
                applyParagraphAlignment(newFrame, "left");
            } else {
                applyParagraphAlignment(newFrame, cachedAlignment);
            }

            var deleted = 0;
            var deletionWarning = "";
            if (removeOriginals) {
                for (var i = 0; i < cachedFrames.length; i++) {
                    try {
                        cachedFrames[i].remove();
                        deleted++;
                    } catch (deleteError) {
                        deletionWarning = "El cuadro nuevo se creó, pero no se pudieron eliminar todos los originales.";
                    }
                }
            }

            // Seleccionar el resultado para facilitar su localización.
            try {
                doc.selection = null;
                newFrame.selected = true;
            } catch (ignoreSelection) {}

            var resultText = cachedText;
            var count = cachedFrames.length;
            var wasPreservePosition = cachedPositionMode === "preserve";
            cachedFrames = [];
            cachedText = "";
            cachedBounds = null;
            cachedCharMap = [];
            cachedPreserveFormatting = false;
            cachedPositionMode = "new";
            cachedKeepOriginalPositions = false;
            cachedAlignment = "left";
            cachedOrderedItems = [];

            return response(true, {
                inserted: true,
                formattedCharacters: formattedCharacters,
                visuallyAdjustedFragments: visuallyAdjustedFragments,
                deletedCount: deleted,
                originalCount: count,
                text: resultText
            }, deletionWarning || (wasPreservePosition
                ? "Texto fusionado. Se han aplicado ajustes aproximados para reproducir las posiciones visuales originales."
                : "Texto fusionado e insertado correctamente."));
        } catch (e) {
            return response(false, {}, e.message || String(e));
        }
    };
})($._FusionarTextos);
