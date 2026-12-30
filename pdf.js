// Dibuja cada formato en HTML y abre la impresión del navegador ("Guardar como PDF").
const PAPEL = { anual: "35.56cm 21.59cm", semanal: "35cm 21cm", trimestral: "35.56cm 21.59cm", proyecto: "21.59cm 35.56cm", adecuacion: "35cm 21cm", actividad: "35cm 21cm", hojas: "21.59cm 27.94cm", rubrica: "27.94cm 21.59cm" }; // tamaños de las plantillas

// Agrupa por trimestre y por área: cada uno se escribe una sola vez por página y su celda abarca todos sus temas.
const ordenAnual = filas => TRIMESTRES.flatMap(t => filas.filter(f => f.trimestre === t));
function filasAnual(orden) {
  const claves = [f => f.trimestre, f => f.trimestre + "|" + f.area, f => f.trimestre + "|" + f.area + "|" + f.objetivos];
  const celda = (i, n, texto) => {
    const clave = claves[n], k = clave(orden[i]);
    if (i && clave(orden[i - 1]) === k) return "";
    let alto = 1;
    while (i + alto < orden.length && clave(orden[i + alto]) === k) alto++;
    return `<td class="tx${n ? "" : " c"}" rowspan="${alto}">${esc(texto)}</td>`;
  };
  return orden.map((f, i) => `<tr>${celda(i, 0, f.trimestre)}${celda(i, 1, f.area)}<td class="tx">${esc(f.tema)}</td>${celda(i, 2, f.objetivos)}<td class="tx">${esc(f.indicadores)}</td></tr>`).join("");
}

// Actividades de la semana por partes, para poder continuarlas en otra página: día por día y, en cada día, inicio, desarrollo y cierre.
const partesSemana = d => porDia(d)?.flatMap(dia => [{ titulo: dia.rotulo }, ...MOMENTOS.map(([k, rot]) => ({ titulo: dia.rotulo, rot, x: dia[k] }))])
  || MOMENTOS.flatMap(([k, titulo]) => [{ titulo: "• " + titulo }, ...String(d[k] ?? "").split("\n").filter(x => x.trim()).map(x => ({ titulo: "• " + titulo, x }))]);
const actividadesHTML = l => l.map((r, i) => {
  const cabeza = sufijo => `<p class="${/^•/.test(r.titulo) ? "it" : "dia"}">${esc(r.titulo)}${sufijo}:</p>`;
  if (r.x === undefined) return cabeza("");
  return (i ? "" : cabeza(" (continuación)")) + `<div class="tx">${r.rot ? `<b>• ${r.rot}:</b> ` : ""}${esc(r.x)}</div>`;
}).join("");

// Llena cada página con los elementos que caben completos; los demás pasan a otra tabla, cerrada y con su encabezado.
function paginar(hoja, elementos, pintar, altoPagina) {
  let tabla = hoja.querySelector("[data-paginar]"), arriba = hoja.getBoundingClientRect().top, grupo = [];
  // Alto mínimo de lo que va debajo de la tabla (observaciones y firmas): el último elemento tiene que dejarle sitio.
  hoja.classList.add("justa");
  const pie = hoja.querySelector(".firmas").getBoundingClientRect().bottom - tabla.getBoundingClientRect().bottom;
  hoja.classList.remove("justa");
  const vacia = tabla.cloneNode(true);
  vacia.querySelectorAll("tbody td:not([data-lista])").forEach(td => td.innerHTML = "");
  elementos.forEach((x, i) => {
    pintar(tabla, [...grupo, x]);
    // Un título no se queda solo al final de la página.
    const sig = elementos[i + 1], conSig = x.titulo && x.x === undefined && sig?.x !== undefined;
    if (conSig) pintar(tabla, [...grupo, x, sig]);
    const cabe = tabla.getBoundingClientRect().bottom - arriba + (i === elementos.length - 1 ? pie : 0) <= altoPagina;
    if (cabe || !grupo.length && tabla.classList.contains("sigue")) { if (conSig) pintar(tabla, [...grupo, x]); grupo.push(x); return; }
    const nueva = vacia.cloneNode(true);
    nueva.classList.add("sigue");
    if (grupo.length) { pintar(tabla, grupo); tabla.after(nueva); tabla = nueva; }
    else tabla.classList.add("sigue");     // no cupo ni el primero: la tabla entera empieza en otra página
    arriba = tabla.getBoundingClientRect().top;
    grupo = [x]; pintar(tabla, grupo);
  });
}

// Filas del trimestral y del semanal, por columnas: cada columna es una lista de trozos que nunca se parten.
const VIENE = '<i class="viene">(viene de la página anterior)</i>';
const columna = (x, continua) => ({ x, continua, html: l => l.map(t => `<div class="tx">${t}</div>`).join("") });
const renglones = s => { const l = String(s ?? "").split("\n").filter(x => x.trim()).map(esc); return l.length ? l : [""]; };
const filasTrimestral = d => d.filas.map(f => ["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"].map(k => {
  const l = renglones(f[k]);
  return columna(l, k === "conceptual" ? `<div class="tx">${l[0].replace(/[:.]$/, "")} (continuación):</div>` : "");
}));
// Cuadros de arriba (área, objetivos, competencias, contenidos): también siguen en otra hoja si no caben.
const conRotulo = (cab, s, ancho) => ({ ...columna(renglones(s)), cab, ancho });
const arribaTrimestral = d => [["ÁREA", d.area], ["OBJETIVO(S) DE APRENDIZAJE", d.objetivos], ["COMPETENCIA(S)", d.competencias]].map(([t, x]) => [conRotulo(t, x)]);
const arribaSemanal = d => {
  const x = [["Conceptual", d.conceptual], ["Procedimental", d.procedimental], ["Actitudinal", d.actitudinal]].flatMap(([t, v]) => [{ titulo: "• " + t }, ...renglones(v).map(z => ({ titulo: "• " + t, x: z }))]);
  const html = l => l.map((r, i) => r.x === undefined ? `<p class="it">${r.titulo}:</p>` : (i ? "" : `<p class="it">${r.titulo} (continuación):</p>`) + `<div class="tx">${r.x}</div>`).join("");
  return [[conRotulo("ÁREA(S)", d.area, ' colspan="2"')], [conRotulo("COMPETENCIA(S) - Rasgo(s) de la competencia", d.competencias), conRotulo("OBJETIVO(S) DE APRENDIZAJE", d.objetivos)],
    [{ x, html, cab: "CONTENIDOS" }, conRotulo("INDICADOR(ES) DE LOGRO", d.indicadores)]];
};
const filaSemanal = d => {
  const bloque = (t, s) => String(s ?? "").trim() ? `<b>• ${t}:</b>\n${esc(s)}` : "", con = (...l) => { l = l.filter(Boolean); return columna(l.length ? l : [""]); };
  return [[{ x: partesSemana(d), html: actividadesHTML }, con(bloque("Entregables", d.entregables), bloque("Actuaciones directas", d.actuaciones)), columna(renglones(d.criterios)),
    con(bloque("Diagnóstica", d.diagnostica), bloque("Formativa", d.formativa), bloque("Sumativa", d.sumativa))]];
};
// Aprovecha cada hoja: si una fila no cabe entera, sube lo que cabe completo y el resto sigue en la hoja siguiente.
// Devuelve dónde empieza la hoja en que terminó, para seguir con la tabla de abajo.
function llenar(hoja, tabla, filas, util, arriba, ultimaTabla = true) {
  const bajo = e => e.getBoundingClientRect().bottom, vacia = tabla.cloneNode(true);
  hoja.classList.add("justa");
  const pie = ultimaTabla ? bajo(hoja.querySelector(".firmas")) - bajo(tabla) + 4 : 0;
  hoja.classList.remove("justa");
  const fila = (cols, sigue) => {
    const tr = document.createElement("tr");
    tr.innerHTML = cols.map((c, i) => `<td${c.ancho || ""}><div>${c.cab ? `<b>${c.cab}${sigue ? " (continuación)" : ""}:</b>` : ""}${c.x.length ? (sigue && c.continua || "") + c.html(c.x) : sigue && c.continua || VIENE}</div></td>`).join("");
    tabla.tBodies[0].append(tr); return tr;
  };
  const otraHoja = () => {
    if (tabla.tBodies[0].rows.length) { const n = vacia.cloneNode(true); n.classList.add("sigue"); tabla.after(n); tabla = n; }
    else tabla.classList.add("sigue");
    arriba = tabla.getBoundingClientRect().top;
  };
  filas.forEach((cols, n) => {
    let sigue = false;
    for (let vueltas = 0; vueltas < 60; vueltas++) {
      const fresca = tabla.classList.contains("sigue") && !tabla.tBodies[0].rows.length;
      const tr = fila(cols, sigue), limite = arriba + util;
      if (bajo(tr) + (n === filas.length - 1 ? pie : 0) <= limite) return;
      const hueco = limite - tr.getBoundingClientRect().top - 6;
      // Cuántos trozos completos caben en cada columna.
      const caben = cols.map((c, i) => {
        const caja = tr.cells[i].firstChild; let k = c.x.length;
        const pinta = m => { caja.innerHTML = (c.cab ? `<b>${c.cab} (continuación):</b>` : "") + (sigue && c.continua || "") + c.html(c.x.slice(0, m)); return caja.getBoundingClientRect().height <= hueco; };
        while (k && !pinta(k)) k--;
        if (k === c.x.length && k > 1) k--;                                   // deja algo para la hoja siguiente
        while (k && c.x[k - 1].titulo && c.x[k - 1].x === undefined) k--;     // un título no se queda solo abajo
        return k;
      });
      tr.remove();
      const sobra = cols.some((c, i) => caben[i] < c.x.length), sirve = sobra && cols.every((c, i) => caben[i] || !c.x.length);
      if (sirve && (fresca || hueco > util * .14)) {
        fila(cols.map((c, i) => ({ ...c, x: c.x.slice(0, caben[i]) })), sigue);
        cols = cols.map((c, i) => ({ ...c, x: c.x.slice(caben[i]) })); sigue = true;
      } else if (fresca) { fila(cols, sigue); return; }
      otraHoja();
    }
  });
  return arriba;
}

function hojaHTML(tipo, p, d) {
  if (tipo === "hojas") return hojasHTML(p, d);
  if (tipo === "rubrica") return rubricaHTML(d);
  if (tipo === "adecuacion" || tipo === "actividad") return hojaAct(tipo, p, d);
  const v = s => esc(s);
  const linea = (s, w = 8) => `<span class="ln" style="min-width:${w}em">${v(s)}</span>`;
  const item = (titulo, s) => `<p class="it">• ${titulo}:</p><div class="tx">${v(s)}</div>`;
  const celda = (titulo, s, attr = "") => `<td ${attr}><b>${titulo}</b><div class="tx">${v(s)}</div></td>`;
  const region = (p.region || "").trim().toUpperCase();
  const logo = `<img class="logo-${tipo}" src="${LOGOS[tipo]}" alt="Ministerio de Educación">`;
  const colegio = `Centro educativo: ${linea(p.centro, 20)}`;

  if (tipo === "anual") return `<img class="logo-anual" src="${LOGOS.trimestral}" alt="Ministerio de Educación">
  <h3>MINISTERIO DE EDUCACIÓN<br>DIRECCIÓN REGIONAL DE ${v(region) || "______________"}<br>DOSIFICACIÓN ANUAL ${v(p.anio)}<br>${colegio}</h3>
  <p><b>ASIGNATURA: ${linea(p.asignatura, 14)} GRADO ${linea(p.grado, 5)} HORAS SEMANALES: ${linea(p.horas, 4)} DOCENTE(S): ${linea(p.docentes, 18)}</b></p>
  <table data-paginar><colgroup><col style="width:9%"><col style="width:15%"><col style="width:16%"><col style="width:32%"><col style="width:28%"></colgroup>
  <thead><tr><th>TRIMESTRE</th><th>ÁREA</th><th>TEMA</th><th>OBJETIVO(S) DE APRENDIZAJE</th><th>INDICADORES DE LOGRO</th></tr></thead>
  <tbody></tbody></table>
  <p class="firmas"><b>Firma del (los) docente(s) ______________________</b><b>Firma del director(a)-subdirector(a) ______________________</b></p>`;

  if (tipo === "semanal") return `${logo}
  <h3>MINISTERIO DE EDUCACIÓN<br>DIRECCIÓN REGIONAL DE EDUCACIÓN DE ${v(region) || "______________"}<br>SECUENCIA DIDÁCTICA SEMANAL O QUINCENAL DE EDUCACIÓN PRIMARIA, PREMEDIA Y MEDIA – UNIGRADO<br>${colegio}</h3>
  <p><b>ASIGNATURA: ${linea(p.asignatura, 14)} HORAS SEMANALES: ${linea(p.horas, 4)} GRADO ${linea(p.grado, 5)} DOCENTE(S): ${linea(p.docentes, 18)}</b></p>
  <p><b>SEMANA: del ${linea(d.del, 3)} al ${linea(d.al, 3)} de ${linea(d.mes, 9)} ${v(p.anio)} &emsp;&emsp; TRIMESTRE: ${linea(d.trimestre, 4)}</b></p>
  <table data-arriba><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tbody></tbody></table>
  <table data-paginar><colgroup><col style="width:46%"><col style="width:19%"><col style="width:18%"><col style="width:17%"></colgroup>
    <thead><tr><th rowspan="2">ACTIVIDADES</th><th colspan="3">EVALUACIÓN</th></tr><tr><th>EVIDENCIAS</th><th>CRITERIOS</th><th>TIPO DE EVALUACIÓN/ INSTRUMENTOS</th></tr></thead>
    <tbody></tbody></table>
  <p><b>Observaciones</b>: ${linea(d.observaciones, 60)}</p>
  <p class="firmas"><b>Firma del (los) docentes ______________________</b><b>Firma del Coordinador(a) o Subdirector(a) Técnico docente ______________________</b></p>`;

  if (tipo === "trimestral") return `${logo}
  <h3>MINISTERIO DE EDUCACIÓN<br>DIRECCIÓN REGIONAL DE ${v(region) || "______________"}<br>PLANIFICACIÓN DIDÁCTICA TRIMESTRAL DE EDUCACIÓN BÁSICA GENERAL Y EDUCACIÓN MEDIA<br>FORMATO N° 1<br>${colegio}</h3>
  <p><b>ASIGNATURA(S): ${linea(p.asignatura, 14)} GRADO(S) ${linea(p.grado, 5)} DOCENTE(S): ${linea(p.docentes, 18)} TRIMESTRE: ${linea(d.trimestre, 4)}</b></p>
  <p><b>FECHA DE DOSIFICACIÓN: ${linea(d.fecha, 20)}</b></p>
  <table data-arriba><tbody></tbody></table>
  <table data-paginar><thead><tr><th colspan="3">CONTENIDOS</th><th rowspan="2">INDICADORES DE LOGRO</th><th rowspan="2">ACTIVIDADES DE EVALUACIÓN</th></tr>
    <tr><th>CONCEPTUALES</th><th>PROCEDIMENTALES</th><th>ACTITUDINALES</th></tr></thead><tbody></tbody></table>
  <p class="firmas"><b>Firma del (los) docente(s) ______________________</b><b>Firma del director(a)-subdirector(a) ______________________</b></p>`;

  const junto = (t, s, span) => `<td colspan="${span}"><b>${t}</b> <span class="tx">${v(s)}</span></td>`;
  const par = (t, k) => `<tr><th class="iz" colspan="3">${t}</th><td class="tx" colspan="5">${v(d[k + "1"])}</td><td class="tx" colspan="5">${v(d[k + "2"])}</td></tr>`;
  const actividades = [...d.crono];
  while (actividades.length < 4) actividades.push({ nombre: "", x: [] });
  const firma = (t, n) => `<div><b>${t}</b><p>Nombre: ${linea(n, 13)}</p><p>Firma: ______________</p></div>`;
  // Cuadrícula de 13 columnas: la primera para rótulos y 12 para las semanas.
  return `${logo}
  <h3>MINISTERIO DE EDUCACIÓN<br>Guía para el desarrollo de proyectos de aprendizajes interdisciplinarios<br>Región escolar ${linea(p.region, 14)}</h3>
  <table class="proy"><colgroup><col style="width:22%">${"<col>".repeat(12)}</colgroup>
  <tr>${junto("Centro educativo:", p.centro, 7)}${junto("Docentes:", p.docentes, 6)}</tr>
  <tr>${junto("Título del proyecto:", d.titulo, 13)}</tr><tr>${junto("Justificación:", d.justificacion, 13)}</tr><tr>${junto("Duración:", d.duracion, 13)}</tr>
  <tr><th colspan="3">Asignaturas/Red</th><th colspan="5">Grado(s)</th><th colspan="5">Trimestre</th></tr>
  <tr>${junto("1.", d.asig1, 3)}<td class="tx" colspan="5" rowspan="3">${v([d.grado1, d.grado2].filter(Boolean).join("\n"))}</td><td colspan="5" rowspan="3">${v(d.trimestre)}</td></tr>
  <tr>${junto("2.", d.asig2, 3)}</tr><tr>${junto("Otras", d.otras, 3)}</tr>
  <tr><th class="iz" colspan="3">Objetivo general del proyecto:</th><td class="tx" colspan="10">${v(d.objetivo)}</td></tr>
  <tr><th colspan="3">Elementos del currículo</th><th colspan="5">Asignatura 1</th><th colspan="5">Asignatura 2</th></tr>
  ${par("Competencia(s):", "competencias")}${par("Objetivo(s) de aprendizaje(s):", "objetivos")}${par("Indicador(es) de logro:", "indicadores")}${par("Tema(s) / Contenido(s):", "temas")}
  <tr><th class="iz" colspan="3">Herramientas tecnológicas de apoyo:</th><td class="tx" colspan="10">${v(d.herramientas)}</td></tr>
  <tr><th rowspan="2">Fases del proyecto</th><th colspan="12">Actividades</th></tr>
  <tr>${["Semana 1", "Semana 2", "Semana 3", "Semana …n"].map(s => `<th colspan="3">${s}</th>`).join("")}</tr>
  ${["Planificación", "Ejecución", "Monitoreo y evaluación", "Cierre"].map((n, f) => `<tr><td>${n}</td>${d.fases[f].map(x => `<td class="tx" colspan="3">${v(x)}</td>`).join("")}</tr>`).join("")}
  <tr class="une"><th colspan="13">Cronograma</th></tr>
  <tr class="une"><th rowspan="2">Actividades</th>${d.meses.map(m => `<th colspan="4">Mes ${linea(m, 5)}</th>`).join("")}</tr>
  <tr class="une">${"<th>S-1</th><th>S-2</th><th>S-3</th><th>S-4</th>".repeat(3)}</tr>
  ${actividades.map((a, i) => `<tr><td><b>${i + 1}.</b> ${v(a.nombre)}</td>${Array.from({ length: 12 }, (_, s) => `<td class="c">${a.x[s] ? "X" : ""}</td>`).join("")}</tr>`).join("")}
  <tr><th class="iz">Instrumentos de evaluación y criterios:</th><td class="tx" colspan="12">${v(d.instrumentos)}</td></tr>
  <tr>${junto("Referencias bibliográficas:", d.referencias, 13)}</tr><tr>${junto("Observaciones:", d.observaciones, 13)}</tr></table>
  <div class="firmas">${firma("Docentes responsables:", p.docentes)}${firma("Coordinadores:", d.coordinador)}${firma("Director(a)/subdirector(a):", d.director)}</div>`;
}

async function imprimirPDF(tipo, p, d, nombre) {
  document.getElementById("hoja")?.remove();
  const hoja = document.createElement("div");
  hoja.id = "hoja"; hoja.className = tipo;
  hoja.innerHTML = `<style>@page{size:${PAPEL[tipo]};margin:0}</style>` + hojaHTML(tipo, p, d);
  document.body.append(hoja);
  await Promise.all([...hoja.querySelectorAll("img")].map(i => i.decode().catch(() => {})));
  // Se mide con la hoja invisible y al ancho real del papel (márgenes de 1.2 cm).
  const [ancho, alto] = PAPEL[tipo].split(" ").map(parseFloat), cm = 96 / 2.54;
  hoja.classList.add("midiendo"); hoja.style.width = ancho - 2.4 + "cm";
  const util = (alto - 2.4) * cm - 6;
  if (tipo === "anual") paginar(hoja, ordenAnual(d.filas), (t, l) => t.tBodies[0].innerHTML = filasAnual(l), util);
  if (tipo === "semanal" || tipo === "trimestral") {
    const sem = tipo === "semanal", y = llenar(hoja, hoja.querySelector("[data-arriba]"), sem ? arribaSemanal(d) : arribaTrimestral(d), util, hoja.getBoundingClientRect().top, false);
    llenar(hoja, hoja.querySelector("[data-paginar]"), sem ? filaSemanal(d) : filasTrimestral(d), util, y);
  }
  if (tipo === "adecuacion" || tipo === "actividad") {
    const tablas = [...hoja.querySelectorAll("[data-llenar]")];
    filasAct(tipo, p, d).reduce((y, filas, i) => llenar(hoja, tablas[i], filas, util, y, i === tablas.length - 1), hoja.getBoundingClientRect().top);
  }
  // Si las firmas no caben por poco debajo de la última tabla, se reduce el espacio para que no salgan solas en otra hoja.
  const ultima = [...hoja.querySelectorAll("table")].pop(), previa = [...hoja.querySelectorAll("table.sigue")].pop();
  const conMarco = tipo === "hojas" || tipo === "rubrica";   // ya traen sus márgenes y saltos de página
  if (tipo !== "proyecto" && !conMarco) {
    const inicio = (previa || hoja).getBoundingClientRect().top;
    if (hoja.querySelector(".firmas").getBoundingClientRect().bottom - inicio > util && ultima.getBoundingClientRect().bottom - inicio <= util) hoja.classList.add("justa");
  }
  hoja.classList.remove("midiendo"); hoja.style.width = "";
  // La hoja va sin margen de página para que el navegador no agregue fecha, título ni dirección: el margen lo pone cada página.
  if (tipo === "proyecto") {
    const marco = document.createElement("table"); marco.className = "marco";
    marco.innerHTML = "<thead><tr><td></td></tr></thead><tbody><tr><td></td></tr></tbody><tfoot><tr><td></td></tr></tfoot>";
    marco.tBodies[0].rows[0].cells[0].append(...[...hoja.children].filter(e => e.tagName !== "STYLE")); hoja.append(marco);
  } else if (!conMarco) {
    let pag;
    [...hoja.children].forEach(e => {
      if (e.tagName === "STYLE") return;
      if (!pag || e.classList.contains("sigue")) { pag = document.createElement("div"); pag.className = "pag"; hoja.append(pag); }
      pag.append(e);
    });
  }
  const titulo = document.title;
  document.title = nombre;          // nombre sugerido del archivo PDF
  addEventListener("afterprint", () => { hoja.remove(); document.title = titulo; }, { once: true });
  print();
}
