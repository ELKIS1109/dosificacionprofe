// Rellena los formatos oficiales en el navegador (JSZip + XML). No envía datos a ningún lado.
const NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const kids = (el, n) => [...el.childNodes].filter(c => c.localName === n);
const all = (el, n) => [...el.getElementsByTagNameNS(NS, n)];
const texto = el => all(el, "t").map(t => t.textContent).join("");
const limpio = s => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
const crear = (doc, n, attrs = {}) => {
  const e = doc.createElementNS(NS, "w:" + n);
  for (const [k, v] of Object.entries(attrs)) e.setAttributeNS(NS, "w:" + k, v);
  return e;
};
function nuevaFuente(doc) {   // misma letra que usa cada formato
  return crear(doc, "rFonts", { ascii: doc.fuente, hAnsi: doc.fuente, cs: doc.fuente });
}
function run(doc, valor) {
  const r = crear(doc, "r"), pr = crear(doc, "rPr");
  pr.append(crear(doc, "b", { val: "0" }), crear(doc, "sz", { val: "18" }), crear(doc, "szCs", { val: "18" }));
  const f = nuevaFuente(doc);
  pr.prepend(f); r.append(pr);
  limpio(valor).split("\n").forEach((linea, i) => {
    if (i) r.append(crear(doc, "br"));
    const t = crear(doc, "t"); t.textContent = linea;
    t.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve");
    r.append(t);
  });
  return r;
}
// Párrafo nuevo, sin viñeta, justo después de "ref".
function parrafoTras(ref, valor) {
  const doc = ref.ownerDocument, p = crear(doc, "p"), pr = crear(doc, "pPr");
  pr.append(crear(doc, "spacing", { after: "0", line: "240", lineRule: "auto" }), crear(doc, "ind", { left: "113" }));
  p.append(pr, run(doc, valor)); ref.after(p);
}
// Escribe debajo de la etiqueta (o del último párrafo con texto de la celda).
function bajo(tc, valor, etiqueta) {
  if (!limpio(valor)) return;
  const ps = kids(tc, "p");
  const ref = etiqueta ? ps.find(p => texto(p).includes(etiqueta)) : [...ps].reverse().find(p => texto(p).trim());
  // Quita los renglones en blanco de la plantilla que quedan debajo de una etiqueta ya llena.
  if (ref && etiqueta) for (let p = ref.nextElementSibling; p && p.localName === "p" && !texto(p).trim();) { const sig = p.nextElementSibling; p.remove(); p = sig; }
  if (ref) parrafoTras(ref, valor); else ps[0].append(run(tc.ownerDocument, valor));
}
// Repite las tres etiquetas del formato (inicio, desarrollo y cierre) dentro de cada día de clase.
function actividadesPorDia(tc, dias) {
  const doc = tc.ownerDocument, ps = kids(tc, "p"), etiquetas = MOMENTOS.map(([k]) => [k, ps.find(p => texto(p).includes(k))]);
  if (etiquetas.some(([, p]) => !p)) return MOMENTOS.forEach(([k]) => bajo(tc, deDias(dias, k)));
  ps.forEach(p => p.remove());
  dias.forEach((dia, i) => {
    const p = crear(doc, "p"), pr = crear(doc, "pPr"), r = run(doc, dia.rotulo + ":");
    pr.append(crear(doc, "keepNext"), crear(doc, "spacing", { before: i ? "120" : "0", after: "0", line: "240", lineRule: "auto" }));
    all(r, "b")[0].setAttributeNS(NS, "w:val", "1"); all(r, "sz")[0].setAttributeNS(NS, "w:val", "20"); all(r, "szCs")[0].setAttributeNS(NS, "w:val", "20");
    p.append(pr, r); tc.append(p);
    etiquetas.forEach(([k, modelo]) => { const e = modelo.cloneNode(true); all(e, "sz").concat(all(e, "szCs")).forEach(z => z.setAttributeNS(NS, "w:val", "20")); if (limpio(dia[k])) { const r = run(doc, dia[k]); all(r, "t")[0].textContent = " " + all(r, "t")[0].textContent; e.append(r); } tc.append(e); });
  });
}
const junto = (tc, valor) => {
  if (limpio(valor)) kids(tc, "p")[0].append(run(tc.ownerDocument, " " + limpio(valor)));
};
function propFila(tr, ...nombres) {
  let pr = kids(tr, "trPr")[0];
  if (!pr) { pr = crear(tr.ownerDocument, "trPr"); const antes = kids(tr, "tblPrEx")[0]; antes ? antes.after(pr) : tr.prepend(pr); }
  nombres.forEach(n => { if (!kids(pr, n).length) pr.append(crear(tr.ownerDocument, n)); });
}
function seguirConSiguiente(p) {
  let pr = kids(p, "pPr")[0];
  if (!pr) { pr = crear(p.ownerDocument, "pPr"); p.prepend(pr); }
  if (kids(pr, "keepNext").length) return;
  const estilo = kids(pr, "pStyle")[0], k = crear(p.ownerDocument, "keepNext");
  estilo ? estilo.after(k) : pr.prepend(k);
}
// Sustituye, en orden, cada línea ____ de un párrafo. Las vacías se dejan para llenar a mano.
function lineas(p, valores) {
  const ts = all(p, "t"), full = texto(p);
  const huecos = [...full.matchAll(/_+/g)];
  for (let i = huecos.length - 1; i >= 0; i--) {
    const v = limpio(valores[i]).replace(/\n/g, " ");
    if (!v) continue;
    const ini = huecos[i].index, fin = ini + huecos[i][0].length;
    let pos = 0, puesto = false;
    const largos = ts.map(t => t.textContent.length);
    ts.forEach((t, j) => {
      const a = pos, b = pos + largos[j]; pos = b;
      if (b <= ini || a >= fin) return;
      const s = t.textContent;
      t.textContent = s.slice(0, Math.max(0, ini - a)) + (puesto ? "" : " " + v + " ") + s.slice(Math.min(s.length, fin - a));
      t.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve");
      puesto = true;
    });
  }
}

// Quita la numeración del formato —(1), (8.2)…— aunque Word la tenga partida en varios trozos.
function sinNumero(p) {
  const ts = all(p, "t");
  for (const m of [...texto(p).matchAll(/\(\d{1,2}(?:\.\d)?\)\s*/g)].reverse()) {
    let pos = 0;
    ts.forEach(t => { const s = t.textContent, a = Math.max(0, m.index - pos), b = m.index + m[0].length - pos; pos += s.length; if (b > 0 && a < s.length) t.textContent = s.slice(0, a) + s.slice(b); });
  }
}

async function generarWord(tipo, plan, d) {
  const zip = await JSZip.loadAsync(PLANTILLAS[tipo], { base64: true });
  const doc = new DOMParser().parseFromString(await zip.file("word/document.xml").async("string"), "application/xml");
  doc.fuente = tipo === "proyecto" ? "Arial" : "Times New Roman";
  const body = all(doc, "body")[0];
  const parrafos = kids(body, "p"), tablas = kids(body, "tbl");
  const par = inicio => parrafos.find(p => texto(p).trim().startsWith(inicio));
  const celdas = t => kids(tablas[t], "tr").map(tr => kids(tr, "tc"));

  // Región y colegio en el encabezado de los formatos semanal y trimestral.
  if (tipo !== "proyecto") {
    const region = limpio(plan.region).toUpperCase(), dir = par("DIRECCIÓN REGIONAL");
    if (tipo === "semanal") {
      const ts = all(dir, "t"), nuevoTexto = texto(dir).replace("PANAMÁ CENTRO", () => region || "______________");
      ts.forEach((t, i) => t.textContent = i ? "" : nuevoTexto);
    }
    if (limpio(plan.centro)) {
      const ref = par(tipo === "semanal" ? "SECUENCIA" : "FORMATO"), copia = ref.cloneNode(true);
      all(copia, "t").forEach((t, i) => t.textContent = i ? "" : `Centro educativo: ${limpio(plan.centro)}`);
      ref.after(copia);
    }
  }

  if (tipo === "semanal") {
    lineas(par("ASIGNATURA"), [plan.asignatura, plan.horas, plan.grado, plan.docentes]);
    lineas(par("SEMANA"), [d.del, d.al, d.mes, String(plan.anio).slice(-2), d.trimestre]);
    const a = celdas(0), b = celdas(1);
    junto(a[0][0], d.area);
    bajo(a[1][0], d.competencias); bajo(a[1][1], d.objetivos);
    bajo(a[2][0], d.conceptual, "Conceptual"); bajo(a[2][0], d.procedimental, "Procedimental"); bajo(a[2][0], d.actitudinal, "Actitudinal");
    bajo(a[2][1], d.indicadores);
    // El encabezado de la tabla se repite y no se queda solo al final de una página.
    // La plantilla trae esta tabla flotante, y así Word y LibreOffice no aplican esas reglas: se deja en línea.
    const pt = kids(tablas[1], "tblPr")[0];
    [...kids(pt, "tblpPr"), ...kids(pt, "tblOverlap")].forEach(e => e.remove());
    tablas[1].before(crear(doc, "p"));
    b.slice(0, 2).forEach(fila => {
      propFila(fila[0].parentNode, "cantSplit", "tblHeader");
      fila.forEach(tc => kids(tc, "p").forEach(seguirConSiguiente));
    });
    propFila(b[2][0].parentNode, "cantSplit");
    const dias = porDia(d);
    if (dias) actividadesPorDia(b[2][0], dias);
    else { bajo(b[2][0], d.inicio, "inicio"); bajo(b[2][0], d.desarrollo, "desarrollo"); bajo(b[2][0], d.cierre, "cierre"); }
    bajo(b[2][1], d.entregables, "Entregables"); bajo(b[2][1], d.actuaciones, "Actuaciones");
    bajo(b[2][2], d.criterios);
    bajo(b[2][3], d.diagnostica, "Diagnóstica"); bajo(b[2][3], d.formativa, "Formativa"); bajo(b[2][3], d.sumativa, "Sumativa");
    lineas(par("Observaciones"), [d.observaciones]);
    // Sin los párrafos vacíos del final, que podían dejar una hoja en blanco.
    for (let p = body.lastElementChild.previousElementSibling; p.localName === "p" && !texto(p).trim() && !all(p, "drawing").length;) { const ant = p.previousElementSibling; p.remove(); p = ant; }
  }

  if (tipo === "trimestral") {
    // Solo el formato; el instructivo de MEDUCA conserva su lista.
    const fin = parrafos.findIndex(p => texto(p).includes("INSTRUCTIVO"));
    parrafos.slice(0, fin < 0 ? undefined : fin).concat(tablas.slice(0, 2).flatMap(t => all(t, "p"))).forEach(sinNumero);
    lineas(par("DIRECCIÓN REGIONAL"), [limpio(plan.region).toUpperCase()]);
    lineas(par("ASIGNATURA"), [plan.asignatura, plan.grado, plan.docentes, d.trimestre]);
    const refFecha = par("ASIGNATURA"), fecha = refFecha.cloneNode(true);
    all(fecha, "t").forEach((t, i) => t.textContent = i ? "" : `FECHA DE DOSIFICACIÓN: ${limpio(d.fecha) || "______________________"}`);
    refFecha.after(fecha);
    const a = celdas(0);
    junto(a[0][0], d.area); bajo(a[1][0], d.objetivos); bajo(a[2][0], d.competencias);
    const base = kids(tablas[1], "tr")[2];
    let ultima = base;
    d.filas.forEach(f => {
      const tr = base.cloneNode(true);
      ["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"].forEach((k, i) => bajo(kids(tr, "tc")[i], f[k]));
      ultima.after(tr); ultima = tr;
    });
    if (d.filas.length) base.remove();
  }

  if (tipo === "proyecto") {
    lineas(par("Región escolar"), [plan.region]);
    const c = celdas(0);
    junto(c[0][0], plan.centro); junto(c[0][1], plan.docentes);
    junto(c[1][0], d.titulo); junto(c[2][0], d.justificacion); junto(c[3][0], d.duracion);
    bajo(c[4][1], [d.grado1, d.grado2].filter(Boolean).join("\n")); bajo(c[4][2], d.trimestre);
    junto(c[5][0], d.asig1); junto(c[6][0], d.asig2); junto(c[7][0], d.otras);
    junto(c[8][1], d.objetivo);
    ["competencias", "objetivos", "indicadores", "temas"].forEach((k, i) => {
      bajo(c[10 + i][1], d[k + "1"]); bajo(c[10 + i][2], d[k + "2"]);
    });
    bajo(c[14][1], d.herramientas);
    d.fases.forEach((fila, f) => fila.forEach((v, s) => bajo(c[17 + f][s + 1], v)));
    d.meses.forEach((m, i) => lineas(kids(c[22][i + 1], "p")[0], [m]));
    // Copia limpia de la última fila, tomada antes de escribir en ella.
    const modelo = c[27][0].parentNode.cloneNode(true);
    let ultima = c[27][0].parentNode;
    d.crono.forEach((act, n) => {
      let tr;
      if (n < 4) tr = c[24 + n][0].parentNode;
      else { tr = modelo.cloneNode(true); ultima.after(tr); ultima = tr; }
      const tcs = kids(tr, "tc");
      if (n >= 4 || (n === 3 && act.nombre)) all(tcs[0], "t").forEach((t, i) => t.textContent = i ? "" : `${n + 1}.`);
      junto(tcs[0], act.nombre);
      act.x.forEach((marcado, s) => { if (marcado) junto(tcs[s + 1], "X"); });
    });
    junto(c[28][1], d.instrumentos); bajo(c[29][0], d.referencias); bajo(c[30][0], d.observaciones);
    lineas(par("Nombre:"), [plan.docentes, d.coordinador, d.director]);
  }

  zip.file("word/document.xml", new XMLSerializer().serializeToString(doc));
  return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
