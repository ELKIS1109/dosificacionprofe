// Lee un programa de MEDUCA en PDF: áreas, objetivos y la tabla de contenidos (5 columnas). Todo ocurre en el navegador.
const VINETA = "•⚫●▪■◦○∙·✓✔➢➤❖§\\uF000-\\uF0FF", LETRA_VINETA = new RegExp(`^[\\s${VINETA}]+|^\\s*[-–—*]\\s*|^[üØ]\\s+(?=\\S)|^[üØ](?=[${VINETA}])`);
const SOLO_VINETA = new RegExp(`^[\\s${VINETA}*–—-]+$|^[oüØ]$`);
const LETRAS_CALIBRI = new Map([4,17,18,24,28,38,39,44,47,58,60,62,68,69,75,87,89,90,94,100,104,115,116,121,122,49,77,258,271,272,282,286,296,336,346,349,361,364,367,373,374,381,393,395,396,400,410,437,448,449,454,455,460,260,288,351,383,439,377,856,853,855,854,59,895,876,3,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,882].map((n, i) => [n, "ABCDEFGHIJKLMNOPQRSTUVWXYÍÓabcdefghijklmnopqrstuvwxyzáéíóúñ.,:;()/ 0123456789-"[i]]));
const quitarVineta = s => { let a; do { a = s; s = s.replace(LETRA_VINETA, ""); } while (s !== a); return s.replace(/^o\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/, "").replace(/^\d{1,2}(\.\d{1,2})*\.\s+(?=\d{1,2}\.\s)/, "").trim(); };
const simple = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toUpperCase();
const NUMERO = /^(\d{1,2}(?:\s?\.\s?\d{1,2})*)(?!\s?\.\s?\d)\s*(?:[.)]\s*-?|-)\s*(?=[^\s\d])|^(\d{1,2}(?:\.\d{1,2})+)\s*(?=[^\s\d.])/;
const FIN_TABLA = /^((FUENTES?|REFERENCIAS?)\s+)?BIBLIOGRA(?:FIAS?|PHIE)( DE REFERENCIA| CONSULTADA| RECOMENDADA)?\s*[:.]?$/;
const AREA = /^\.?\s*AREAS?\s*(?:N\s*[°º.O]*\s*)?(\d{1,2}|[IVX]{1,4}(?![A-Z]))?(?:\s*[.:\-]+\s*:?\s*|(?<=\d)\s+(?=[A-Z]{4}))(\d{1,2}(?=\s+[A-Z]))?/;
const COLUMNAS = ["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"];
// Los programas de Francés usan otros títulos: SCÉNARIO (área), SAVOIRS, SAVOIR-FAIRE, SAVOIR ÊTRE, INDICATEURS, ACTIVITÉS.
const ESCENARIO = /^SCENARIO\s*(?:N\s*[°º.O]*\s*|#\s*)?(\d{1,2})\s*[.:\-]*\s*(?=\S)/;
const TITULOS = [/^(CONCEPTUAL|CONCEPTUELS?\b|SAVOIRS\b)/, /^(PROCEDIMENTA|SAVOIRS?[\s-]+FAIRE)/, /^(ACTITUDINAL|SAVOIRS?[\s-]+ETRE)/, /^(INDICADOR|LOGROS)/, /^(ACTIVIDAD|ACTIVITE|ESTRATEGIA|SUGERENCIA|EVALUACION)/];
const ORDINALES = { PRIMER: 1, SEGUNDO: 2, TERCER: 3, CUARTO: 4, QUINTO: 5, SEXTO: 6, SEPTIMO: 7, OCTAVO: 8, NOVENO: 9, DECIMO: 10, UNDECIMO: 11, DUODECIMO: 12 };

// Trozos de texto de una página, con la posición medida desde arriba.
async function trozos(pagina) {
  const alto = pagina.getViewport({ scale: 1 }).height, { items } = await pagina.getTextContent();
  // Algunos PDF guardan la Calibri con los números de letra en vez de las letras ("\\x12KEd…"): se reconocen por su espacio, \\x03.
  const danadas = new Set(items.filter(i => /[\x03\x04\x12\x1c]/.test(i.str)).map(i => i.fontName));
  if (danadas.size) items.forEach(i => { if (danadas.has(i.fontName)) i.str = [...i.str].map(c => LETRAS_CALIBRI.get(c.charCodeAt(0)) ?? c).join(""); });
  const l = items.filter(i => i.str.trim()).map(i => ({ s: i.str.replace(/[\u00a0\t]/g, " ").replace(/[\x00-\x1f]/g, "").replace(/[-\u00ad\u2010\u2011\u2212]+/g, m => /[^\u00ad]/.test(m) ? "-" : ""), x: i.transform[4], y: alto - i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || i.height || 10 }));
  // Word a veces parte una palabra en varios trozos: se vuelven a pegar.
  l.sort((a, b) => a.y - b.y || a.x - b.x);
  const out = [], vistos = [];
  l.forEach(t => {
    // La "negrita" hecha escribiendo dos veces el mismo texto, casi encima.
    if (vistos.some(o => o.s === t.s && Math.abs(o.x - t.x) < 1.5 && Math.abs(o.y - t.y) < 1.5)) return;
    if (t.s.trim()) vistos.push({ ...t });
    // O trocitos que repiten la última letra del anterior ("ÁR", "RE", "EA").
    const p = out.findLast(o => Math.abs(o.y - t.y) < 1.5 && t.x >= o.x - .5 && t.x < o.x + o.w - 1.2);
    if (p) for (let k = Math.min(p.s.length, t.s.length); k; k--) if (p.s.endsWith(t.s.slice(0, k))) { p.s += t.s.slice(k); p.w = Math.max(p.w, t.x + t.w - p.x); return; }
    const a = out.findLast(o => Math.abs(o.y - t.y) < 1.5 && t.x >= o.x && Math.abs(o.x + o.w - t.x) < 1.2);
    if (a && !SOLO_VINETA.test(a.s.trim())) { a.s += t.s; a.w = t.x + t.w - a.x; } else out.push({ ...t });
  });
  return out;
}
// Rayas horizontales de la tabla (altura medida desde arriba): dicen dónde empieza cada fila.
async function rayas(pagina) {
  const alto = pagina.getViewport({ scale: 1 }).height, O = pdfjsLib.OPS, { fnArray, argsArray } = await pagina.getOperatorList();
  const por = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  let m = [1, 0, 0, 1, 0, 0];
  const pila = [], tramos = [];
  const agregar = (x1, y1, x2, y2) => {
    const [ax, ay, bx, by] = [m[0] * x1 + m[2] * y1 + m[4], m[1] * x1 + m[3] * y1 + m[5], m[0] * x2 + m[2] * y2 + m[4], m[1] * x2 + m[3] * y2 + m[5]];
    if (Math.abs(ay - by) < 2.5 && Math.abs(ax - bx) > 15) tramos.push({ y: alto - (ay + by) / 2, a: Math.min(ax, bx), b: Math.max(ax, bx) });
  };
  fnArray.forEach((f, i) => {
    const a = argsArray[i];
    if (f === O.save) pila.push(m);
    else if (f === O.restore) m = pila.pop() || m;
    else if (f === O.transform) m = por(m, a);
    else if (f === O.constructPath) {
      const [ops, c] = a;
      let j = 0, x = 0, y = 0;
      ops.forEach(o => {
        if (o === O.rectangle) { agregar(c[j], c[j + 1], c[j] + c[j + 2], c[j + 1] + c[j + 3]); j += 4; }
        else if (o === O.moveTo) { x = c[j++]; y = c[j++]; }
        else if (o === O.lineTo) { agregar(x, y, c[j], c[j + 1]); x = c[j++]; y = c[j++]; }
        else j += o === O.curveTo ? 6 : o === O.curveTo2 || o === O.curveTo3 ? 4 : 0;
      });
    }
  });
  // Solo cuentan las que cruzan casi toda la tabla.
  const ancho = Math.max(0, ...tramos.map(t => t.b)) - Math.min(...tramos.map(t => t.a)), filas = [];
  tramos.sort((a, b) => a.y - b.y).forEach(t => { const f = filas[filas.length - 1]; if (f && t.y - f.y < 2) f.l.push(t); else filas.push({ y: t.y, l: [t] }); });
  return filas.filter(f => {
    let fin = -1e9, suma = 0;
    f.l.sort((a, b) => a.a - b.a).forEach(t => { suma += Math.max(0, t.b - Math.max(t.a, fin)); fin = Math.max(fin, t.b); });
    return suma > ancho * .8;
  }).map(f => f.y);
}
// Une en renglones los trozos que están a la misma altura.
function renglones(l, conceptuales) {
  const filas = [];
  // Una viñeta suelta va a la altura del texto que tiene a su derecha.
  l = l.map(t => {
    if (!SOLO_VINETA.test(t.s.trim())) return t;
    const v = l.filter(o => o !== t && o.x > t.x && o.x - t.x < 60 && Math.abs(o.y - t.y) < 9 && !SOLO_VINETA.test(o.s.trim())).sort((a, b) => Math.abs(a.y - t.y) - Math.abs(b.y - t.y) || a.x - b.x)[0];
    return v ? { ...t, y: v.y } : t;
  });
  [...l].sort((a, b) => a.y - b.y || a.x - b.x).forEach(t => {
    const f = filas[filas.length - 1];
    if (f && Math.abs(f.y - t.y) < Math.max(3, t.h * .35)) f.l.push(t); else filas.push({ y: t.y, h: t.h, l: [t] });
  });
  return filas.map(f => {
    f.l.sort((a, b) => a.x - b.x);
    let s = "", fin = null;
    // Una "o" suelta y separada del texto es la viñeta redonda de Word.
    if (conceptuales && f.l[1] && f.l[0].s.trim() === "o" && f.l[1].x - f.l[0].x - f.l[0].w > f.h * .55) f.l[0] = { ...f.l[0], s: "• " };
    f.l.forEach(t => { s += (fin !== null && (t.x - fin > t.h * .16 || s.trim() === "o" && /^[A-ZÁÉÍÓÚÑ]/.test(t.s)) && !/\s$/.test(s) && !/^\s/.test(t.s) ? " " : "") + t.s; fin = t.x + t.w; });
    // "…Linux / o Windows": la "o" pegada a la palabra es la conjunción, no una viñeta.
    const nexo = !conceptuales && (/^o\s\S/.test(f.l[0].s) || !!f.l[1] && f.l[0].s.trim() === "o" && f.l[1].x - f.l[0].x - f.l[0].w < f.h * .5);
    return { y: f.y, h: f.h, x: f.l[0].x, fin, nexo, s: s.replace(/\s+/g, " ").trim() };
  });
}
// Busca los títulos de las columnas de la tabla. Devuelve sus centros y dónde empieza el contenido.
function encabezados(l) {
  // A veces la primera columna dice "CONTENIDOS" en lugar de "CONCEPTUALES".
  const con = l.filter(t => TITULOS[0].test(simple(t.s)) || /^CONTENIDOS$/.test(simple(t.s).trim()) && !l.some(o => Math.abs(o.y - t.y) < 25 && TITULOS[0].test(simple(o.s)))
    && l.some(o => Math.abs(o.y - t.y) < 9 && TITULOS[1].test(simple(o.s)) && o.x > t.x + t.w));
  const lista = [];
  for (const c of con) {
    const fila = l.filter(t => Math.abs(t.y - c.y) < 9), t1 = fila.find(t => TITULOS[1].test(simple(t.s))), t2 = fila.find(t => TITULOS[2].test(simple(t.s)));
    if (!t1 || !t2 || !(c.x < t1.x && t1.x < t2.x)) continue;
    const cerca = l.filter(t => Math.abs(t.y - c.y) < 45 && t.x > t2.x + 20);
    const t3 = cerca.find(t => /^(INDICADOR|INDICATEUR)/.test(simple(t.s))), t4_ = cerca.filter(t => TITULOS[4].test(simple(t.s)) && (!t3 || t.x > t3.x + 30)).sort((a, b) => a.y - b.y)[0];
    if (!t3) continue;
    // Falta el título de la última columna: se supone tan ancha como la de indicadores.
    const m2 = t2.x + t2.w / 2, m3 = t3.x + t3.w / 2, t4 = t4_ || { x: m3 + (m3 - m2) * .95, y: t3.y, w: 0 };
    const marcas = cerca.filter(t => /^(DE|LOGROS?|INDICADOR\S*|ACTIVIDAD\S*|SUGERIDAS?|EVALUACION|ESTRATEGIAS?|Y|INDICATEURS?( DE( REUSSITE)?)?|REUSSITE( \/)?|ACTIVITES?( SUGGE+REES)?|SUGGE+REES|D.EVALUATION|DE LOGROS?|SUGERIDAS DE|INDICADORES DE( LOGROS?)?)$/.test(simple(t.s)) && t.s === t.s.toUpperCase());
    // La "S" de PROCEDIMENTALES puede quedar sola en el renglón de abajo.
    const cola = l.filter(t => /^(L?E?S)$/.test(t.s.trim()) && t.y > t1.y + 2 && t.y < t1.y + 22 && t.x > c.x + c.w && t.x < t4.x);
    const base = Math.max(c.y, t1.y, t2.y, t3.y, t4.y, ...cola.map(t => t.y), ...marcas.map(t => t.y));
    lista.push({ tope: Math.min(c.y, t3.y, t4.y) - 16, base: base + 3, centros: [c, t1, t2, t3, t4].map(t => t.x + t.w / 2) });
  }
  return lista.sort((a, b) => a.tope - b.tope);
}
// Límite entre columnas: la franja vertical con menos texto entre dos títulos.
function limites(centros, cuerpos) {
  // La viñeta y su texto cuentan como una sola pieza.
  cuerpos = cuerpos.map(t => {
    const v = SOLO_VINETA.test(t.s.trim()) && cuerpos.filter(o => o.x > t.x && o.x - t.x < 40 && Math.abs(o.y - t.y) < 6).sort((a, b) => a.x - b.x)[0];
    return v ? { ...t, w: v.x - t.x } : t;
  });
  return centros.slice(1).map((der, i) => {
    const izq = centros[i], n = Math.ceil(der - izq), uso = new Array(n).fill(0);
    cuerpos.forEach(t => { for (let x = Math.max(0, Math.floor(t.x - izq)); x < Math.min(n, t.x + t.w - izq); x++) uso[x]++; });
    const min = Math.min(...uso);
    let mejor = [0, -1], ini = -1;
    for (let x = 0; x <= n; x++) {
      if (x < n && uso[x] === min) { if (ini < 0) ini = x; }
      else if (ini >= 0) { if (x - ini > mejor[1] - mejor[0]) mejor = [ini, x]; ini = -1; }
    }
    // Más cerca del texto de la derecha: las columnas se alinean a la izquierda.
    return izq + mejor[1] - Math.min(3, (mejor[1] - mejor[0]) / 2);
  });
}
// Renglones de una celda -> lista de ideas (una por viñeta, número o párrafo).
function ideas(rs) {
  const out = [], borde = Math.max(0, ...rs.map(r => r.fin));
  let ant = null;
  rs.forEach(r => {
    // Un año solo en su renglón ("Golpe de Estado de / 1968.") completa la frase.
    if (/^(1[4-9]|20)\d\d\.?$/.test(r.s.trim()) && out.length && /\s(de|del|en|desde|hasta|y|a)$/i.test(out[out.length - 1])) { out[out.length - 1] += " " + r.s.trim(); ant = r; return; }
    if (/^[\d.\s]+$/.test(r.s)) { out.abierta = true; ant = r; return; }   // número solo: el texto viene en el renglón siguiente
    const nexo = r.nexo && ant && !/[.:;]$/.test(ant.s), vineta = LETRA_VINETA.test(r.s) || /^o\s+[A-ZÁÉÍÓÚÑ¿¡]/.test(r.s) && !nexo, num = NUMERO.test(r.s);
    const s = nexo ? r.s : quitarVineta(r.s).replace(NUMERO, "").trim(), s2 = nexo ? s : quitarVineta(s).replace(/^[.\d\s-]+(?=[A-ZÁÉÍÓÚÑ])/, "");
    const hueco = ant && r.pag === ant.pag && r.y - ant.y > ant.h * 1.95;
    // Si la primera palabra cabía en el renglón anterior, no es el mismo párrafo.
    const cabia = ant && /^[A-ZÁÉÍÓÚÑ¿¡]/.test(s2) && !/(^|\s)(de|del|la|el|los|las|y|o|en|a|con|por|para|su|sus|un|una|al|e)$|,$/i.test(ant.s) && ant.fin + (s2.split(" ")[0].length + 2) * r.h * .6 < borde;
    const cerrada = out.length && /[.;:]$/.test(out[out.length - 1]) && /^[A-ZÁÉÍÓÚÑ¿¡]/.test(s2);
    if (vineta || num || !out.length || (hueco && /^[A-ZÁÉÍÓÚÑ¿¡]/.test(s2)) || cerrada || cabia || out.abierta) { if (s2) { out.push(s2); out.abierta = false; } else out.abierta = true; }
    else if (s2) out[out.length - 1] = unir(out[out.length - 1], s2);
    ant = r;
  });
  const fin = out.findIndex(x => /^(FUENTES?\s+)?BIBLIOGRAF/.test(simple(x)));   // lo que sigue ya no es de la tabla
  if (fin >= 0) out.length = fin;
  return out.map(x => x.replace(/\s+([,.;:])/g, "$1").trim()).filter(x => /[a-záéíóúñ]{2}/i.test(x));
}
let guionPropio = false;   // en Francés el guion a final de renglón es de la palabra (mini-virelangue)
const unir = (a, b) => guionPropio && /[^\s]-$/.test(a) || /(^|\s)(multi|pre|post|auto|co|semi|anti|óculo|e)-$/i.test(a) || /(ic[oa]s?|polo|ión|ion)-$/i.test(a) ? a + b : /[a-záéíóúñ]-$/i.test(a) && /^[a-záéíóúñ]/.test(b) ? a.slice(0, -1) + b : a + " " + b;
const conPunto = l => l.map(x => x.replace(/[;,]$/, "") + (/[.:?!…]$/.test(x) ? "" : ".")).map(x => x[0].toUpperCase() + x.slice(1)).join("\n");
const tituloNormal = s => s && s === s.toUpperCase() ? (s[0] + s.slice(1).toLowerCase()).replace(/(?<![a-záéíóúñ])(panamá|américa|dios|centroamérica|estado|internet)(?![a-záéíóúñ])/g, x => x[0].toUpperCase() + x.slice(1)) : s;

// Palabras importantes, sin terminaciones, para relacionar cada tema con los objetivos de su área.
const VACIAS = new Set("para como sobre entre desde hasta mediante través cada esta este estos estas otros otras diferentes diversos diversas importancia concepto conceptos definición forma manera vida diaria".split(" ").map(simple));
const raices = s => new Set(simple(s).split(/[^A-Z]+/).filter(p => p.length > 3 && !VACIAS.has(p)).map(p => p.slice(0, 6)));
function objetivosDelTema(objetivos, tema) {
  if (objetivos.length < 2) return objetivos.map((_, i) => i);
  const t = raices(tema.tema), c = raices([tema.conceptual, tema.procedimental, tema.indicadores].join(" "));
  const puntos = objetivos.map(o => [...raices(o)].reduce((n, r) => n + (t.has(r) ? 3 : 0) + (c.has(r) ? 1 : 0), 0));
  const max = Math.max(...puntos);
  // Sin relación clara se dejan todos: nunca queda un tema sin objetivo.
  return max < 2 ? objetivos.map((_, i) => i) : puntos.flatMap((p, i) => p >= max * .7 ? [i] : []);
}

// Divide el contenido de un área en temas, según los números de la columna conceptual.
function temasDelArea(filas, objetivos, nombreArea, inicios) {
  const con = filas.filter(r => r.c === 0), orden = r => r.pag * 1e4 + r.y;
  const nums = con.filter(r => NUMERO.test(quitarVineta(r.s))).map(r => ({ r, n: quitarVineta(r.s).match(NUMERO)[0].replace(/[^\d.]/g, "").replace(/\.$/, "") }));
  const nivel = n => n.split(".").length, niveles = [...new Set(nums.map(x => nivel(x.n)))].sort();
  const partir = k => {
    let c = nums.filter(x => nivel(x.n) === k).map(x => x.r);
    // Si dentro de una misma fila la numeración vuelve a empezar ("1. Multimedia" y debajo "1. Concepto, 2. Tipos…"),
    // con sangría, esos números son los subtemas: el tema es solo el primero de la fila.
    if (k === 1) {
      const num = r => +quitarVineta(r.s).match(NUMERO)[0].replace(/\D/g, ""), filaDe = r => inicios.filter(f => !f.pagina).findLastIndex(f => orden(f) < orden(r)), grupos = [];
      c.forEach(r => { const g = grupos[grupos.length - 1]; if (g && filaDe(g[0]) === filaDe(r) && r.x > g[0].x + 2) g.push(r); else grupos.push([r]); });
      c = grupos.flatMap(g => g.length > 1 && num(g[1]) === 1 ? [g[0]] : g);
    }
    // Una fila propia con un título sin número (y las otras cuatro columnas llenas) también es un tema.
    if (c.length > 1 && k === 1) c = [...c, ...inicios.flatMap((f, i) => {
      const a = orden(f), b = inicios[i + 1] ? orden(inicios[i + 1]) : Infinity, fila = filas.filter(r => orden(r) > a && orden(r) < b), r0 = fila.filter(r => r.c === 0);
      const solo = r0.length === 1 && a > orden(c[0]) && !NUMERO.test(quitarVineta(r0[0].s)) && /^[A-ZÁÉÍÓÚÑ]/.test(r0[0].s) && r0[0].s.split(" ").length < 6;
      return solo && [1, 2, 3, 4].every(n => fila.some(r => r.c === n)) ? [Object.assign(r0[0], { rotulo: true })] : [];
    })].sort((x, y) => orden(x) - orden(y));
    // Sin numeración: si las rayas separan filas con las cinco columnas llenas, cada fila es un tema.
    if (!nums.length) {
      // Una fila también puede empezar justo al comienzo de una página: se reconoce por el título en mayúsculas.
      const topes = [...new Set(filas.map(r => r.pag))].flatMap(p => {
        const l = filas.filter(r => r.pag === p), y = Math.min(...l.map(r => r.y)), t = l.filter(r => r.c === 0).sort((x, z) => x.y - z.y)[0], u = t && quitarVineta(t.s);
        return t && t.y < y + 20 && u === u.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{4}/.test(u) ? [{ pag: p, y: y - 5 }] : [];
      });
      const bordes = [-1, ...[...inicios.filter(f => !f.pagina), ...topes].map(orden).sort((x, z) => x - z), Infinity], primeros = [];
      bordes.slice(0, -1).forEach((a, i) => {
        const fila = filas.filter(r => orden(r) > a && orden(r) < bordes[i + 1]);
        if ([0, 1, 2, 3, 4].every(n => fila.some(r => r.c === n))) primeros.push(Object.assign(fila.filter(r => r.c === 0).sort((x, y) => orden(x) - orden(y))[0], { rotulo: true }));
      });
      if (primeros.length > 1) c = primeros;
      else primeros.forEach(r => delete r.rotulo);
    }
    return dividir(c.length ? c : con.length ? [con[0]] : filas.slice(0, 1), filas, objetivos, nombreArea, inicios);
  };
  // Se prueba el nivel de numeración menos profundo que tenga más de un tema. Si así quedan cuadros vacíos o frases
  // partidas, es que 1.1, 1.2… son partes de un mismo tema: se usa el nivel anterior.
  let k = niveles.findIndex(v => nums.filter(x => nivel(x.n) === v).length > 1);
  if (k < 0) k = 0;
  let temas = partir(niveles[k]);
  while (k > 0 && temas.some(t => t.roto)) temas = partir(niveles[--k]);
  temas = temas.map(({ roto, ...t }) => t).filter(t => t.tema && (t.procedimental || t.indicadores || t.conceptual.length > t.tema.length + 2));
  // Un objetivo que no quedó en ningún tema va al que más se le parece: así no se pierde ninguno del programa.
  if (temas.length) objetivos.forEach((o, i) => {
    if (temas.some(t => t.obj.includes(i))) return;
    const ro = raices(o), puntos = temas.map(t => { const c = raices(Object.values(t).filter(x => typeof x === "string").join(" ")); return [...ro].filter(x => c.has(x)).length; });
    const t = temas[puntos.indexOf(Math.max(...puntos))];
    t.obj = [...t.obj, i].sort((a, b) => a - b);
  });
  return temas;
}
function dividir(cortes, filas, objetivos, nombreArea, inicios) {
  const orden = r => r.pag * 1e4 + r.y, col = COLUMNAS.map((_, c) => filas.filter(r => r.c === c));
  // Dónde empieza cada tema en cada columna. Si abre una fila de la tabla, en la raya. Si comparte fila con otro tema,
  // a la altura de su número, pero sin partir una idea: la que venía empezada se queda con el tema anterior.
  const abre = (l, j) => LETRA_VINETA.test(l[j].s) || /:$/.test(l[j].s) && l[j + 1] && LETRA_VINETA.test(l[j + 1].s);
  const comienzos = cortes.map((ini, i) => {
    if (!i) return COLUMNAS.map(() => -1);
    const fila = inicios.findLast(f => orden(f) < orden(ini));
    // Si las otras columnas repiten el número a la misma altura ("2-" en todas), manda ese número y no la raya.
    const alineado = col.slice(1).filter(l => l.some(r => r.pag === ini.pag && Math.abs(r.y - ini.y) < ini.h && NUMERO.test(quitarVineta(r.s)))).length > 1;
    if (!alineado && fila && orden(fila) > orden(cortes[i - 1]) && col[0].find(r => orden(r) > orden(fila)) === ini) return COLUMNAS.map(() => orden(fila));
    const y = orden(ini) - ini.h * .9;
    return col.map((l, c) => {
      const j = l.findIndex(r => orden(r) >= y);
      if (!c || j < 1 || l.filter(r => LETRA_VINETA.test(r.s)).length < 2 || abre(l, j) || !/^[a-záéíóúñ(]/.test(l[j].s)) return y;
      // La idea partida lleva el mismo número que este tema ("3.Valoración…"): es de este tema y se corta donde empieza.
      const num = r => (quitarVineta(r.s).match(NUMERO) || [""])[0].replace(/[^\d.]/g, "").replace(/\.$/, "");
      const previa = l.findLastIndex((r, n) => n < j && (LETRA_VINETA.test(r.s) || num(r)));
      if (previa > 0 && num(l[previa]) && num(l[previa]) === num(ini) && orden(l[previa]) > orden(cortes[i - 1])) return orden(l[previa]) - 1;
      const s = l.findIndex((r, n) => n > j && abre(l, n)), tope = cortes[i + 1] ? orden(cortes[i + 1]) : Infinity;
      return s > 0 && orden(l[s]) < tope ? orden(l[s]) - 1 : y;
    });
  });
  return cortes.map((ini, i) => {
    const dentro = (r, c) => orden(r) >= comienzos[i][c] && orden(r) < (comienzos[i + 1]?.[c] ?? Infinity);
    const partes = col.map((l, c) => ideas(l.filter(r => dentro(r, c))));
    const numerado = ini.rotulo || NUMERO.test(quitarVineta(ini.s));
    let tema = numerado ? (ideas(filas.filter(r => r.c === 0 && orden(r) >= orden(ini) && dentro(r, 0)))[0] || "") : nombreArea;
    tema = tituloNormal(tema.replace(/[.:;]+$/, ""));
    const lista = partes[0].filter((x, j) => !(numerado && j === partes[0].findIndex(y => tituloNormal(y.replace(/[.:;]+$/, "")) === tema)));
    const t = { tema, conceptual: conPunto(lista.length ? lista : [tema]) };
    COLUMNAS.slice(1).forEach((n, j) => t[n] = conPunto(partes[j + 1]));
    t.obj = objetivosDelTema(objetivos, t);
    t.roto = COLUMNAS.some((n, c) => c && !t[n]) || i > 0 && COLUMNAS.some((_, c) => c && /^[a-záéíóúñ]/.test(col[c].find(r => dentro(r, c))?.s || ""));
    return t;
  });
}

// Devuelve [{ grado, materia, areas: [{ area, objetivos, temas }] }]. Un PDF puede traer varios grados o materias.
async function leerPrograma(datos, avance = () => {}) {
  const pdf = await pdfjsLib.getDocument({ data: datos, isEvalSupported: false }).promise;
  const areas = [], titulos = [];
  let tabla = null, area = null, enObjetivos = false, vistoArea = false, letras = 0;
  for (let n = 1; n <= pdf.numPages; n++) {
    avance(n, pdf.numPages);
    const l = await trozos(await pdf.getPage(n)), rs = renglones(l);
    letras += l.length;
    if (!l.length) continue;
    const cabs = encabezados(l), abajo = Math.max(...l.map(t => t.y));
    const titulo = rs[0] && /^PROGRAMA/.test(simple(rs[0].s)) ? rs[0].y + 4 : -99;
    if (titulo > 0) titulos.push({ pag: n, s: rs[0].s, u: simple(rs[0].s), h: rs[0].h });
    // El pie de página repite el nombre del programa: no es contenido.
    const pie = rs.findLast(r => r.y > abajo - 30 && /^PROGRAMAS?\s+(DE|CURRICULAR)\s|^NOMBRE DE.*P.?GINA\s+NO?/.test(simple(r.s)) && r !== rs[0]);
    if (pie && !/CURRICULAR|^PROGRAMAS/.test(simple(pie.s).slice(0, 25))) titulos.push({ pag: n, s: pie.s, u: simple(pie.s), h: pie.h });
    const esEscenario = r => { const m = /^\s*sc[ée]nario\b/i.test(r.s) && simple(r.s).match(ESCENARIO), n = m && r.s.slice(m[0].length); return !!m && n === n.toUpperCase(); }, // "Área 1. HARDWARE DE…": vale aunque "Área" esté en minúsculas, si el nombre va en mayúsculas.
    esAreaMixta = r => { const m = /^\s*[ÁA]rea\s+\d/.test(r.s) && simple(r.s).match(AREA), n = m && r.s.replace(/^\s*[ÁA]rea\s+\d+\s*[.:)-]*\s*/, ""); return !!m && (/[A-ZÁÉÍÓÚÑ]{4}/.test(n) && n === n.toUpperCase() || rs.slice(rs.indexOf(r) + 1, rs.indexOf(r) + 3).some(o => /^OBJETIVOS?\s*(DE\s+APRENDIZAJES?)?\s*:/.test(simple(o.s)))); },
    esArea = r => (/^\s*\.?\s*[ÁA]REAS?\b/.test(r.s) && AREA.test(simple(r.s)) || esAreaMixta(r) || esEscenario(r)) && !/\.{4,}/.test(r.s);
    // La página se recorre por tramos: texto, tabla, otra área, otra tabla…
    const cortes = [...cabs.map(c => ({ y: c.tope, base: c.base, cab: c })), ...rs.filter(r => esArea(r) && !cabs.some(c => r.y > c.tope && r.y < c.base)).map(r => ({ y: r.y - r.h * .8 })),
      ...rs.filter(r => /^[A-Z]/.test(r.s) && FIN_TABLA.test(simple(r.s))).map(r => ({ y: r.y - r.h * .8, fin: true }))].sort((a, b) => a.y - b.y);
    const primero = Math.min(...rs.filter(r => esArea(r) || /^OBJE(C)?TI(VOS?|FS?)\b.*APP?REN/.test(simple(r.s)) || /^(CONTENIDOS|CONTENUS|BIBLIOGRAFIA)$/.test(simple(r.s))).map(r => r.y - r.h * .8), cortes[0]?.y ?? Infinity);
    const tramo = (a, b) => l.filter(t => t.y > a && t.y < b && !(pie && t.y > pie.y - 4) && !(t.y > abajo - 14 && /^\d{1,3}$/.test(t.s.trim())));
    let inicio = titulo;
    // La tabla anterior puede seguir aquí sin repetir los títulos: se reconoce porque el texto respeta las mismas columnas.
    if (tabla?.n === n - 1 && !area?.frances && primero > titulo + 20) {
      const cuerpo = tramo(titulo, primero), lim = cuerpo.length ? limites(tabla.cab.centros, cuerpo) : [];
      const cruza = cuerpo.filter(t => lim.some(x => t.x < x - 4 && t.x + t.w > x + 6)).length, usadas = new Set(cuerpo.map(t => lim.filter(x => t.x >= x).length));
      if (cuerpo.length > 5 && usadas.size >= 2 && cruza <= cuerpo.length * .04) { area.cuerpos.push({ n, cab: tabla.cab, cuerpo }); inicio = primero; tabla = { n, cab: tabla.cab }; }
    }
    [{ y: inicio }, ...cortes].forEach((c, i, lista) => {
      const hasta = lista[i + 1]?.y ?? Infinity;
      if (c.fin) tabla = null;     // después de la bibliografía ya no hay tabla
      if (c.cab) {
        if (area) { area.cuerpos.push({ n, cab: c.cab, cuerpo: tramo(c.base, hasta) }); tabla = { n, cab: c.cab }; }
        return;
      }
      rs.filter(r => r.y > c.y && r.y < hasta).forEach(r => {
        const u = simple(r.s), m = esArea(r) && u.match(esEscenario(r) ? ESCENARIO : AREA);
        if (m) {
          const nombre = esEscenario(r) ? r.s.slice(m[0].length).trim() : r.s.replace(/^\s*\.\s*/, "").replace(/^(\s*[ÁA]reas?\s*(?:N\s*[°º.o]*\s*)?(?:\d{1,2}|[IVX]{1,4}(?![A-Za-zÁÉÍÓÚáéíóú]))?(?:\s*[.:\-]+\s*:?\s*|(?<=\d)\s+(?=[A-ZÁÉÍÓÚÑ])))+(\d{1,2}\s+)?/i, "").trim(), num = m[1] || m[2] || "";
          if (area && area.num === num && simple(area.nombre) === simple(nombre) && area.objetivos.length && n - area.pag < 3) { enObjetivos = false; vistoArea = false; return; }   // el área repite su título en la página siguiente
          area = { num, nombre, frances: esEscenario(r), pag: n, objetivos: [], filas: [], cuerpos: [], inicios: [] };
          areas.push(area); enObjetivos = false; vistoArea = true;
        } else if (/^OBJETIVOS?\s*(:|$|DE\s+APRENDIZAJES?|ESPECIFICOS?|DEL?\s|GENERALES)|^OBJECTIFS?\s*(\(S\)\s*)?D.APPRENTISSAGE/.test(u) && area && vistoArea) {
          enObjetivos = true;
          const resto = r.s.replace(/^[^:]*:?\s*/, ""); if (/:/.test(r.s) && resto) area.objetivos.push({ ...r, s: resto, pag: n });
        } else if (vistoArea && area && !area.cuerpos.length && n - area.pag < 2 && !(/^(PROGRAMA|CONTENIDOS?$|CONTENUS$|INDICADORES|INDICATEURS|ACTIVIDADES|ACTIVITES|\d+$)/.test(u) && !(enObjetivos && /^[a-z]/.test(r.s)))) {
          if (!enObjetivos && area.nombre && LETRA_VINETA.test(r.s) && /[a-záéíóúñ]{3}/.test(r.s)) enObjetivos = true;   // falta el título "Objetivos": la lista con viñetas lo es
          if (enObjetivos) area.objetivos.push({ ...r, pag: n }); else area.nombre = (area.nombre + " " + r.s).trim();
        } else titulos.push({ pag: n, s: r.s, u, h: r.h });
      });
    });
  }
  for (const a of areas) for (const p of a.cuerpos) p.rayas = await rayas(await pdf.getPage(p.n)).catch(() => []);
  if (letras < pdf.numPages * 8) throw new Error("ESCANEADO");
  areas.forEach(a => {
    // Las páginas con los títulos en el mismo lugar comparten límites: así hay más texto para encontrarlos.
    a.cuerpos.forEach(p => {
      const iguales = areas.flatMap(b => b.cuerpos).filter(q => Math.abs(q.n - p.n) < 6 && q.cab.centros.every((c, i) => Math.abs(c - p.cab.centros[i]) < 4));
      const lim = limites(p.cab.centros, iguales.flatMap(q => q.cuerpo));
      for (let c = 0; c < 5; c++) renglones(p.cuerpo.filter(t => { const x = t.x + Math.min(t.w / 2, 4); return (c === 0 || x >= lim[c - 1]) && (c === 4 || x < lim[c]); }), c === 0)
        .forEach(r => a.filas.push({ ...r, c, pag: p.n }));
      // Inicios de fila: las rayas que tienen texto arriba en la misma página, y el comienzo de la página si no viene una frase a medias.
      const suyas = a.filas.filter(r => r.pag === p.n).sort((x, y) => x.y - y.y);
      if (!suyas.length) return;
      const primeras = [1, 2, 3, 4].map(c => suyas.find(r => r.c === c));
      a.inicios.push(...p.rayas.filter(y => y > suyas[0].y && y < suyas[suyas.length - 1].y).map(y => ({ pag: p.n, y })));
      if (p.rayas.length && primeras.every(r => r && /^[A-ZÁÉÍÓÚÑ¿¡]/.test(quitarVineta(r.s))) && primeras.filter(r => LETRA_VINETA.test(r.s)).length > 2) a.inicios.push({ pag: p.n, y: suyas[0].y - 20, pagina: true });
    });
    a.inicios.sort((x, y) => x.pag - y.pag || x.y - y.y);
  });
  // Un área cuyo número vuelve a empezar, o un cambio de título, abre otro programa.
  const utiles = areas.filter(a => a.filas.length), programas = [];
  const romano = s => ({ I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8 })[s] || +s || 0;
  let ultimo = 0;
  utiles.forEach(a => {
    const num = romano(a.num);
    const actual = programas[programas.length - 1], info = deTitulos(titulos, a.pag, programas.length);
    const repetida = actual && actual.nombres.includes(simple(a.nombre)), otra = actual && info.materia && actual.materia && info.materia !== actual.materia;
    if (!actual || num && num < ultimo || repetida || otra) { programas.push({ ...info, pag: a.pag, areas: [], nombres: [] }); ultimo = 0; }
    programas[programas.length - 1].nombres.push(simple(a.nombre));
    ultimo = num || ultimo;
    const objetivos = ideas(a.objetivos.filter(o => !/^L.(APPRENANT|ETUDIANT)\s*\(E\)\s*[.:]?$/.test(simple(quitarVineta(o.s))) && !/^OBJETIVOS?\s+DE\s+APREND/.test(simple(o.s)))).map(x => conPunto([x]));
    const nombre = tituloNormal(a.nombre.replace(/[.:\s]+$/, "").replace(/\s+/g, " "));
    const p = programas[programas.length - 1];
    p.areas.push({ area: a.frances ? `Scénario ${num}. ${nombre}` : a.num ? `Área ${num}. ${nombre}` : `Área ${p.areas.length + 1}. ${nombre}`, objetivos: objetivos.join("\n"), temas: a.frances ? temasFrances(a.filas, objetivos, a.cuerpos) : temasDelArea(a.filas, objetivos, nombre, a.inicios) });
  });
  return programas.map(({ nombres, ...p }) => p);
}
// Materia y grado: primero la portada, luego el título que se repite arriba de cada página, luego el texto anterior al área.
const MATERIAS = ["Español", "Matemática", "Ciencias Naturales", "Ciencias Sociales", "Religión, Moral y Valores", "Inglés", "Educación Física", "Expresiones Artísticas", "Educación Artística", "Tecnologías", "Familia y Desarrollo Comunitario", "Agropecuaria", "Informática", "Geografía", "Historia", "Cívica"];
const mayusculaInicial = s => s.toLowerCase().replace(/(^|\s)(?!(?:de|la|las|los|el|y|del|en|a)\s)(\S)/g, (_, a, b) => a + b.toUpperCase()).replace(/\b(Ii|Iii)\b/g, x => x.toUpperCase());
// Francés: cada "Thème" se divide en Lexicaux, Grammaticaux, Phonétiques y Socioculturels. Cada parte es un tema.
function temasFrances(filas, objetivos, cuerpos) {
  const THEME = /^THEME\s*#?\s*(\d{1,2})\s*[.:\-]?\s*/, PARTE = /^(LEXICAUX|GRAMMATICAUX|PHONETIQUES|SOCIOCULTURELS)\s*(\(.*\))?\s*:?$/, APARTE = /^DELF\b/;
  const PARTES = { LEXICAUX: "Lexicaux", GRAMMATICAUX: "Grammaticaux", PHONETIQUES: "Phonétiques", SOCIOCULTURELS: "Socioculturels" };
  // Altura continua: una página sigue a la otra sin salto.
  const pags = [...new Set(filas.map(r => r.pag))].sort((a, b) => a - b), ini = {}, orden = r => ini[r.pag] + r.y;
  let suma = 0;
  const fondo = Math.max(...filas.map(r => r.y)) + 12;
  pags.forEach(p => { const a = cuerpos.find(c => c.n === p).cab.base; ini[p] = suma - a; suma += fondo - a; });
  filas = filas.filter(r => !/^L.(APPRENANT|ETUDIANT)\s*(\/\s*E|\(E\))?\s*(PEUT)?\s*:?$/.test(simple(r.s)));
  const col = COLUMNAS.map((_, c) => filas.filter(r => r.c === c).sort((a, b) => orden(a) - orden(b)));
  const cortes = [], usados = new Set();
  let theme = null;
  col[0].forEach((r, i) => {
    const u = simple(r.s), m = u.match(THEME), p = u.match(PARTE);
    if (usados.has(r)) return;
    if (m) {
      // El nombre sigue en los renglones de abajo, hasta el primer guion o la primera parte.
      const l = [r]; for (let j = i + 1; j < col[0].length && l.length < 4 && !LETRA_VINETA.test(col[0][j].s) && !PARTE.test(simple(col[0][j].s)); j++) l.push(col[0][j]);
      l.forEach(x => usados.add(x));
      theme = { num: m[1], nombre: l.map(x => x.s).join(" ").slice(m[0].length).replace(/["«»“”]/g, "").replace(/\s+/g, " ").replace(/^[\s:.-]+|[\s:.]+$/g, "") };
      const a = cortes[cortes.length - 1];
      // "Lexicaux" puede venir justo encima del título del Thème.
      if (a && a.parte && !a.lineas) { a.theme = theme; a.lineas = 1; } else cortes.push({ y: orden(r), theme, parte: "" });
    } else if (p) {
      usados.add(r);
      const a = cortes[cortes.length - 1];
      if (a && !a.parte && !a.lineas) a.parte = PARTES[p[1]]; else cortes.push({ y: orden(r), theme, parte: PARTES[p[1]] });
    } else if (APARTE.test(u)) {
      const l = [r]; for (let j = i + 1; j < col[0].length && !LETRA_VINETA.test(col[0][j].s); j++) l.push(col[0][j]);
      l.forEach(x => usados.add(x));
      cortes.push({ y: orden(r), nombre: l.map(x => x.s).join(" ") });
    } else if (cortes.length) cortes[cortes.length - 1].lineas = 1;
  });
  if (!cortes.length) return temasDelArea(filas, objetivos, "", []);
  // En las otras columnas cada parte empieza tras un espacio en blanco, más o menos a la altura de su título: se elige
  // la combinación con los espacios más grandes y más cerca de los títulos.
  const comienzos = cortes.map(() => []);
  col.forEach((l, c) => {
    if (!c) { cortes.forEach((k, i) => comienzos[i][0] = i ? k.y - 2 : -1); return; }
    const abre = l.flatMap((r, j) => j && LETRA_VINETA.test(r.s) ? [{ y: orden(r), hueco: orden(r) - orden(l[j - 1]) - 20 }] : []);
    let estados = [{ j: -1, v: 0, ruta: [] }];
    cortes.slice(1).forEach(k => {
      const nuevos = new Map();
      estados.forEach(e => {
        for (let j = e.j + 1; j < abre.length; j++) {
          const v = e.v + 1.8 * Math.min(abre[j].hueco, 170) - Math.abs(abre[j].y - k.y);
          if (!nuevos.has(j) || nuevos.get(j).v < v) nuevos.set(j, { j, v, ruta: [...e.ruta, abre[j].y] });
        }
      });
      estados = nuevos.size ? [...nuevos.values()] : estados.map(e => ({ ...e, ruta: [...e.ruta, Infinity] }));
    });
    const ruta = estados.sort((a, b) => b.v - a.v)[0].ruta;
    cortes.forEach((_, i) => comienzos[i][c] = i ? ruta[i - 1] - 2 : -1);
  });
  guionPropio = true;
  const temas = cortes.map((k, i) => {
    const partes = col.map((l, c) => [...new Set(ideas(l.filter(r => !usados.has(r) && orden(r) >= comienzos[i][c] && orden(r) < (comienzos[i + 1]?.[c] ?? Infinity))))]);
    const nombre = k.theme ? `Thème ${k.theme.num} : ${k.theme.nombre}` : "", tema = k.nombre || [nombre, k.parte].filter(Boolean).join(" – ");
    const t = { tema, conceptual: conPunto(partes[0].length ? partes[0] : [tema]) };
    COLUMNAS.slice(1).forEach((n, j) => t[n] = conPunto(partes[j + 1]));
    t.obj = objetivosDelTema(objetivos, t);
    return t;
  });
  guionPropio = false;
  return temas;
}
function deTitulos(titulos, pag, indice) {
  const ORDINAL = /\b(PRIMER|SEGUNDO|TERCER|CUARTO|QUINTO|SEXTO|SEPTIMO|OCTAVO|NOVENO|DECIMO|UNDECIMO|DUODECIMO)O?\s+GRADO\b/, KINDER = /\b(PRE\s*-?\s*)?KINDER/;
  const portada = titulos.filter(t => t.pag <= 2 && !/PAG/.test(t.u)), antes = titulos.filter(t => t.pag <= pag).reverse();
  // "SÉPTIMO, OCTAVO Y NOVENO GRADO" nombra todo el PDF, no el grado de un programa.
  const grado = t => { if (t && Object.keys(ORDINALES).filter(o => new RegExp(`\\b${o}O?\\b`).test(t.u)).length > 1) return ""; const m = t && t.u.match(ORDINAL), k = t && t.u.match(KINDER); return m ? `${ORDINALES[m[1]]}°` : k ? (k[1] ? "Pre Kínder" : "Kínder") : ""; };
  // "7°, 8° Y 9°": cada bloque del PDF es un grado, en orden.
  const cuenta = new Map();
  titulos.filter(t => /^PROGRAMA\s+(CURRICULAR\s+)?DE\s+\S/.test(t.u) && !/^PROGRAMA\s+DE\s+ESTUDIOS?(\s+DE)?$/.test(t.u)).forEach(t => cuenta.set(t.u, { n: (cuenta.get(t.u)?.n || 0) + 1, s: t.s }));
  const frecuente = [...cuenta.values()].sort((a, b) => b.n - a.n)[0]?.s || "";
  const varios = simple(frecuente).match(/\b(1[0-2]|[1-9])(?=\s*[°ºO])/g) || [];
  const g = varios.length > 1 ? (varios[indice] ? varios[indice] + "°" : "") : grado(portada.find(grado)) || grado(antes.find(t => /^(\d+\.?\s*)?ASIGNATURA\s*:/.test(t.u) && grado(t))) || grado({ u: simple(frecuente) }) || grado(antes.find(grado));
  // Portada: "PROGRAMA CURRICULAR DE" y el nombre en los renglones siguientes.
  const i = portada.findIndex(t => /^PROGRAMA(\s+CURRICULAR)?\s+DE$/.test(t.u)), j = portada.findIndex((t, k) => k > i && /GRADO|ACTUALIZACION/.test(t.u));
  const dePortada = i >= 0 && j > i && j - i < 5 ? portada.slice(i + 1, j).map(t => t.s).join(" ") : "";
  // "DATOS GENERALES": asignatura, horas y bachillerato.
  const dato = re => antes.map(t => t.u.match(re) && t.s).find(Boolean) || "";
  const PALABRAS = { UNA: 1, DOS: 2, TRES: 3, CUATRO: 4, CINCO: 5, SEIS: 6, SIETE: 7, OCHO: 8 };
  const horas = dato(/HORAS?\b.*:.*\d/).replace(/^[^:]*/, "").match(/\b(1[0-5]|[1-9])\b/)?.[0] || String(PALABRAS[simple(dato(/HORAS?\b.*:.*\b(UNA|DOS|TRES|CUATRO|CINCO|SEIS|SIETE|OCHO)\b/)).replace(/^[^:]*:\s*/, "").split(/\s/)[0]] || "");
  const bachiller = /^1[0-2]°$/.test(g) ? mayusculaInicial((antes.find(t => t.pag > 3 && /^BACHILLERATO\s+[–-]?\s*EN\s+\S/.test(t.u) && t.s === t.s.toUpperCase())?.s || titulos.find(t => t.pag <= 2 && /^BACHILLERATO\s*(:\s*\S+|AGROPECUARIO|INDUSTRIAL|MARITIMO)/.test(t.u) && t.s === t.s.toUpperCase())?.s || "").replace(/^\s*bachillerato\s*(:\s*|[–-]?\s*en\s+)?/i, "")) : "";
  const asignatura = dato(/^(\d+\.?\s*)?ASIGNATURA\s*:\s*\S/).replace(/^[^:]*[:\s]+/, "").replace(/\s+\S+\s+grado.*$/i, "").replace(/[\s,]+\d+\s*[°º].*$/, "").trim();
  let materia = (frecuente || dePortada).replace(/^\s*programa\s+(curricular\s+)?de\s+/i, "").replace(/\s*\/.*\bgrado\b.*$/i, "").replace(/\s*[-–]\s*\S+\s+grado.*$/i, "").replace(/[\s,]+\d+\s*[°º].*$/, "").trim();
  if (/GRADO/.test(simple(materia))) {   // un solo PDF con todas las materias del grado
    const cual = t => MATERIAS.find(m => t.u.replace(/^(PROGRAMA DE|ASIGNATURA\s*:?|AREA DE)\s*/, "").replace(/[.:]$/, "") === simple(m));
    materia = cual(antes.find(cual) || { u: "" }) || "";
  } else materia = mayusculaInicial(materia);
  // "PROGRAMA DE ESTUDIO - MATERIA": lo que vale es la asignatura.
  if (/^ESTUDIO/.test(simple(materia))) materia = asignatura ? mayusculaInicial(asignatura) : materia.replace(/^estudios?\s*(de\s+|[-–:]\s*)?/i, "").replace(/\s*\/.*$/, "");
  else if (!materia && asignatura && varios.length < 2) materia = mayusculaInicial(asignatura);
  return { grado: g, materia, horas, bachiller };
}
