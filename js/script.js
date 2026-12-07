
/* ========================================================================
   MÓDULO 1: POBLADO DE LA TABLA DE SÍMBOLOS MEDIANTE ELEMENTOS <IMG>
   ======================================================================== */
function svgToDataUri(svgContent) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgContent.trim());
}

const SYMBOL_CATALOG = [
    {
        name: "Flecha de inicio",
        meaning: "Indica el punto de entrada al autómata y señala directamente hacia el estado inicial q₀.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="44" viewBox="0 0 96 44">
          <defs><marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#183630"/></marker></defs>
          <line x1="10" y1="22" x2="54" y2="22" stroke="#183630" stroke-width="3" marker-end="url(#a1)"/>
          <circle cx="72" cy="22" r="14" fill="#ffffff" stroke="#183630" stroke-width="2.5"/>
        </svg>`
    },
    {
        name: "Estado simple (nodo)",
        meaning: "Representa un estado interno o intermedio qᵢ ∈ Q del autómata finito.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="44" viewBox="0 0 64 44">
          <circle cx="32" cy="22" r="16" fill="#ffffff" stroke="#183630" stroke-width="2.5"/>
        </svg>`
    },
    {
        name: "Estado de aceptación (doble círculo)",
        meaning: "Representa un estado final qf ∈ F. Si una cadena termina aquí tras leerse completa, es aceptada.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="44" viewBox="0 0 64 44">
          <circle cx="32" cy="22" r="18" fill="#ffffff" stroke="#006633" stroke-width="2.5"/>
          <circle cx="32" cy="22" r="13" fill="none" stroke="#006633" stroke-width="2"/>
        </svg>`
    },
    {
        name: "Transición etiquetada (símbolo del alfabeto)",
        meaning: "Arista dirigida continua que consume un símbolo del alfabeto Σ para avanzar de un estado a otro.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="44" viewBox="0 0 110 44">
          <defs><marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#006633"/></marker></defs>
          <line x1="12" y1="30" x2="92" y2="30" stroke="#006633" stroke-width="2.8" marker-end="url(#a2)"/>
          <text x="52" y="16" text-anchor="middle" font-family="Consolas, monospace" font-weight="bold" font-size="14" fill="#006633">a</text>
        </svg>`
    },
    {
        name: "Transición épsilon (ε / ξ)",
        meaning: "Arista dirigida continua que permite cambiar de estado espontáneamente sin consumir símbolos de entrada.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="44" viewBox="0 0 110 44">
          <defs><marker id="a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#6b132b"/></marker></defs>
          <line x1="12" y1="30" x2="92" y2="30" stroke="#6b132b" stroke-width="2.5" marker-end="url(#a3)"/>
          <circle cx="52" cy="14" r="6" fill="none" stroke="#6b132b" stroke-width="2"/>
        </svg>`
    },
    {
        name: "Bifurcación y convergencia (Unión)",
        meaning: "Divide el flujo mediante transiciones ε hacia dos ramas paralelas sin cruces y las reúne en un estado común.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="44" viewBox="0 0 110 44">
          <defs><marker id="a4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#6b132b"/></marker></defs>
          <circle cx="18" cy="22" r="7" fill="#ffffff" stroke="#183630" stroke-width="2"/>
          <path d="M 25 18 Q 55 4 84 18" fill="none" stroke="#6b132b" stroke-width="2" marker-end="url(#a4)"/>
          <path d="M 25 26 Q 55 40 84 26" fill="none" stroke="#6b132b" stroke-width="2" marker-end="url(#a4)"/>
          <circle cx="92" cy="22" r="7" fill="#ffffff" stroke="#183630" stroke-width="2"/>
        </svg>`
    },
    {
        name: "Arcos envolventes (Cerradura de Kleene)",
        meaning: "Arco superior de retroceso ε (repetición 1 o más veces) y arco inferior de salto ε (0 repeticiones).",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="44" viewBox="0 0 110 44">
          <defs><marker id="a5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="#6b132b"/></marker></defs>
          <circle cx="20" cy="22" r="7" fill="#ffffff" stroke="#183630" stroke-width="2"/>
          <circle cx="90" cy="22" r="7" fill="#ffffff" stroke="#183630" stroke-width="2"/>
          <path d="M 82 16 Q 55 2 28 16" fill="none" stroke="#6b132b" stroke-width="2" marker-end="url(#a5)"/>
          <path d="M 28 28 Q 55 42 82 28" fill="none" stroke="#6b132b" stroke-width="2" marker-end="url(#a5)"/>
        </svg>`
    }
];

function renderSymbolsTable() {
    const tbody = document.getElementById("symbols-tbody");
    tbody.innerHTML = "";
    SYMBOL_CATALOG.forEach((item) => {
        const tr = document.createElement("tr");

        const tdImg = document.createElement("td");
        const img = document.createElement("img");
        img.src = svgToDataUri(item.svg);
        img.alt = item.name;
        img.className = "symbol-img";
        tdImg.appendChild(img);

        const tdName = document.createElement("td");
        tdName.innerHTML = `<strong>${item.name}</strong>`;

        const tdMeaning = document.createElement("td");
        tdMeaning.textContent = item.meaning;

        tr.appendChild(tdImg);
        tr.appendChild(tdName);
        tr.appendChild(tdMeaning);
        tbody.appendChild(tr);
    });
}

/* ========================================================================
   MÓDULO 2: VALIDACIÓN LÉXICA, SINTÁCTICA Y SEMÁNTICA DE LA E.R.
   ======================================================================== */
function isOperandChar(ch) {
    return /^[a-z0-9εξ]$/.test(ch);
}

function validateAndTokenizeRegex(rawInput) {
    if (!rawInput || rawInput.trim().length === 0) {
        return {
            ok: false,
            type: "Error Sintáctico (Entrada incompleta)",
            pos: 1,
            message: "La expresión regular está vacía. Escribe al menos un símbolo válido (por ejemplo: a, ab, a|b o (a|b)*).",
            source: rawInput || ""
        };
    }

    const tokens = [];
    for (let i = 0; i < rawInput.length; i++) {
        const ch = rawInput[i];
        const col = i + 1;

        if (ch === " ") {
            continue;
        }

        if (isOperandChar(ch)) {
            const normalized = (ch === "ε" || ch === "ξ") ? "ε" : ch;
            tokens.push({ type: "OPERAND", value: normalized, pos: col, raw: ch });
        } else if (ch === "|" || ch === "+") {
            tokens.push({ type: "UNION", value: "|", pos: col, raw: ch });
        } else if (ch === "*") {
            tokens.push({ type: "STAR", value: "*", pos: col, raw: ch });
        } else if (ch === ".") {
            tokens.push({ type: "CONCAT", value: ".", pos: col, raw: ch });
        } else if (ch === "(") {
            tokens.push({ type: "LPAREN", value: "(", pos: col, raw: ch });
        } else if (ch === ")") {
            tokens.push({ type: "RPAREN", value: ")", pos: col, raw: ch });
        } else {
            let hint = "Solo se permiten minúsculas (a-z), dígitos (0-9), ε/ξ y operadores |, +, *, ., (, ).";
            if (/^[A-Z]$/.test(ch)) {
                hint = `Las letras mayúsculas ('${ch}') están reservadas para los nombres de estados en el grafo; usa minúsculas ('${ch.toLowerCase()}').`;
            }
            return {
                ok: false,
                type: "Error Léxico (Símbolo no permitido)",
                pos: col,
                message: `Carácter inválido '${ch}' en la posición ${col}. ${hint}`,
                source: rawInput
            };
        }
    }

    if (tokens.length === 0) {
        return {
            ok: false,
            type: "Error Sintáctico (Entrada incompleta)",
            pos: 1,
            message: "La expresión contiene únicamente espacios en blanco.",
            source: rawInput
        };
    }

    const parenStack = [];
    for (let i = 0; i < tokens.length; i++) {
        const curr = tokens[i];
        const prev = i > 0 ? tokens[i - 1] : null;
        const next = i + 1 < tokens.length ? tokens[i + 1] : null;

        if (curr.type === "LPAREN") {
            parenStack.push(curr);
            if (next && next.type === "RPAREN") {
                return {
                    ok: false,
                    type: "Error Semántico (Subexpresión vacía)",
                    pos: curr.pos,
                    message: `Paréntesis vacíos '()' detectados en la posición ${curr.pos}. Toda agrupación debe contener una subexpresión válida.`,
                    source: rawInput
                };
            }
        } else if (curr.type === "RPAREN") {
            if (parenStack.length === 0) {
                return {
                    ok: false,
                    type: "Error Sintáctico (Paréntesis desbalanceado)",
                    pos: curr.pos,
                    message: `Paréntesis de cierre ')' sin apertura correspondiente en la posición ${curr.pos}.`,
                    source: rawInput
                };
            }
            parenStack.pop();
        } else if (curr.type === "UNION" || curr.type === "CONCAT") {
            if (!prev || prev.type === "LPAREN" || prev.type === "UNION" || prev.type === "CONCAT") {
                return {
                    ok: false,
                    type: "Error Sintáctico (Falta operando izquierdo)",
                    pos: curr.pos,
                    message: `El operador binario '${curr.raw}' en la posición ${curr.pos} carece de una expresión válida a su izquierda.`,
                    source: rawInput
                };
            }
            if (!next || next.type === "RPAREN" || next.type === "UNION" || next.type === "CONCAT") {
                return {
                    ok: false,
                    type: "Error Sintáctico (Datos incompletos a la derecha)",
                    pos: curr.pos,
                    message: `El operador binario '${curr.raw}' en la posición ${curr.pos} está incompleto; falta un operando a su derecha.`,
                    source: rawInput
                };
            }
        } else if (curr.type === "STAR") {
            if (!prev || prev.type === "LPAREN" || prev.type === "UNION" || prev.type === "CONCAT") {
                return {
                    ok: false,
                    type: "Error Sintáctico (Operador unario sin operando)",
                    pos: curr.pos,
                    message: `La cerradura de Kleene '*' en la posición ${curr.pos} no tiene un símbolo o grupo previo al cual aplicarse.`,
                    source: rawInput
                };
            }
            if (prev.type === "STAR") {
                return {
                    ok: false,
                    type: "Error Semántico (Cerradura redundante)",
                    pos: curr.pos,
                    message: `Cerradura consecutiva '**' en la posición ${curr.pos}. La cerradura de Kleene ya es idempotente (a** = a*).`,
                    source: rawInput
                };
            }
        }
    }

    if (parenStack.length > 0) {
        const unclosed = parenStack[parenStack.length - 1];
        return {
            ok: false,
            type: "Error Sintáctico (Paréntesis sin cerrar)",
            pos: unclosed.pos,
            message: `El paréntesis de apertura '(' en la posición ${unclosed.pos} nunca se cerró.`,
            source: rawInput
        };
    }

    const explicitTokens = [];
    for (let i = 0; i < tokens.length; i++) {
        const t1 = tokens[i];
        explicitTokens.push(t1);
        if (i + 1 < tokens.length) {
            const t2 = tokens[i + 1];
            const t1EndsExpr = t1.type === "OPERAND" || t1.type === "RPAREN" || t1.type === "STAR";
            const t2StartsExpr = t2.type === "OPERAND" || t2.type === "LPAREN";
            if (t1EndsExpr && t2StartsExpr) {
                explicitTokens.push({ type: "CONCAT", value: ".", pos: t2.pos, raw: "." });
            }
        }
    }

    const precedence = { UNION: 1, CONCAT: 2, STAR: 3 };
    const outputQueue = [];
    const opStack = [];

    for (const tok of explicitTokens) {
        if (tok.type === "OPERAND") {
            outputQueue.push(tok);
        } else if (tok.type === "STAR") {
            outputQueue.push(tok);
        } else if (tok.type === "UNION" || tok.type === "CONCAT") {
            while (
                opStack.length > 0 &&
                opStack[opStack.length - 1].type !== "LPAREN" &&
                precedence[opStack[opStack.length - 1].type] >= precedence[tok.type]
            ) {
                outputQueue.push(opStack.pop());
            }
            opStack.push(tok);
        } else if (tok.type === "LPAREN") {
            opStack.push(tok);
        } else if (tok.type === "RPAREN") {
            while (opStack.length > 0 && opStack[opStack.length - 1].type !== "LPAREN") {
                outputQueue.push(opStack.pop());
            }
            opStack.pop();
        }
    }

    while (opStack.length > 0) {
        outputQueue.push(opStack.pop());
    }

    return { ok: true, postfix: outputQueue };
}

/* ========================================================================
   MÓDULO 3: CONSTRUCCIÓN PLANAR DE THOMPSON Y ETIQUETAS DE NODOS (SIN Q, O, F)
   ======================================================================== */
const H_GAP = 86;
const V_GAP = 76;
const KLEENE_PAD_X = 68;
const KLEENE_PAD_TOP = 42;
const KLEENE_PAD_BOT = 42;
const UNION_PAD_X = 68;

const ALLOWED_NODE_LETTERS = "ABCDEGHIJKLMNPRSTUVWXYZ".split("");

function getStateLetter(index) {
    if (index < ALLOWED_NODE_LETTERS.length) {
        return ALLOWED_NODE_LETTERS[index];
    }
    const cycle = Math.floor(index / ALLOWED_NODE_LETTERS.length);
    const rem = index % ALLOWED_NODE_LETTERS.length;
    return `${ALLOWED_NODE_LETTERS[rem]}${cycle}`;
}

function cloneSnapshot(subNfa, description) {
    const sortedNodes = [...subNfa.nodes].sort((a, b) => (a.x - b.x) || (a.y - b.y));
    const labelMap = new Map();
    sortedNodes.forEach((n, idx) => {
        labelMap.set(n.id, getStateLetter(idx));
    });

    return {
        description,
        startId: subNfa.startId,
        endId: subNfa.endId,
        width: subNfa.width,
        height: subNfa.height,
        nodes: sortedNodes.map((n) => ({
            id: n.id,
            label: labelMap.get(n.id),
            x: n.x,
            y: n.y
        })),
        edges: subNfa.edges.map((e) => ({
            from: e.from,
            to: e.to,
            symbol: e.symbol,
            kind: e.kind || "straight",
            arcOffset: e.arcOffset || 0
        }))
    };
}

function buildThompsonSteps(postfixTokens) {
    let nextNodeId = 1;
    const newNode = (x, y) => ({ id: nextNodeId++, x, y });

    const stack = [];
    const steps = [];

    for (const tok of postfixTokens) {
        if (tok.type === "OPERAND") {
            const s = newNode(0, 0);
            const e = newNode(H_GAP, 0);
            const sub = {
                expr: tok.value,
                startId: s.id,
                endId: e.id,
                entryY: 0,
                width: H_GAP,
                height: 0,
                nodes: [s, e],
                edges: [{ from: s.id, to: e.id, symbol: tok.value, kind: "straight" }]
            };
            stack.push(sub);
            steps.push(
                cloneSnapshot(
                    sub,
                    `Paso ${steps.length + 1}: Construcción base para el símbolo '${tok.value}' mediante dos estados conectados por una transición directa.`
                )
            );
        } else if (tok.type === "CONCAT") {
            const right = stack.pop();
            const left = stack.pop();

            const shiftX = left.width;
            const shiftY = left.entryY - right.entryY;

            const mergedNodes = [...left.nodes];
            for (const rn of right.nodes) {
                if (rn.id === right.startId) continue;
                mergedNodes.push({
                    id: rn.id,
                    x: rn.x + shiftX,
                    y: rn.y + shiftY
                });
            }

            const mergedEdges = [
                ...left.edges,
                ...right.edges.map((re) => ({
                    ...re,
                    from: re.from === right.startId ? left.endId : re.from,
                    to: re.to === right.startId ? left.endId : re.to
                }))
            ];

            const minY = Math.min(...mergedNodes.map((n) => n.y));
            mergedNodes.forEach((n) => {
                n.y -= minY;
            });
            const maxY = Math.max(...mergedNodes.map((n) => n.y));

            const sub = {
                expr: `${left.expr}${right.expr}`,
                startId: left.startId,
                endId: right.endId,
                entryY: left.entryY - minY,
                width: left.width + right.width,
                height: maxY,
                nodes: mergedNodes,
                edges: mergedEdges
            };
            stack.push(sub);
            steps.push(
                cloneSnapshot(
                    sub,
                    `Paso ${steps.length + 1}: Concatenación (${left.expr} · ${right.expr}). Se fusiona el estado de aceptación de '${left.expr}' con el estado inicial de '${right.expr}'.`
                )
            );
        } else if (tok.type === "UNION") {
            const bottom = stack.pop();
            const top = stack.pop();

            const innerWidth = Math.max(top.width, bottom.width);
            const totalWidth = innerWidth + UNION_PAD_X * 2;
            const totalHeight = top.height + V_GAP + bottom.height;
            const midY = totalHeight / 2;

            const startNode = newNode(0, midY);
            const endNode = newNode(totalWidth, midY);

            const topOffsetX = UNION_PAD_X + (innerWidth - top.width) / 2;
            const topOffsetY = 0;

            const botOffsetX = UNION_PAD_X + (innerWidth - bottom.width) / 2;
            const botOffsetY = top.height + V_GAP;

            const nodes = [
                startNode,
                ...top.nodes.map((n) => ({ id: n.id, x: n.x + topOffsetX, y: n.y + topOffsetY })),
                ...bottom.nodes.map((n) => ({ id: n.id, x: n.x + botOffsetX, y: n.y + botOffsetY })),
                endNode
            ];

            const edges = [
                { from: startNode.id, to: top.startId, symbol: "ε", kind: "straight" },
                { from: startNode.id, to: bottom.startId, symbol: "ε", kind: "straight" },
                ...top.edges,
                ...bottom.edges,
                { from: top.endId, to: endNode.id, symbol: "ε", kind: "straight" },
                { from: bottom.endId, to: endNode.id, symbol: "ε", kind: "straight" }
            ];

            const sub = {
                expr: `(${top.expr}|${bottom.expr})`,
                startId: startNode.id,
                endId: endNode.id,
                entryY: midY,
                width: totalWidth,
                height: totalHeight,
                nodes,
                edges
            };
            stack.push(sub);
            steps.push(
                cloneSnapshot(
                    sub,
                    `Paso ${steps.length + 1}: Unión (${top.expr} | ${bottom.expr}). Se bifurca en dos ramas paralelas sin cruces mediante transiciones ε.`
                )
            );
        } else if (tok.type === "STAR") {
            const inner = stack.pop();

            const totalWidth = inner.width + KLEENE_PAD_X * 2;
            const innerShiftY = KLEENE_PAD_TOP;
            const entryY = inner.entryY + innerShiftY;
            const totalHeight = inner.height + KLEENE_PAD_TOP + KLEENE_PAD_BOT;

            const startNode = newNode(0, entryY);
            const endNode = newNode(totalWidth, entryY);

            const nodes = [
                startNode,
                ...inner.nodes.map((n) => ({
                    id: n.id,
                    x: n.x + KLEENE_PAD_X,
                    y: n.y + innerShiftY
                })),
                endNode
            ];

            const topArcHeight = Math.max(36, inner.entryY + 28);
            const botArcHeight = Math.max(40, (inner.height - inner.entryY) + 32);

            const edges = [
                { from: startNode.id, to: inner.startId, symbol: "ε", kind: "straight" },
                ...inner.edges,
                { from: inner.endId, to: endNode.id, symbol: "ε", kind: "straight" },
                {
                    from: inner.endId,
                    to: inner.startId,
                    symbol: "ε",
                    kind: "arc-top",
                    arcOffset: topArcHeight
                },
                {
                    from: startNode.id,
                    to: endNode.id,
                    symbol: "ε",
                    kind: "arc-bottom",
                    arcOffset: botArcHeight
                }
            ];

            const sub = {
                expr: `(${inner.expr})*`,
                startId: startNode.id,
                endId: endNode.id,
                entryY,
                width: totalWidth,
                height: totalHeight,
                nodes,
                edges
            };
            stack.push(sub);
            steps.push(
                cloneSnapshot(
                    sub,
                    `Paso ${steps.length + 1}: Cerradura de Kleene (${inner.expr})*. Se añaden el arco superior ε de repetición y el arco inferior ε de omisión (0 veces).`
                )
            );
        }
    }

    return steps;
}

/* ========================================================================
   MÓDULO 4: RENDERIZADO SVG DEL GRAFO PLANAR CON ETIQUETAS DESPEJADAS
   ======================================================================== */
function placeNonOverlappingLabel(candidateX, candidateY, placedBoxes, nodeCenters, minNodeDist = 26) {
    const boxW = 22;
    const boxH = 16;
    let lx = candidateX;
    let ly = candidateY;

    const collides = (x, y) => {
        for (const nc of nodeCenters) {
            if (Math.hypot(x - nc.cx, y - nc.cy) < minNodeDist) {
                return true;
            }
        }
        for (const b of placedBoxes) {
            if (Math.abs(x - b.x) < boxW + 3 && Math.abs(y - b.y) < boxH + 2) {
                return true;
            }
        }
        return false;
    };

    if (collides(lx, ly)) {
        const offsets = [
            [0, -16],
            [0, 16],
            [-18, -12],
            [18, -12],
            [-18, 12],
            [18, 12],
            [0, -24],
            [0, 24]
        ];
        for (const [dx, dy] of offsets) {
            if (!collides(candidateX + dx, candidateY + dy)) {
                lx = candidateX + dx;
                ly = candidateY + dy;
                break;
            }
        }
    }

    placedBoxes.push({ x: lx, y: ly });
    return { lx, ly };
}

function renderAutomatonSvg(snapshot, activeNodeIds = new Set()) {
    const marginLeft = 70;
    const marginRight = 48;
    const marginTop = 58;
    const marginBottom = 60;
    const nodeRadius = 18;

    const svgWidth = Math.max(360, snapshot.width + marginLeft + marginRight);
    const svgHeight = Math.max(165, snapshot.height + marginTop + marginBottom);

    const nodeMap = new Map();
    const nodeCenters = [];
    snapshot.nodes.forEach((n) => {
        const cx = n.x + marginLeft;
        const cy = n.y + marginTop;
        nodeMap.set(n.id, { ...n, cx, cy });
        nodeCenters.push({ cx, cy });
    });

    const placedLabelBoxes = [];
    let edgesSvg = "";
    let labelsSvg = "";

    snapshot.edges.forEach((edge) => {
        const u = nodeMap.get(edge.from);
        const v = nodeMap.get(edge.to);
        if (!u || !v) return;

        const isEpsilon = edge.symbol === "ε";
        const strokeColor = isEpsilon ? "#6b132b" : "#006633";
        const markerId = isEpsilon ? "arrow-eps" : "arrow-sym";

        if (edge.kind === "straight") {
            const dx = v.cx - u.cx;
            const dy = v.cy - u.cy;
            const dist = Math.hypot(dx, dy) || 1;
            const ux = dx / dist;
            const uy = dy / dist;

            const startX = u.cx + ux * nodeRadius;
            const startY = u.cy + uy * nodeRadius;
            const endX = v.cx - ux * (nodeRadius + 3);
            const endY = v.cy - uy * (nodeRadius + 3);

            const midX = (startX + endX) / 2;
            const midY = (startY + endY) / 2;

            let perpX = -uy;
            let perpY = ux;
            if (perpY > 0) {
                perpX = -perpX;
                perpY = -perpY;
            }
            if (Math.abs(perpY) < 0.25) {
                perpX = 0;
                perpY = -1;
            }

            const rawLx = midX + perpX * 15;
            const rawLy = midY + perpY * 15;
            const { lx, ly } = placeNonOverlappingLabel(rawLx, rawLy, placedLabelBoxes, nodeCenters);

            edgesSvg += `
            <line x1="${startX.toFixed(1)}" y1="${startY.toFixed(1)}" x2="${endX.toFixed(1)}" y2="${endY.toFixed(1)}"
                  stroke="${strokeColor}" stroke-width="2.2" marker-end="url(#${markerId})" />
          `;
            labelsSvg += `
            <rect x="${(lx - 10).toFixed(1)}" y="${(ly - 8).toFixed(1)}" width="20" height="15" rx="3" fill="#ffffff" />
            <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle"
                  font-family="Consolas, monospace" font-weight="bold" font-size="13" fill="${strokeColor}">${edge.symbol}</text>
          `;
        } else if (edge.kind === "arc-top") {
            const startX = u.cx - 4;
            const startY = u.cy - nodeRadius + 2;
            const endX = v.cx + 4;
            const endY = v.cy - nodeRadius - 2;
            const ctrlX = (startX + endX) / 2;
            const ctrlY = Math.min(startY, endY) - edge.arcOffset * 1.35;
            const apexY = 0.25 * startY + 0.5 * ctrlY + 0.25 * endY;
            const { lx, ly } = placeNonOverlappingLabel(ctrlX, apexY - 11, placedLabelBoxes, nodeCenters);

            edgesSvg += `
            <path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}"
                  fill="none" stroke="${strokeColor}" stroke-width="2.1" marker-end="url(#${markerId})" />
          `;
            labelsSvg += `
            <rect x="${(lx - 10).toFixed(1)}" y="${(ly - 8).toFixed(1)}" width="20" height="15" rx="3" fill="#ffffff" />
            <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle"
                  font-family="Consolas, monospace" font-weight="bold" font-size="13" fill="${strokeColor}">${edge.symbol}</text>
          `;
        } else if (edge.kind === "arc-bottom") {
            const startX = u.cx + 4;
            const startY = u.cy + nodeRadius - 2;
            const endX = v.cx - 4;
            const endY = v.cy + nodeRadius + 2;
            const ctrlX = (startX + endX) / 2;
            const ctrlY = Math.max(startY, endY) + edge.arcOffset * 1.35;
            const apexY = 0.25 * startY + 0.5 * ctrlY + 0.25 * endY;
            const { lx, ly } = placeNonOverlappingLabel(ctrlX, apexY + 12, placedLabelBoxes, nodeCenters);

            edgesSvg += `
            <path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}"
                  fill="none" stroke="${strokeColor}" stroke-width="2.1" marker-end="url(#${markerId})" />
          `;
            labelsSvg += `
            <rect x="${(lx - 10).toFixed(1)}" y="${(ly - 8).toFixed(1)}" width="20" height="15" rx="3" fill="#ffffff" />
            <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle"
                  font-family="Consolas, monospace" font-weight="bold" font-size="13" fill="${strokeColor}">${edge.symbol}</text>
          `;
        }
    });

    const startNode = nodeMap.get(snapshot.startId);
    let startArrowSvg = "";
    if (startNode) {
        startArrowSvg = `
          <line x1="${(startNode.cx - 56).toFixed(1)}" y1="${startNode.cy.toFixed(1)}"
                x2="${(startNode.cx - nodeRadius - 3).toFixed(1)}" y2="${startNode.cy.toFixed(1)}"
                stroke="#183630" stroke-width="2.8" marker-end="url(#arrow-init)" />
          <text x="${(startNode.cx - 38).toFixed(1)}" y="${(startNode.cy - 10).toFixed(1)}" text-anchor="middle"
                font-family="Consolas, monospace" font-weight="bold" font-size="11" fill="#183630">Inicio</text>
        `;
    }

    let nodesSvg = "";
    nodeMap.forEach((n) => {
        const isFinal = n.id === snapshot.endId;
        const isActive = activeNodeIds.has(n.id);
        const fillCol = isActive ? "#fff3cd" : "#ffffff";
        const strokeCol = isActive ? "#d4a017" : (isFinal ? "#006633" : "#183630");
        const strokeW = isActive ? "3.4" : "2.4";

        nodesSvg += `
          <circle cx="${n.cx.toFixed(1)}" cy="${n.cy.toFixed(1)}" r="${nodeRadius}"
                  fill="${fillCol}" stroke="${strokeCol}" stroke-width="${strokeW}" />
        `;

        if (isFinal) {
            nodesSvg += `
            <circle cx="${n.cx.toFixed(1)}" cy="${n.cy.toFixed(1)}" r="${nodeRadius - 4.5}"
                    fill="none" stroke="${strokeCol}" stroke-width="1.8" />
          `;
        }

        nodesSvg += `
          <text x="${n.cx.toFixed(1)}" y="${(n.cy + 4).toFixed(1)}" text-anchor="middle"
                font-family="Consolas, monospace" font-weight="bold" font-size="12" fill="#142420">${n.label}</text>
        `;
    });

    return `
        <svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafo planar del AFN-épsilon">
          <defs>
            <marker id="arrow-init" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#183630" />
            </marker>
            <marker id="arrow-sym" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#006633" />
            </marker>
            <marker id="arrow-eps" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6b132b" />
            </marker>
          </defs>
          ${startArrowSvg}
          ${edgesSvg}
          ${nodesSvg}
          ${labelsSvg}
        </svg>
      `;
}

/* ========================================================================
   MÓDULO 5: SIMULADOR DE EJECUCIÓN PASO A PASO DEL AFN-ε
   ======================================================================== */
function epsilonClosure(stateIds, edges) {
    const closure = new Set(stateIds);
    const stack = [...stateIds];
    while (stack.length > 0) {
        const curr = stack.pop();
        for (const e of edges) {
            if (e.from === curr && e.symbol === "ε" && !closure.has(e.to)) {
                closure.add(e.to);
                stack.push(e.to);
            }
        }
    }
    return closure;
}

function moveOnSymbol(stateIds, symbol, edges) {
    const next = new Set();
    for (const id of stateIds) {
        for (const e of edges) {
            if (e.from === id && e.symbol === symbol) {
                next.add(e.to);
            }
        }
    }
    return next;
}

function buildSimulationSteps(snapshot, testStr) {
    const labelOf = (id) => {
        const found = snapshot.nodes.find((n) => n.id === id);
        return found ? found.label : "?";
    };
    const orderIndex = new Map();
    snapshot.nodes.forEach((n, idx) => orderIndex.set(n.label, idx));

    const formatSet = (setObj) => {
        if (setObj.size === 0) return "∅";
        const labels = [...setObj]
            .map(labelOf)
            .sort((a, b) => (orderIndex.get(a) ?? 0) - (orderIndex.get(b) ?? 0));
        return `{ ${labels.join(", ")} }`;
    };

    const simSteps = [];
    let currentStates = epsilonClosure([snapshot.startId], snapshot.edges);

    simSteps.push({
        activeStates: new Set(currentStates),
        summary: `Paso inicial: ε-closure({ ${labelOf(snapshot.startId)} }) = ${formatSet(currentStates)}`,
        done: testStr.length === 0,
        accepted: testStr.length === 0 ? currentStates.has(snapshot.endId) : null
    });

    for (let i = 0; i < testStr.length; i++) {
        const ch = testStr[i];
        const moved = moveOnSymbol(currentStates, ch, snapshot.edges);
        const closed = epsilonClosure(moved, snapshot.edges);
        currentStates = closed;

        const isLast = i === testStr.length - 1;
        simSteps.push({
            activeStates: new Set(currentStates),
            summary: `Símbolo #${i + 1} ('${ch}'): δ → ${formatSet(moved)} ; tras ε-closure = ${formatSet(currentStates)}`,
            done: isLast,
            accepted: isLast ? currentStates.has(snapshot.endId) : null
        });
    }

    return simSteps;
}

/* ========================================================================
   MÓDULO 6: CONTROLADOR DE INTERFAZ, NAVEGACIÓN EXCLUSIVA Y EVENTOS
   ======================================================================== */
let constructionSteps = [];
let currentConstructionIdx = 0;
let finalAutomaton = null;

let simulationSteps = [];
let currentSimIdx = 0;

const regexInputEl = document.getElementById("regex-input");
const validationBoxEl = document.getElementById("validation-feedback");
const stepperPanelEl = document.getElementById("construction-stepper");
const stepperStatusEl = document.getElementById("stepper-status");
const stepperDescEl = document.getElementById("stepper-desc");
const btnNextStepEl = document.getElementById("btn-next-construction-step");
const btnFinishStepEl = document.getElementById("btn-finish-construction");
const graphStageEl = document.getElementById("graph-stage");
let graphZoom = 1;
const graphZoomLabelEl = document.getElementById("graph-zoom-level");
const btnZoomInEl = document.getElementById("btn-zoom-in");
const btnZoomOutEl = document.getElementById("btn-zoom-out");
const btnZoomResetEl = document.getElementById("btn-zoom-reset");

function applyGraphZoom() {
    const svg = graphStageEl.querySelector("svg");
    if (svg) {
        const baseWidth = Number(svg.getAttribute("width")) || 360;
        const baseHeight = Number(svg.getAttribute("height")) || 165;
        svg.style.width = `${baseWidth * graphZoom}px`;
        svg.style.height = `${baseHeight * graphZoom}px`;
    }
    graphZoomLabelEl.textContent = `${Math.round(graphZoom * 100)}%`;
    btnZoomInEl.disabled = graphZoom >= 2;
    btnZoomOutEl.disabled = graphZoom <= 0.4;
}

function changeGraphZoom(amount) {
    graphZoom = Math.min(2, Math.max(0.4, Math.round((graphZoom + amount) * 10) / 10));
    applyGraphZoom();
}

btnZoomInEl.addEventListener("click", () => changeGraphZoom(0.1));
btnZoomOutEl.addEventListener("click", () => changeGraphZoom(-0.1));
btnZoomResetEl.addEventListener("click", () => { graphZoom = 1; applyGraphZoom(); });

const formalSummaryEl = document.getElementById("generated-formal-summary");
const formalPillsEl = document.getElementById("formal-pills-container");

const simulatorPanelEl = document.getElementById("simulator-panel");
const testStringInputEl = document.getElementById("test-string-input");
const btnSimStartEl = document.getElementById("btn-sim-start");
const btnSimNextEl = document.getElementById("btn-sim-next");
const simFeedbackEl = document.getElementById("sim-feedback");
const simTraceBoxEl = document.getElementById("sim-trace-box");

const topicNavBtns = document.querySelectorAll(".topic-nav-btn");
const sectionCards = document.querySelectorAll(".section-card");

function selectTopicSection(targetId) {
    topicNavBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.target === targetId);
    });
    sectionCards.forEach((sec) => {
        sec.classList.toggle("is-visible", sec.id === targetId);
    });
}

topicNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        selectTopicSection(btn.dataset.target);
    });
});

function showErrorFeedback(containerEl, type, pos, message, sourceText) {
    containerEl.className = "feedback-box error";
    let pointerHtml = "";
    if (sourceText && pos >= 1) {
        const safeSource = sourceText.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const spaces = " ".repeat(Math.max(0, pos - 1));
        pointerHtml = `<div class="error-pointer">${safeSource}\n${spaces}^ (Posición ${pos})</div>`;
    }
    containerEl.innerHTML = `<strong>${type}:</strong> ${message}${pointerHtml}`;
}

function showSuccessFeedback(containerEl, message) {
    containerEl.className = "feedback-box success";
    containerEl.innerHTML = message;
}

function renderFormalSummary(snapshot) {
    const Q = `{ ${snapshot.nodes.map((n) => n.label).join(", ")} }`;
    const alphabetSet = new Set(
        snapshot.edges.map((e) => e.symbol).filter((s) => s !== "ε")
    );
    const Sigma = alphabetSet.size > 0 ? `{ ${[...alphabetSet].sort().join(", ")} }` : "∅ (solo ε)";
    const q0Node = snapshot.nodes.find((n) => n.id === snapshot.startId);
    const qfNode = snapshot.nodes.find((n) => n.id === snapshot.endId);

    formalPillsEl.innerHTML = `
        <div class="formal-pill"><strong>Q</strong> = ${Q} (|Q| = ${snapshot.nodes.length})</div>
        <div class="formal-pill"><strong>Σ</strong> = ${Sigma}</div>
        <div class="formal-pill"><strong>q₀</strong> = ${q0Node ? q0Node.label : "A"}</div>
        <div class="formal-pill"><strong>F</strong> = { ${qfNode ? qfNode.label : "B"} }</div>
        <div class="formal-pill"><strong>|δ|</strong> = ${snapshot.edges.length} transiciones</div>
      `;
    formalSummaryEl.classList.add("visible");
}

function renderConstructionStep(index, isStepByStepMode) {
    const snap = constructionSteps[index];
    if (!snap) return;

    graphStageEl.innerHTML = renderAutomatonSvg(snap);
    applyGraphZoom();

    if (isStepByStepMode) {
        stepperPanelEl.classList.add("visible");
        stepperStatusEl.textContent = `Resolución paso a paso · Paso ${index + 1} de ${constructionSteps.length}`;
        stepperDescEl.textContent = snap.description;

        const isLast = index >= constructionSteps.length - 1;
        btnNextStepEl.disabled = isLast;
        btnFinishStepEl.disabled = isLast;
    } else {
        stepperPanelEl.classList.remove("visible");
    }

    if (index === constructionSteps.length - 1) {
        finalAutomaton = snap;
        renderFormalSummary(snap);
        simulatorPanelEl.classList.add("visible");
    } else {
        finalAutomaton = null;
        formalSummaryEl.classList.remove("visible");
        simulatorPanelEl.classList.remove("visible");
    }
}

function handleProcessRegex(stepByStepMode) {
    selectTopicSection("seccion-generador");
    simFeedbackEl.className = "feedback-box";
    simFeedbackEl.innerHTML = "";
    simTraceBoxEl.style.display = "none";
    btnSimNextEl.disabled = true;

    const raw = regexInputEl.value;
    const result = validateAndTokenizeRegex(raw);

    if (!result.ok) {
        stepperPanelEl.classList.remove("visible");
        formalSummaryEl.classList.remove("visible");
        simulatorPanelEl.classList.remove("visible");
        graphStageEl.innerHTML = `<div class="placeholder-msg">Corrige el error señalado arriba para generar el grafo planar del AFN-ε.</div>`;
        showErrorFeedback(validationBoxEl, result.type, result.pos, result.message, result.source);
        return;
    }

    showSuccessFeedback(
        validationBoxEl,
        `<strong>Expresión regular válida:</strong> Análisis léxico, sintáctico y semántico superado correctamente.`
    );

    constructionSteps = buildThompsonSteps(result.postfix);
    currentConstructionIdx = stepByStepMode ? 0 : constructionSteps.length - 1;
    renderConstructionStep(currentConstructionIdx, stepByStepMode);
}

document.getElementById("btn-generate-step").addEventListener("click", () => {
    handleProcessRegex(true);
});

document.getElementById("btn-generate-all").addEventListener("click", () => {
    handleProcessRegex(false);
});

btnNextStepEl.addEventListener("click", () => {
    if (currentConstructionIdx < constructionSteps.length - 1) {
        currentConstructionIdx++;
        renderConstructionStep(currentConstructionIdx, true);
    }
});

btnFinishStepEl.addEventListener("click", () => {
    currentConstructionIdx = constructionSteps.length - 1;
    renderConstructionStep(currentConstructionIdx, true);
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
        regexInputEl.value = chip.dataset.er;
        handleProcessRegex(false);
    });
});

function renderSimulationStep() {
    const step = simulationSteps[currentSimIdx];
    if (!step || !finalAutomaton) return;

    graphStageEl.innerHTML = renderAutomatonSvg(finalAutomaton, step.activeStates);
    applyGraphZoom();
    simTraceBoxEl.style.display = "block";

    let html = `<div><strong>Ejecución (${currentSimIdx + 1} / ${simulationSteps.length}):</strong> ${step.summary}</div>`;
    if (step.done) {
        btnSimNextEl.disabled = true;
        if (step.accepted) {
            html += `<div class="sim-verdict accepted">CADENA ACEPTADA — Se alcanzó un estado final de F.</div>`;
        } else {
            html += `<div class="sim-verdict rejected">CADENA RECHAZADA — Ningún estado activo pertenece a F al finalizar.</div>`;
        }
    } else {
        btnSimNextEl.disabled = false;
    }
    simTraceBoxEl.innerHTML = html;
}

btnSimStartEl.addEventListener("click", () => {
    if (!finalAutomaton) return;
    const rawTest = testStringInputEl.value;

    for (let i = 0; i < rawTest.length; i++) {
        const ch = rawTest[i];
        if (!/^[a-z0-9]$/.test(ch)) {
            simTraceBoxEl.style.display = "none";
            btnSimNextEl.disabled = true;
            showErrorFeedback(
                simFeedbackEl,
                "Error Léxico en cadena de prueba",
                i + 1,
                `El carácter '${ch}' en la posición ${i + 1} no es un símbolo de entrada válido (solo se admiten minúsculas a-z y dígitos 0-9).`,
                rawTest
            );
            return;
        }
    }

    simFeedbackEl.className = "feedback-box";
    simFeedbackEl.innerHTML = "";
    simulationSteps = buildSimulationSteps(finalAutomaton, rawTest);
    currentSimIdx = 0;
    renderSimulationStep();
});

btnSimNextEl.addEventListener("click", () => {
    if (currentSimIdx < simulationSteps.length - 1) {
        currentSimIdx++;
        renderSimulationStep();
    }
});

document.getElementById("btn-home").addEventListener("click", () => {
    selectTopicSection("seccion-simbolos");
    regexInputEl.value = "";
    testStringInputEl.value = "";
    constructionSteps = [];
    currentConstructionIdx = 0;
    finalAutomaton = null;
    simulationSteps = [];
    currentSimIdx = 0;

    validationBoxEl.className = "feedback-box";
    validationBoxEl.innerHTML = "";
    simFeedbackEl.className = "feedback-box";
    simFeedbackEl.innerHTML = "";
    simTraceBoxEl.style.display = "none";

    stepperPanelEl.classList.remove("visible");
    formalSummaryEl.classList.remove("visible");
    simulatorPanelEl.classList.remove("visible");

    graphZoom = 1;
    graphStageEl.innerHTML = `
        <div class="placeholder-msg">
          Ingresa una expresión regular arriba y presiona <strong>"Construir paso a paso"</strong> o <strong>"Generar AFN completo"</strong> para dibujar el grafo planar del AFN-ε.
        </div>
      `;

    applyGraphZoom();
    window.scrollTo({ top: 0, behavior: "instant" });
});


document.querySelectorAll(".footer-links a[href^=\"#seccion-\"]").forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;
        event.preventDefault();
        if (target.classList.contains("section-card")) {
            selectTopicSection(targetId);
        }
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

document.getElementById("btn-footer-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

renderSymbolsTable();
