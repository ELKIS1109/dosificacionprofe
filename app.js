const KEY = "aulacore.v2";
const app = document.getElementById("app");
let db = { planes: [] }, guardado = null;   // guardado: último texto leído o escrito por esta pestaña
function leer() {
  try { guardado = localStorage.getItem(KEY); const x = JSON.parse(guardado); db = x && Array.isArray(x.planes) ? x : { planes: [] }; } catch {}
}
leer();

const save = () => {
  try { const x = JSON.stringify(db); localStorage.setItem(KEY, x); guardado = x; }
  catch { alert("El navegador no permitió guardar. Usa Respaldar."); }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const area = (k, v, extra = "") => `<textarea data-k="${k}" ${extra}>${esc(v)}</textarea>`;
const formData = f => Object.fromEntries(new FormData(f));
const listo = s => s.estado === "Lista";

const TIPOS = { anual: "Dosificación anual", trimestral: "Trimestral", semanal: "Semanal / quincenal", proyecto: "Proyecto interdisciplinario" };
const TRIMESTRES = ["I", "II", "III"];
const nombreDe = s => s.tipo === "proyecto" ? s.d.titulo : s.tipo === "anual" ? "Dosificación anual" : s.tema.split("\n")[0];
const DATOS_PLAN = [["asignatura", "Materia", true], ["grado", "Grado", true], ["grupo", "Grupo"], ["bachiller", "Bachiller en (10° o más)"], ["horas", "Horas semanales", true], ["docentes", "Docente(s)"], ["region", "Región educativa"], ["centro", "Nombre del colegio"], ["anio", "Año", true]];

// Las 16 direcciones regionales de educación del MEDUCA.
const REGIONES = ["Bocas del Toro", "Chiriquí", "Coclé", "Colón", "Darién", "Herrera", "Los Santos", "Panamá Centro", "Panamá Este", "Panamá Norte", "Panamá Oeste", "San Miguelito", "Veraguas", "Comarca Emberá Wounaan", "Comarca Guna Yala", "Comarca Ngäbe Buglé"];
// Un plan guardado con la región escrita a mano la conserva.
const opcionesRegion = actual => {
  const v = String(actual ?? "").trim(), igual = REGIONES.find(r => r.toLowerCase() === v.toLowerCase()), sel = igual || v;
  return `<option value="">Elige la región</option>${(igual || !v ? REGIONES : [v, ...REGIONES]).map(r => `<option value="${esc(r)}" ${r === sel ? "selected" : ""}>${esc(r)}</option>`).join("")}`;
};

// Calendario escolar 2027 del MEDUCA (Decreto Ejecutivo N.° 43 del 5 de agosto de 2026).
const ETAPAS = [["Organización docente", "2027-02-22", "2027-02-26", ""], ["I trimestre", "2027-03-01", "2027-05-28", "tri"], ["Receso escolar", "2027-05-31", "2027-06-04", "rec"], ["II trimestre", "2027-06-07", "2027-08-27", "tri"],
  ["Receso escolar", "2027-08-30", "2027-09-03", "rec"], ["III trimestre", "2027-09-06", "2027-12-10", "tri"], ["Balance y graduaciones", "2027-12-13", "2027-12-17", ""]];
function calendarioHTML(hoy = new Date()) {
  const dia = s => { const [a, m, d] = s.split("-"); return new Date(a, m - 1, d); }, h = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const corta = s => dia(s).getDate() + " " + ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][dia(s).getMonth()];
  const actual = ETAPAS.find(([, a, b]) => h >= dia(a) && h <= dia(b)), faltan = Math.round((dia("2027-03-01") - h) / 864e5);
  const aviso = faltan > 0 ? `${faltan === 1 ? "Falta" : "Faltan"} <b>${faltan} ${faltan === 1 ? "día" : "días"}</b> para el inicio de clases` : actual ? `Ahora: <b>${actual[0]}</b>` : "";
  return `<aside class="cal" aria-label="Calendario escolar 2027"><h2>Calendario escolar</h2><div class="anio">2027</div>${aviso ? `<p class="aviso-cal">${aviso}</p>` : ""}
  <ul>${ETAPAS.map(e => `<li class="${e[3]}${e === actual ? " hoy" : ""}"><b>${e[0]}</b><span>${corta(e[1])} – ${corta(e[2])}</span></li>`).join("")}</ul>
  <small>MEDUCA · Decreto Ejecutivo N.° 43 de 2026</small></aside>`;
}

function home() {
  app.innerHTML = `
  <div class="portada"><h1>PLANEA TU AÑO ESCOLAR</h1>
  <p class="mute">Planificación semanal, trimestral y proyectos interdisciplinarios.</p></div>
  ${calendarioHTML()}
  <h2>// Nuevo plan anual</h2>
  <form class="panel form" id="nuevo">
    ${field("Grado", `<select name="grado">${GRADOS.map(g => { const n = programasDe(g).length; return `<option value="${g}">${g}${n ? ` · ${n} ${n === 1 ? "materia" : "materias"}` : ""}</option>`; }).join("")}</select>`)}
    ${field("Materia", '<select name="indice"></select>')}
    ${field("Nombre de la materia", '<input name="otra">')}
    ${field("Grupo", `<select name="grupo">${opciones("ABCDEFGHIJKL".split(""))}</select>`)}
    ${field("Bachiller en", '<input name="bachiller">')}
    ${field("Horas semanales de la materia", '<input name="horas" type="number" min="1" max="40" required>')}
    ${DATOS_PLAN.filter(([k]) => ["docentes", "region", "centro", "anio"].includes(k)).map(([k, l, req]) => field(l, k === "region" ? `<select name="region">${opcionesRegion("")}</select>` : `<input name="${k}" ${req ? "required" : ""} ${k === "anio" ? `type="number" value="${new Date().getFullYear() + 1}"` : ""}>`)).join("")}
    <button class="primary">+ Crear plan</button>
  </form>
  <h2>// Mis planes</h2>
  <div class="grid">${db.planes.map(p => {
    const n = p.secuencias.length, ok = p.secuencias.filter(listo).length;
    return `<a class="card" href="#/plan/${esc(p.id)}"><span class="tag">${esc(p.anio)}</span>
      <h3>${esc(p.asignatura)} · ${esc(gradoTexto(p))}</h3><span class="mute">${ok}/${n} documentos listos</span>
      <div class="bar"><i style="width:${n ? ok / n * 100 : 0}%"></i></div></a>`;
  }).join("") || '<p class="mute">Aún no hay planes.</p>'}</div>`;
  const el = nuevo.elements;
  // Las materias dependen del grado. Horas y bachiller vienen del programa cargado; el docente puede ajustarlos.
  const porMateria = () => {
    const m = CATALOGO[el.indice.value], media = parseInt(el.grado.value) >= 10;
    el.otra.closest("label").hidden = !!m; el.otra.required = !m;
    el.horas.value = m?.horas || "";
    el.bachiller.value = media ? m?.bachiller || "" : "";
    el.bachiller.required = media;
    el.bachiller.closest("label").hidden = !media;
  };
  const porGrado = () => {
    el.indice.innerHTML = programasDe(el.grado.value).map(m => `<option value="${CATALOGO.indexOf(m)}">${esc(nombrePrograma(m))}</option>`).join("") + '<option value="">Otra (sin programa cargado)</option>';
    porMateria();
  };
  el.grado.value = GRADOS.find(g => programasDe(g).length) || GRADOS[0];
  el.grado.onchange = porGrado; el.indice.onchange = porMateria; porGrado();
  nuevo.onsubmit = e => {
    e.preventDefault();
    const { otra, indice, ...f } = formData(e.target), m = CATALOGO[indice];
    const p = { id: uid(), ...f, asignatura: m ? m.materia : otra.trim(), secuencias: [] };
    if (m) p.programa = clavePrograma(m);
    db.planes.push(p); save(); location.hash = `#/plan/${p.id}`;
  };
}

function plan(p) {
  app.innerHTML = `
  <a href="#/" class="mute">← Planes</a>
  <h1>${esc(p.asignatura)} · ${esc(gradoTexto(p))} · ${esc(p.anio)}</h1>
  <details class="panel"><summary>Datos del encabezado</summary><div class="form">
    ${DATOS_PLAN.map(([k, l]) => field(l, k === "grado" ? `<select id="grado">${opciones(GRADOS, p.grado)}</select>` : k === "region" ? `<select data-plan="region">${opcionesRegion(p.region)}</select>` : `<input data-plan="${k}" value="${esc(p[k])}">`)).join("")}</div></details>
  <p class="mute">${materiaDe(p) ? `Programa cargado: ${esc(materiaDe(p).materia)} · ${esc(materiaDe(p).grado)}` : "Sin programa cargado: escribe tú los temas."}</p>
  <h2>// Crear</h2>
  <p class="mute">Orden sugerido: dosificación anual → trimestral → semanal o quincenal. Desde cada documento puedes crear el siguiente.</p>
  <div class="row">${Object.entries(TIPOS).map(([k, v]) => `<button data-tipo="${k}">+ ${v}</button>`).join("")}</div>
  <form class="panel form" id="gen"></form>
  <h2>// Dosificación anual</h2><div class="grid">${p.secuencias.filter(s => s.tipo === "anual").map(s => `<a class="card" href="#/plan/${esc(p.id)}/${esc(s.id)}"><span class="tag">${esc(s.estado)}</span><h3>Dosificación anual</h3></a>`).join("") || '<p class="mute">Sin documentos.</p>'}</div>
  ${TRIMESTRES.map(t => `<h2>// Trimestre ${t}</h2><div class="grid">${
    p.secuencias.filter(s => s.d.trimestre === t).map(s => `<a class="card" href="#/plan/${esc(p.id)}/${esc(s.id)}">
      <span class="tag">${esc(TIPOS[s.tipo])}</span> <span class="tag">${esc(s.estado)}</span><h3>${esc(nombreDe(s))}</h3><span class="mute">${esc(s.tipo === "semanal" ? textoSemana(s.d) : s.tipo === "trimestral" ? fechaDoc(s.d, p) : "")}</span></a>`).join("") || '<p class="mute">Sin documentos.</p>'
  }</div>`).join("")}
  <div class="row"><button class="danger" id="del">Eliminar plan</button></div>`;
  app.querySelectorAll("[data-plan]").forEach(i => i.oninput = () => { p[i.dataset.plan] = i.value; save(); });

  // Otro grado usa otro programa: se busca el de la misma materia.
  document.getElementById("grado").onchange = e => {
    p.grado = e.target.value;
    const m = buscarPrograma(p.programa?.materia || p.asignatura, p.grado, p.programa?.bachiller);
    if (m) p.programa = clavePrograma(m); else delete p.programa;
    save(); plan(p);
  };

  let tipo;
  const m = materiaDe(p);
  const formulario = k => {
    tipo = k;
    app.querySelectorAll("[data-tipo]").forEach(b => b.classList.toggle("primary", b.dataset.tipo === k));
    const metodo = field("Metodología", `<select name="metodo">${opciones(Object.keys(METODOS))}</select>`);
    if (m) { gen.innerHTML = formularioCatalogo(k, m, p); conectarCatalogo(k, gen, m); conectarSemana(gen, p.anio); return; }
    if (k === "anual") { gen.innerHTML = field("Área", '<input name="area" required>') + field("Temas del año (uno por línea)", '<textarea name="tema" required></textarea>') + '<button class="primary">⚡ Generar</button>'; return; }
    gen.innerHTML = field("Trimestre", `<select name="trimestre">${opciones(TRIMESTRES)}</select>`) + {
      semanal: field("Área", '<input name="area">') + field("Tema", '<input name="tema" required>') + campoSemana() + metodo + campoDias(p.horas),
      trimestral: field("Área (según el programa)", '<input name="area" required>') + field("Temas del trimestre (uno por línea)", '<textarea name="tema" required></textarea>')
        + `<fieldset><legend>Competencias</legend>${COMPETENCIAS.map(c => `<label><input type="checkbox" name="competencia" value="${c}"> ${c}</label>`).join("")}</fieldset>`,
      proyecto: field("Título del proyecto", '<input name="tema" required>') + field("Segunda asignatura", '<input name="asig2" required>')
    }[k] + '<button class="primary">⚡ Generar</button>';
    conectarSemana(gen, p.anio);
  };
  app.querySelectorAll("[data-tipo]").forEach(b => b.onclick = () => formulario(b.dataset.tipo));
  formulario("trimestral");

  gen.onsubmit = e => {
    e.preventDefault();
    const agregar = ({ tema, d }) => {
      const s = { id: uid(), tipo, tema, estado: "Borrador", d };
      p.secuencias.push(s); save(); location.hash = `#/plan/${p.id}/${s.id}`;
    };
    if (m) { const r = generarCatalogo(tipo, m, p, gen); if (r) agregar(r); return; }
    const f = formData(e.target);
    if (!f.tema.trim()) return;
    if (tipo === "anual") return agregar({ tema: "Dosificación anual", d: anualDe(lineasDe(f.tema).map(t => ({ tema: t, area: f.area, objetivos: `Aplica ${t} en situaciones de su contexto para resolver problemas.`, indicadores: `Explica ${t} con sus palabras.\nAplica ${t} en una situación concreta.` }))) });
    const competencias = new FormData(gen).getAll("competencia").join("\n");
    const d = tipo === "semanal" ? { ...generarSemanal({ ...f, dias: leerDias(f.dias, p.horas) }), area: f.area, ...fechas(f.inicio || f.semana) }
      : tipo === "trimestral" ? generarTrimestral({ ...f, competencias }) : generarProyecto(f, p);
    const s = { id: uid(), tipo, tema: f.tema.trim(), estado: "Borrador", d: { ...d, trimestre: f.trimestre } };
    p.secuencias.push(s); save(); location.hash = `#/plan/${p.id}/${s.id}`;
  };
  del.onclick = () => {
    if (!confirm("¿Eliminar este plan y todos sus documentos?")) return;
    db.planes = db.planes.filter(x => x !== p); save(); location.hash = "#/";
  };
}

// Campos de cada formato, en el mismo orden que el documento oficial.
const CAMPOS = {
  semanal: [["del", "Semana del (día)", 1], ["al", "al (día)", 1], ["mes", "Mes", 1], ["area", "Área(s)"], ["competencias", "Competencia(s)"], ["objetivos", "Objetivo(s) de aprendizaje"],
    ["conceptual", "Contenido conceptual"], ["procedimental", "Contenido procedimental"], ["actitudinal", "Contenido actitudinal"], ["indicadores", "Indicador(es) de logro"],
    ["inicio", "Actividades de inicio"], ["desarrollo", "Actividades de desarrollo"], ["cierre", "Actividades de cierre"], ["entregables", "Evidencias: entregables"], ["actuaciones", "Evidencias: actuaciones directas"],
    ["criterios", "Criterios"], ["diagnostica", "Evaluación diagnóstica"], ["formativa", "Evaluación formativa"], ["sumativa", "Evaluación sumativa"], ["observaciones", "Observaciones"]],
  trimestral: [["area", "Área"], ["objetivos", "Objetivo(s) de aprendizaje"], ["competencias", "Competencia(s)"]],
  proyecto: [["titulo", "Título del proyecto", 1], ["justificacion", "Justificación"], ["duracion", "Duración", 1], ["asig1", "Asignatura 1", 1], ["grado1", "Grado(s) asignatura 1", 1], ["asig2", "Asignatura 2", 1], ["grado2", "Grado(s) asignatura 2", 1], ["otras", "Otras asignaturas", 1], ["objetivo", "Objetivo general"],
    ["competencias1", "Competencia(s) · Asignatura 1"], ["competencias2", "Competencia(s) · Asignatura 2"], ["objetivos1", "Objetivo(s) · Asignatura 1"], ["objetivos2", "Objetivo(s) · Asignatura 2"], ["indicadores1", "Indicador(es) · Asignatura 1"], ["indicadores2", "Indicador(es) · Asignatura 2"], ["temas1", "Temas · Asignatura 1"], ["temas2", "Temas · Asignatura 2"], ["herramientas", "Herramientas tecnológicas"]]
};
const FINAL_PROYECTO = [["instrumentos", "Instrumentos de evaluación y criterios"], ["referencias", "Referencias bibliográficas"], ["observaciones", "Observaciones"], ["coordinador", "Nombre del coordinador", 1], ["director", "Nombre del director(a) / subdirector(a)", 1]];

// Filas de la dosificación agrupadas por trimestre y, dentro de él, por área seguida.
const gruposAnual = filas => TRIMESTRES.map(t => {
  const areas = [];
  filas.forEach((f, i) => {
    if (f.trimestre !== t) return;
    const a = areas[areas.length - 1];
    if (a && a.area === f.area) a.indices.push(i); else areas.push({ area: f.area, indices: [i] });
  });
  return { trimestre: t, areas };
}).filter(g => g.areas.length);

function secuencia(p, s) {
  const d = s.d, suelto = listaAct().includes(p);   // suelto: proyecto hecho en el Generador de Actividades
  const campos = lista => lista.map(([k, l, corto]) => field(l, corto ? `<input data-k="${k}" value="${esc(d[k])}">` : area(k, d[k]))).join("");
  // Semanal: las actividades se muestran día por día, cada uno con inicio, desarrollo y cierre.
  const dias = s.tipo === "semanal" ? porDia(d) : null;
  const camposSemana = () => {
    const l = CAMPOS.semanal, n = l.findIndex(([k]) => k === "inicio");
    return campos(l.slice(0, n)) + `<h2>// Actividades por día de clase</h2>` + dias.map((x, i) => `<div class="card session"><b>${esc(x.rotulo)}</b>
      ${MOMENTOS.map(([k, rot]) => field(rot, `<textarea data-dia="${i}.${k}">${esc(x[k])}</textarea>`)).join("")}</div>`).join("") + "<h2>// Evaluación</h2>" + campos(l.slice(n + MOMENTOS.length));
  };
  let extra = "";
  const quincena = !!dias?.some(x => /^Semana 2/.test(x.rotulo));
  // Semanas de cada tema del trimestral: las que puso el docente o, si no, el reparto automático.
  const cal = calendarioDe(d.trimestre, p.anio);
  const porFila = s.tipo !== "trimestral" ? [] : d.filas.every(f => f.sem > 0) ? d.filas.map(f => f.sem) : semanasPorFila(d.filas, Math.max(d.filas.length, cal.semanas));
  if (s.tipo === "anual") extra = `<h2>// Temas por trimestre</h2>
    <div class="row">${TRIMESTRES.map(t => `<button class="primary" data-tri="${t}">⚡ Crear trimestral ${t}</button>`).join("")}</div>
    ${gruposAnual(d.filas).map(g => `<h2>// Trimestre ${g.trimestre}</h2>${g.areas.map(a => `<div class="panel grupo">
      ${field(`Área (${a.indices.length} ${a.indices.length === 1 ? "tema" : "temas"})`, `<input data-area="${a.indices.join()}" value="${esc(a.area)}">`)}
      ${a.indices.map(i => { const f = d.filas[i]; return `<div class="card session"><div class="row"><b>${esc(f.tema) || "Tema nuevo"}</b>
        <select data-mover="${i}" aria-label="Trimestre del tema">${TRIMESTRES.map(t => `<option value="${t}" ${t === f.trimestre ? "selected" : ""}>Trimestre ${t}</option>`).join("")}</select>
        <button class="danger" data-quitar="${i}">Quitar</button></div>
        ${[["tema", "Tema"], ["objetivos", "Objetivo(s)"], ["indicadores", "Indicadores de logro"]].map(([k, l]) => field(l, area(`filas.${i}.${k}`, f[k]))).join("")}</div>`; }).join("")}</div>`).join("")}`).join("")}
    <button id="mas">+ Agregar fila</button>`;
  if (s.tipo === "trimestral") extra = `<h2>// Contenidos, indicadores y evaluación</h2>
    <div class="panel form">${field("Metodología", `<select id="metodo">${opciones(Object.keys(METODOS))}</select>`)}
      ${field("Duración", '<select id="semanas"><option value="1">Semanal</option><option value="2">Quincenal</option></select>')}
      ${campoDias(p.horas)}
      ${field("Primer día de clases (opcional)", `<input id="inicio" type="date" value="${cal.inicio}">`)}</div>
    <div class="panel"><b>Todas las semanas del trimestre</b>
      <div class="form">${field("Semanas de clase del trimestre", `<input id="total" type="number" min="${d.filas.length}" max="20" value="${porFila.reduce((a, b) => a + b, 0)}">`)}</div>
      <p class="mute">La web reparte los temas entre las semanas. Los temas largos toman más; si a un tema le sobran semanas, se usan para práctica, aplicación, refuerzo, investigación y repaso. Puedes cambiar las semanas de cada tema en su fila.</p>
      <button class="primary" id="todas">⚡ Crear todas las semanas del trimestre</button></div>
    <p class="mute">También puedes crear una sola: revisa la fila y pulsa «Crear semanal / quincenal».</p>
    ${d.filas.map((f, i) => `<div class="card session"><b>Fila ${i + 1}</b> <label class="mute">Semanas: <input data-sem="${i}" type="number" min="1" max="20" value="${porFila[i]}" style="width:72px;display:inline-block"></label> <button class="primary" data-semana="${i}">⚡ Crear semanal / quincenal</button> <button class="danger" data-quitar="${i}">Quitar</button>
      ${[["conceptual", "Conceptuales"], ["procedimental", "Procedimentales"], ["actitudinal", "Actitudinales"], ["indicadores", "Indicadores de logro"], ["actividades", "Actividades de evaluación"]].map(([k, l]) => field(l, area(`filas.${i}.${k}`, f[k]))).join("")}</div>`).join("")}
    <button id="mas">+ Agregar fila</button>`;
  if (s.tipo === "proyecto") extra = `<h2>// Fases del proyecto</h2>
    ${["Planificación", "Ejecución", "Monitoreo y evaluación", "Cierre"].map((n, f) => `<div class="card session"><b>${n}</b><div class="form">
      ${["Semana 1", "Semana 2", "Semana 3", "Semana …n"].map((w, c) => field(w, area(`fases.${f}.${c}`, d.fases[f][c]))).join("")}</div></div>`).join("")}
    <h2>// Cronograma</h2><div class="panel scroll">
    <table><tr><th>Actividad</th>${d.meses.map((m, i) => `<th colspan="4"><input data-k="meses.${i}" value="${esc(m)}" placeholder="Mes ${i + 1}"></th>`).join("")}<th></th></tr>
    <tr><th></th>${"<th>S-1</th><th>S-2</th><th>S-3</th><th>S-4</th>".repeat(3)}<th></th></tr>
    ${d.crono.map((a, i) => `<tr><td><input data-k="crono.${i}.nombre" value="${esc(a.nombre)}"></td>${a.x.map((v, c) => `<td><input type="checkbox" data-k="crono.${i}.x.${c}" aria-label="Actividad ${i + 1}, semana ${c + 1}" ${v ? "checked" : ""}></td>`).join("")}<td><button class="danger" data-quitar="${i}" aria-label="Quitar">×</button></td></tr>`).join("")}
    </table><button id="mas">+ Agregar actividad</button></div>
    <h2>// Evaluación y firmas</h2><div class="panel">${campos(FINAL_PROYECTO)}</div>`;

  app.innerHTML = `
  <a href="${suelto ? "#/actividades" : `#/plan/${esc(p.id)}`}" class="mute">← ${suelto ? "Generador de Actividades" : `${esc(p.asignatura)} ${esc(p.grado)}`}</a>
  <h1>${esc(nombreDe(s))}</h1>
  <p class="mute">${esc(TIPOS[s.tipo])} · los cambios se guardan solos · es un borrador: revisa objetivos y competencias con el programa de estudio</p>
  <div class="row">
    <button class="primary" id="pdf">🖨 Imprimir / PDF</button>
    ${s.tipo === "anual" ? "" : '<button id="docx">⬇ Descargar Word (formato oficial)</button>'}
    <select id="estado" style="width:auto">${opciones(["Borrador", "Lista"], s.estado)}</select>
    <select id="tri" style="width:auto" aria-label="Trimestre" ${s.tipo === "anual" ? "hidden" : ""}>${TRIMESTRES.map(t => `<option value="${t}" ${t === d.trimestre ? "selected" : ""}>Trimestre ${t}</option>`).join("")}</select>
    <button class="danger" id="del">Eliminar</button>
  </div>
  <div class="panel form">${[["region", "Región de educación"], ["centro", "Nombre del colegio"]].map(([k, l]) => field(l, k === "region" ? `<select data-plan="region">${opcionesRegion(p.region)}</select>` : `<input data-plan="${k}" value="${esc(p[k])}">`)).join("")}</div>
  ${s.tipo === "trimestral" ? `<div class="panel form">${field("Fecha de dosificación", `<input data-k="fecha" value="${esc(fechaDoc(d, p))}" placeholder="del 1 de marzo al 28 de mayo de ${esc(p.anio)}">`)}
    <button id="fechaAuto" type="button">↻ Usar la del calendario</button></div>` : ""}
  ${s.tipo === "semanal" ? `<div class="panel form">${field("Fecha de dosificación: elige la semana", `<select id="semana"><option value="">${textoSemana(d) ? esc(textoSemana(d)) : "Elige una semana…"}</option>${semanasDe(d.trimestre, p.anio, quincena).map(x => `<option value="${x.lunes}">${esc(x.texto)}</option>`).join("")}</select>`)}
    ${field("o elige un día en el calendario", '<input id="otraFecha" type="date">')}<p class="mute">También puedes escribirla abajo, en «Semana del (día)», «al (día)» y «Mes».</p></div>` : ""}
  ${s.tipo === "anual" ? "" : `<div class="panel">${dias ? camposSemana() : campos(CAMPOS[s.tipo])}</div>`}${extra}`;
  app.querySelectorAll("#semana, #otraFecha").forEach(el => el.onchange = () => {
    if (!el.value) return;
    Object.assign(d, fechas(el.value, quincena)); redibujar();
  });
  const fechaAuto = document.getElementById("fechaAuto");
  if (fechaAuto) fechaAuto.onclick = () => { delete d.fecha; redibujar(); };
  app.querySelectorAll("[data-dia]").forEach(el => el.oninput = () => {
    const [i, k] = el.dataset.dia.split(".");
    dias[i][k] = el.value; d[k] = deDias(dias, k); save();
  });
  app.querySelectorAll("[data-plan]").forEach(i => i.oninput = () => { p[i.dataset.plan] = i.value; save(); });

  app.querySelectorAll("[data-k]").forEach(el => el.oninput = () => {
    const ruta = el.dataset.k.split("."), ultimo = ruta.pop();
    ruta.reduce((o, k) => o[k], d)[ultimo] = el.type === "checkbox" ? el.checked : el.value; save();
  });
  app.querySelectorAll("[data-area]").forEach(el => el.oninput = () => { el.dataset.area.split(",").forEach(i => d.filas[i].area = el.value); save(); });
  app.querySelectorAll("[data-mover]").forEach(el => el.onchange = () => { d.filas[el.dataset.mover].trimestre = el.value; redibujar(); });
  app.querySelectorAll("[data-tri]").forEach(b => b.onclick = () => {
    const filas = d.filas.filter(f => f.trimestre === b.dataset.tri), m = materiaDe(p);
    if (!filas.length) return alert("No hay temas en ese trimestre.");
    const nombres = filas.map(f => f.tema), todos = m ? temasDe_(m) : [];
    // Contenidos del programa, con los objetivos e indicadores que el docente dejó en la dosificación.
    const delPrograma = filas.map(f => {
      const t = todos.find(x => x.tema === f.tema && x.area === f.area) || todos.find(x => x.tema === f.tema);
      return t && { ...t, area: f.area || t.area, objetivos: f.objetivos || t.objetivos, indicadores: f.indicadores || t.indicadores };
    });
    const nd = m && delPrograma.every(Boolean) ? trimestralDe(m, delPrograma)
      : generarTrimestral({ tema: nombres.join("\n"), area: unicos(filas.map(f => f.area)) });
    const ns = { id: uid(), tipo: "trimestral", tema: nombres[0], estado: "Borrador", d: { ...nd, trimestre: b.dataset.tri } };
    p.secuencias.push(ns); save(); location.hash = `#/plan/${p.id}/${ns.id}`;
  });
  const temaFila = f => f.tema || f.conceptual.split("\n")[0].trim();
  // Documento semanal de una fila. "parte" llega cuando la fila se divide en varias semanas.
  const nuevaSemana = (fila, { inicio, quincenal = false, parte = {}, nombre }) => {
    const f = parte.fila || fila, tema = temaFila(fila);
    const prog = materiaDe(p) && temasDe_(materiaDe(p)).find(t => t.tema === tema);
    // Objetivo del tema: el del programa; si no, los del trimestral que lo mencionan; si no, todos los del trimestral.
    const propios = d.objetivos.split("\n").filter(o => o.toLowerCase().includes(tema.toLowerCase())).join("\n");
    return { id: uid(), tipo: "semanal", tema: nombre || tema, estado: "Borrador", d: {
      ...semanalDe(f, { tema, metodo: document.getElementById("metodo").value, dias: leerDias(document.getElementById("dias").value, p.horas), quincenal, fase: parte.fase, otros: parte.otros, competencias: d.competencias,
        area: f.area || (prog ? prog.area : d.area), objetivos: f.objetivos || (prog ? prog.objetivos : propios || d.objetivos) }),
      trimestre: d.trimestre, ...fechas(inicio, quincenal) } };
  };
  app.querySelectorAll("[data-semana]").forEach(b => b.onclick = () => {
    const f = d.filas[+b.dataset.semana];
    if (!temaFila(f)) return alert("Escribe el contenido conceptual de esta fila.");
    // La fecha es la de la semana que le toca a la fila, contando las de las filas anteriores.
    const previas = semFilas.slice(0, +b.dataset.semana).reduce((a, x) => a + +x.value, 0);
    const nuevaSec = nuevaSemana(f, { inicio: masSemanas(document.getElementById("inicio").value, previas), quincenal: document.getElementById("semanas").value === "2" });
    p.secuencias.push(nuevaSec); save(); location.hash = `#/plan/${p.id}/${nuevaSec.id}`;
  });
  const total = document.getElementById("total"), semFilas = [...app.querySelectorAll("[data-sem]")];
  const entero = (el, min) => { const n = Math.min(20, Math.max(min, parseInt(el.value) || min)); el.value = n; return n; };
  if (total) {
    total.onchange = () => {
      const quiere = parseInt(total.value) || 0, l = semanasPorFila(d.filas, entero(total, d.filas.length));
      l.forEach((n, i) => { d.filas[i].sem = n; semFilas[i].value = n; }); save();
      if (quiere < d.filas.length) alert(`Este trimestre tiene ${d.filas.length} temas y cada uno necesita al menos una semana. Para usar menos semanas, quita o une filas.`);
    };
    semFilas.forEach(el => el.onchange = () => {
      entero(el, 1);
      semFilas.forEach((x, i) => d.filas[i].sem = +x.value); save();
      total.value = semFilas.reduce((a, x) => a + +x.value, 0);
    });
    document.getElementById("todas").onclick = () => {
      if (!d.filas.length || !d.filas.every(temaFila)) return alert("Escribe el contenido conceptual de todas las filas.");
      const antes = p.secuencias.filter(x => x.origen === s.id);
      if (antes.length && !confirm(`Ya creaste ${antes.length} semanas con esta planificación trimestral. ¿Reemplazarlas? Se perderán los cambios que les hiciste.`)) return;
      const inicio = document.getElementById("inicio").value;
      let n = 0;
      const nuevas = d.filas.flatMap((f, i) => {
        const partes = dividirFila(f, temaFila(f), +semFilas[i].value);
        return partes.map((parte, j) => {
          const nombre = `Semana ${n + 1}: ${temaFila(f)}` + (partes.length > 1 ? ` (${j + 1} de ${partes.length}${parte.fase ? `, ${parte.fase.toLowerCase()}` : ""})` : "");
          return { ...nuevaSemana(f, { inicio: masSemanas(inicio, n++), parte, nombre }), origen: s.id };
        });
      });
      p.secuencias = p.secuencias.filter(x => x.origen !== s.id).concat(nuevas);
      save(); location.hash = `#/plan/${p.id}`;
    };
  }
  const lista = s.tipo === "proyecto" ? d.crono : d.filas;
  const redibujar = () => { const y = scrollY; save(); secuencia(p, s); scrollTo(0, y); };
  app.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => {
    if (confirm("¿Quitar esta fila?")) { lista.splice(+b.dataset.quitar, 1); lista.forEach(f => delete f.sem); redibujar(); }
  });
  const mas = document.getElementById("mas");
  if (mas) mas.onclick = () => {
    lista.push(s.tipo === "anual" ? { trimestre: "I", area: "", tema: "", objetivos: "", indicadores: "" } : s.tipo === "trimestral" ? { conceptual: "", procedimental: "", actitudinal: "", indicadores: "", actividades: "" } : { nombre: "", x: Array(12).fill(false) });
    redibujar();
  };
  estado.onchange = () => { s.estado = estado.value; save(); };
  tri.onchange = () => { d.trimestre = tri.value; s.tipo === "trimestral" ? redibujar() : save(); };
  const paraImprimir = () => s.tipo === "trimestral" ? { ...d, fecha: fechaDoc(d, p) } : d;
  pdf.onclick = () => imprimirPDF(s.tipo, { ...p, grado: gradoTexto(p) }, paraImprimir(),`${TIPOS[s.tipo]} ${nombreDe(s)}`.replace("/", "o"));
  if (s.tipo !== "anual") docx.onclick = async () => {
    try { download(`${TIPOS[s.tipo]} ${nombreDe(s)}.docx`.replace("/", "o"), await generarWord(s.tipo, { ...p, grado: gradoTexto(p) }, paraImprimir())); }
    catch (e) { console.error(e); alert("No se pudo crear el Word."); }
  };
  del.onclick = () => {
    if (!confirm("¿Eliminar este documento?")) return;
    if (suelto) { db.actividades = db.actividades.filter(x => x !== p); save(); location.hash = "#/actividades"; return; }
    p.secuencias = p.secuencias.filter(x => x !== s); save(); location.hash = `#/plan/${p.id}`;
  };
}

function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text]));
  a.download = name.replace(/[^\p{L}\p{N} ._-]/gu, "");
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Revisa que cada documento tenga las partes que la app necesita para abrirlo.
function respaldoValido(x) {
  const obj = o => o && typeof o === "object", lista = (l, n) => Array.isArray(l) && (n === undefined || l.length === n);
  const texto = (o, ks) => ks.every(k => typeof o[k] === "string");
  const partes = {
    anual: d => lista(d.filas) && d.filas.every(f => obj(f) && texto(f, ["trimestre", "area", "tema", "objetivos", "indicadores"])),
    trimestral: d => texto(d, ["area", "objetivos", "competencias"]) && lista(d.filas) && d.filas.every(f => obj(f) && texto(f, ["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"])),
    semanal: d => texto(d, ["inicio", "desarrollo", "cierre"]),
    proyecto: d => texto(d, ["titulo"]) && lista(d.fases, 4) && d.fases.every(f => lista(f, 4)) && lista(d.meses, 3) && lista(d.crono) && d.crono.every(a => obj(a) && lista(a.x, 12))
  };
  Object.assign(partes, { adecuacion: d => texto(d, ["area", "inicio", "desarrollo", "cierre"]), actividad: d => texto(d, ["area", "tema"]) && lista(d.actividades) && d.actividades.every(a => obj(a) && Object.hasOwn(ACTIVIDADES, a.clave) && texto(a, ["nombre", "pasos", "items"])) });
  const rubrica = r => obj(r) && r.id && texto(r, ["titulo", "tema", "materia", "grado"]) && lista(r.criterios) && r.criterios.every(c => obj(c) && typeof c.nombre === "string" && lista(c.niveles, 4));
  return obj(x) && (x.rubricas === undefined || lista(x.rubricas) && x.rubricas.every(rubrica)) && lista(x.planes) &&(x.actividades === undefined || lista(x.actividades)) && [...x.planes, ...(x.actividades || []).map(p => lista(p?.secuencias, 1) && p)].every(p => obj(p) && p.id && lista(p.secuencias)
    && p.secuencias.every(s => obj(s) && s.id && typeof s.tema === "string" && Object.hasOwn(partes, s.tipo) && obj(s.d) && partes[s.tipo](s.d)));
}

document.getElementById("btnExport").onclick = () => download("aulacore-respaldo.json", JSON.stringify(db, null, 2));
document.getElementById("fileImport").onchange = async e => {
  try {
    const data = JSON.parse(await e.target.files[0].text());
    if (!respaldoValido(data)) throw 0;
    if (confirm("Esto reemplaza tus datos actuales. ¿Continuar?")) { db = data; actualizar(); save(); location.hash = "#/"; route(); }
  } catch { alert("El archivo no es un respaldo válido."); }
  e.target.value = "";
};

// Pone al día los planes creados con versiones anteriores (una sola vez).
function actualizar() {
  if (db.version >= 3) return;
  db.planes.forEach(p => {
    const m = buscarPrograma(p.asignatura, p.grado);
    if (m && !p.programa) p.programa = clavePrograma(m);
    if (!m) return;
    const temas = temasDe_(m), porArea = a => m.areas.find(x => x.area === a)?.objetivos;
    p.secuencias.filter(s => s.tipo === "anual").forEach(s => {
      s.d.filas.forEach(f => {
        const t = temas.find(x => x.tema === f.tema && x.area === f.area);
        // Rellena los vacíos y cambia la lista completa del área por el objetivo del tema. No toca lo que escribió el docente.
        if (t && (!f.objetivos.trim() || f.objetivos === porArea(f.area))) f.objetivos = t.objetivos;
      });
    });
  });
  db.version = 3;
  if (db.planes.length) save();
}

// Si otra pestaña guardó cambios, esta los carga antes de seguir para no borrarlos.
function sincronizar() {
  if (localStorage.getItem(KEY) === guardado) return;
  const y = scrollY; leer(); actualizar(); route(); scrollTo(0, y);
}
addEventListener("storage", e => { if (e.key === KEY || e.key === null) sincronizar(); });
addEventListener("focus", sincronizar);
addEventListener("pageshow", sincronizar);

function route() {
  const [, seccion, pid, sid] = location.hash.split("/");
  document.getElementById("btnAct").classList.toggle("activa", seccion === "actividades");
  document.getElementById("btnRub").classList.toggle("activa", seccion === "rubricas");
  if (seccion === "rubricas") {
    const r = listaRub().find(x => x.id === pid);
    r ? editorRubrica(r) : generadorRubricas();
    return scrollTo(0, 0);
  }
  if (seccion === "actividades") {
    const a = listaAct().find(x => x.id === pid);
    !a ? generadorActividades() : a.secuencias[0].tipo === "proyecto" ? secuencia(a, a.secuencias[0]) : editorActividad(a, a.secuencias[0]);
    return scrollTo(0, 0);
  }
  const p = db.planes.find(x => x.id === pid);
  const s = p?.secuencias.find(x => x.id === sid);
  s ? secuencia(p, s) : p ? plan(p) : home();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
actualizar();
route();
