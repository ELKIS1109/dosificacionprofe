// Dibuja cada formato en HTML y abre la impresión del navegador ("Guardar como PDF").
const PAPEL = { anual: "35.56cm 21.59cm", semanal: "35cm 21cm", trimestral: "35.56cm 21.59cm", proyecto: "21.59cm 35.56cm" }; // tamaños de las plantillas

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

function hojaHTML(tipo, p, d) {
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
  <table><tr>${celda("ÁREA(S):", d.area, 'colspan="2"')}</tr>
    <tr>${celda("COMPETENCIA(S) - Rasgo(s) de la competencia:", d.competencias, 'style="width:50%"')}${celda("OBJETIVO(S) DE APRENDIZAJE:", d.objetivos)}</tr>
    <tr><td><b>CONTENIDOS:</b>${item("Conceptual", d.conceptual)}${item("Procedimental", d.procedimental)}${item("Actitudinal", d.actitudinal)}</td>${celda("INDICADOR(ES) DE LOGRO:", d.indicadores)}</tr></table>
  <table data-paginar><colgroup><col style="width:46%"><col style="width:19%"><col style="width:18%"><col style="width:17%"></colgroup>
    <thead><tr><th rowspan="2">ACTIVIDADES</th><th colspan="3">EVALUACIÓN</th></tr><tr><th>EVIDENCIAS</th><th>CRITERIOS</th><th>TIPO DE EVALUACIÓN/ INSTRUMENTOS</th></tr></thead>
    <tbody><tr><td data-lista></td>
    <td>${item("Entregables", d.entregables)}${item("Actuaciones directas", d.actuaciones)}</td><td><div class="tx">${v(d.criterios)}</div></td>
    <td>${item("Diagnóstica", d.diagnostica)}${item("Formativa", d.formativa)}${item("Sumativa", d.sumativa)}</td></tr></tbody></table>
  <p><b>Observaciones</b>: ${linea(d.observaciones, 60)}</p>
  <p class="firmas"><b>Firma del (los) docentes ______________________</b><b>Firma del Coordinador(a) o Subdirector(a) Técnico docente ______________________</b></p>`;

  if (tipo === "trimestral") return `${logo}
  <h3>MINISTERIO DE EDUCACIÓN<br>DIRECCIÓN REGIONAL DE ${v(region) || "______________"}<br>PLANIFICACIÓN DIDÁCTICA TRIMESTRAL DE EDUCACIÓN BÁSICA GENERAL Y EDUCACIÓN MEDIA<br>FORMATO N° 1<br>${colegio}</h3>
  <p><b>(1) ASIGNATURA(S): ${linea(p.asignatura, 14)} (2) GRADO(S) ${linea(p.grado, 5)} (3) DOCENTE(S): ${linea(p.docentes, 18)} (4) TRIMESTRE: ${linea(d.trimestre, 4)}</b></p>
  <table><tr>${celda("(5) ÁREA:", d.area)}</tr><tr>${celda("(6) OBJETIVO(S) DE APRENDIZAJE:", d.objetivos)}</tr><tr>${celda("(7) COMPETENCIA(S):", d.competencias)}</tr></table>
  <table><thead><tr><th colspan="3">(8) CONTENIDOS</th><th rowspan="2">(9) INDICADORES DE LOGRO</th><th rowspan="2">(10) ACTIVIDADES DE EVALUACIÓN</th></tr>
    <tr><th>(8.1) CONCEPTUALES</th><th>(8.2) PROCEDIMENTALES</th><th>(8.3) ACTITUDINALES</th></tr></thead>
    ${d.filas.map(f => `<tr>${["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"].map(k => `<td class="tx">${v(f[k])}</td>`).join("")}</tr>`).join("")}</table>
  <p class="firmas"><b>(10) Firma del (los) docente(s) ______________________</b><b>(11) Firma del director(a)-subdirector(a) ______________________</b></p>`;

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
  <tr><th colspan="13">Cronograma</th></tr>
  <tr><th rowspan="2">Actividades</th>${d.meses.map(m => `<th colspan="4">Mes ${linea(m, 5)}</th>`).join("")}</tr>
  <tr>${"<th>S-1</th><th>S-2</th><th>S-3</th><th>S-4</th>".repeat(3)}</tr>
  ${actividades.map((a, i) => `<tr><td><b>${i + 1}.</b> ${v(a.nombre)}</td>${Array.from({ length: 12 }, (_, s) => `<td class="c">${a.x[s] ? "X" : ""}</td>`).join("")}</tr>`).join("")}
  <tr><th class="iz">Instrumentos de evaluación y criterios:</th><td class="tx" colspan="12">${v(d.instrumentos)}</td></tr>
  <tr>${junto("Referencias bibliográficas:", d.referencias, 13)}</tr><tr>${junto("Observaciones:", d.observaciones, 13)}</tr></table>
  <div class="firmas">${firma("Docentes responsables:", p.docentes)}${firma("Coordinadores:", d.coordinador)}${firma("Director(a)/subdirector(a):", d.director)}</div>`;
}

async function imprimirPDF(tipo, p, d, nombre) {
  document.getElementById("hoja")?.remove();
  const hoja = document.createElement("div");
  hoja.id = "hoja"; hoja.className = tipo;
  hoja.innerHTML = `<style>@page{size:${PAPEL[tipo]};margin:1.2cm}</style>` + hojaHTML(tipo, p, d);
  document.body.append(hoja);
  await Promise.all([...hoja.querySelectorAll("img")].map(i => i.decode().catch(() => {})));
  // Se mide con la hoja invisible y al ancho real del papel (márgenes de 1.2 cm).
  const [ancho, alto] = PAPEL[tipo].split(" ").map(parseFloat), cm = 96 / 2.54;
  hoja.classList.add("midiendo"); hoja.style.width = ancho - 2.4 + "cm";
  const util = (alto - 2.4) * cm - 6;
  if (tipo === "anual") paginar(hoja, ordenAnual(d.filas), (t, l) => t.tBodies[0].innerHTML = filasAnual(l), util);
  if (tipo === "semanal") paginar(hoja, partesSemana(d), (t, l) => t.querySelector("[data-lista]").innerHTML = actividadesHTML(l), util);
  // Si las firmas no caben por poco debajo de la última tabla, se reduce el espacio para que no salgan solas en otra hoja.
  const ultima = [...hoja.querySelectorAll("table")].pop(), previa = [...hoja.querySelectorAll("table.sigue")].pop();
  if (tipo === "anual" || tipo === "semanal") {
    const inicio = (previa || hoja).getBoundingClientRect().top;
    if (hoja.querySelector(".firmas").getBoundingClientRect().bottom - inicio > util && ultima.getBoundingClientRect().bottom - inicio <= util) hoja.classList.add("justa");
  }
  // Trimestral: si las firmas quedarían solas, la última fila pasa con ellas a la hoja siguiente.
  if (tipo === "trimestral" && d.filas.length > 1) {
    const filas = [...ultima.rows].slice(-d.filas.length), caja = e => e.getBoundingClientRect(), cabeza = ultima.tHead.getBoundingClientRect().height;
    let arriba = caja(hoja).top;
    filas.forEach(f => { if (caja(f).bottom - arriba > util) arriba = caja(f).top - cabeza; });
    if (caja(hoja.querySelector(".firmas")).bottom - arriba > util - 50) filas[filas.length - 1].style.breakBefore = "page";
  }
  hoja.classList.remove("midiendo"); hoja.style.width = "";
  const titulo = document.title;
  document.title = nombre;          // nombre sugerido del archivo PDF
  addEventListener("afterprint", () => { hoja.remove(); document.title = titulo; }, { once: true });
  print();
}
