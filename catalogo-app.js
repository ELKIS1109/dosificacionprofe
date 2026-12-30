// Selección desde los programas cargados: el docente elige y el resto se rellena.
const llano = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
// El programa se recuerda en p.programa: así se puede corregir el nombre de la materia sin perderlo.
const programasDe = grado => CATALOGO.filter(m => llano(m.grado) === llano(grado)).sort((a, b) => a.materia.localeCompare(b.materia, "es"));
const clavePrograma = m => ({ materia: m.materia, grado: m.grado, bachiller: m.bachiller || "" });
function buscarPrograma(materia, grado, bachiller) {
  const l = programasDe(grado).filter(m => llano(m.materia) === llano(materia));
  return l.find(m => llano(m.bachiller) === llano(bachiller)) || l[0];
}
// Si la materia no tenía programa y luego se carga en el catálogo, el plan lo toma solo.
const materiaDe = p => p.programa ? buscarPrograma(p.programa.materia, p.programa.grado, p.programa.bachiller) : buscarPrograma(p.asignatura, p.grado, p.bachiller);
// Una materia puede tener programas distintos según el bachillerato: solo entonces se aclara cuál es.
const nombrePrograma = m => m.materia + (programasDe(m.grado).filter(x => llano(x.materia) === llano(m.materia)).length > 1 && m.bachiller ? ` (${m.bachiller})` : "");
const objetivosDe = (a, t) => {
  const l = a.objetivos.split("\n").filter(Boolean), propios = (t.obj || []).map(i => l[i]).filter(Boolean);
  return (propios.length ? propios : l).join("\n");
};
const temasDe_ = m => m.areas.flatMap(a => a.temas.map(t => ({ ...t, area: a.area, objetivos: objetivosDe(a, t) })));
const unicos = l => [...new Set(l)].join("\n");
const lineasDe = s => s.split("\n").filter(Boolean);
const opcionesArea = (m, todas) => (todas ? '<option value="">Todas las áreas</option>' : "") + m.areas.map(a => `<option>${esc(a.area)}</option>`).join("");
const temasEn = (m, area) => temasDe_(m).filter(t => !area || t.area === area);
const listaTemas = (m, area) => temasEn(m, area).map(t => `<option>${esc(t.tema)}</option>`).join("");
const casillas = (m, area) => `<legend>Temas</legend>` + temasEn(m, area).map(t => `<label><input type="checkbox" name="temas" value="${esc(t.tema)}"> ${esc(t.tema)}</label>`).join("");
const gradoTexto = p => [p.grado, p.grupo ? `"${p.grupo}"` : "", p.bachiller ? `Bachiller ${/^(agropecuario|industrial|marítimo)( |$)/i.test(p.bachiller) ? "" : "en "}${p.bachiller}` : ""].filter(Boolean).join(" ");
const otrasMaterias = m => CATALOGO.filter(x => x !== m);

// Fechas de la semana (o quincena) a partir del primer día.
function fechas(inicio, quincenal) {
  if (!inicio) return {};
  const a = new Date(inicio + "T12:00"), dia = a.getDay();
  if (dia === 6) a.setDate(a.getDate() + 2);   // fin de semana: empieza el lunes
  if (dia === 0) a.setDate(a.getDate() + 1);
  const b = new Date(a);
  b.setDate(a.getDate() + 5 - a.getDay() + (quincenal ? 7 : 0));   // siempre termina en viernes
  const mes = f => f.toLocaleDateString("es", { month: "long" });
  return { del: String(a.getDate()), al: String(b.getDate()), mes: mes(a) === mes(b) ? mes(a) : `${mes(a)} - ${mes(b)}` };
}

function trimestralDe(m, temas) {
  return {
    area: unicos(temas.map(t => t.area)), objetivos: unicos(temas.flatMap(t => lineasDe(t.objetivos))),
    competencias: m.competencias.join("\n"), catalogo: true,
    filas: temas.map(t => ({ tema: t.tema, area: t.area, objetivos: t.objetivos, conceptual: lineasDe(t.conceptual).join() === t.tema + "." ? t.conceptual : `${t.tema}:\n${t.conceptual}`, procedimental: t.procedimental,
      actitudinal: t.actitudinal, indicadores: t.indicadores, actividades: t.actividades }))
  };
}

// Semanal o quincenal: contenidos del programa + pasos de la metodología elegida.
const semanalDe = (fila, { area, objetivos, competencias, ...datos }) => ({ ...generarSemanal({ ...datos, fila }), area, objetivos, competencias });

// Semanas de clase y primer día de cada trimestre. Calendario escolar 2027 (Decreto Ejecutivo N.° 43 de 2026); el docente puede cambiarlos.
const CALENDARIO = { I: [13, "2027-03-01"], II: [12, "2027-06-07"], III: [14, "2027-09-06"] };
const calendarioDe = (trimestre, anio) => { const [n, dia] = CALENDARIO[trimestre] || [13, ""]; return { semanas: n, inicio: String(anio) === dia.slice(0, 4) ? dia : "" }; };
// Lunes de la semana número i (0 es la primera).
function masSemanas(inicio, i) {
  if (!inicio || !i) return inicio;
  const a = new Date(inicio + "T12:00"), dia = a.getDay();
  a.setDate(a.getDate() + (dia === 6 ? 2 : 1 - dia) + 7 * i);
  return `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
}

const diaYMes = f => `${f.getDate()} de ${f.toLocaleDateString("es", { month: "long" })}`;
// "del 1 de marzo al 28 de mayo de 2027": del primer lunes al último viernes del trimestre, según el calendario escolar.
function fechaTrimestre(trimestre, anio) {
  const { inicio, semanas } = calendarioDe(trimestre, anio);
  if (!inicio) return "";
  const a = new Date(inicio + "T12:00"), b = new Date(a);
  b.setDate(a.getDate() + 7 * (semanas - 1) + 4);
  return `del ${diaYMes(a)} al ${diaYMes(b)} de ${b.getFullYear()}`;
}
// Fecha que lleva el documento: la que escribió el docente (aunque la haya borrado) o la del calendario.
const fechaDoc = (d, p) => d.fecha ?? fechaTrimestre(d.trimestre, p.anio);
const textoSemana = d => d.del ? `del ${d.del} al ${d.al} de ${d.mes}` : "";
// Las semanas de un trimestre, para elegirlas en una lista.
function semanasDe(trimestre, anio, quincenal) {
  const { inicio, semanas } = calendarioDe(trimestre, anio);
  return inicio ? Array.from({ length: semanas }, (_, i) => {
    const lunes = masSemanas(inicio, i), f = fechas(lunes, quincenal && i < semanas - 1);
    return { lunes, texto: `Semana ${i + 1}: ${textoSemana(f)}` };
  }) : [];
}
// Lista de semanas + calendario para escribir otra fecha. "conectarSemana" la llena y la mantiene al día.
const campoSemana = () => field("Fecha: semana del trimestre", '<select name="semana"></select>') + field("u otra fecha (opcional)", '<input name="inicio" type="date">');
function conectarSemana(form, anio) {
  const el = form.elements;
  if (!el.semana) return;
  const llenar = () => {
    const l = semanasDe(el.trimestre.value, anio, el.semanas?.value === "2"), i = el.semana.selectedIndex;
    el.semana.innerHTML = l.map(s => `<option value="${s.lunes}">${esc(s.texto)}</option>`).join("") + '<option value="">Sin fecha (la escribo después)</option>';
    // La primera vez se propone la semana en curso; si aún no empiezan las clases, la primera.
    const hoy = new Date().toLocaleDateString("sv"), actual = l.findLastIndex(s => s.lunes <= hoy);
    el.semana.selectedIndex = i >= 0 ? i : Math.max(0, actual);
  };
  el.trimestre.addEventListener("change", () => { el.semana.innerHTML = ""; llenar(); });
  el.semanas?.addEventListener("change", llenar);
  llenar();
}

// Dosificación anual: reparte los temas, en el orden del programa, entre los tres trimestres.
function anualDe(temas) {
  return { trimestre: "anual", filas: temas.map((t, i) => ({ trimestre: ["I", "II", "III"][Math.floor(i * 3 / temas.length)],
    area: t.area, tema: t.tema, objetivos: t.objetivos, indicadores: t.indicadores })) };
}

// Casilla para indicar cuántas horas se dan cada día. Debajo dice cuántos días son y avisa si no suman las horas del plan.
const notaDias = (texto, horas) => {
  const d = leerDias(texto, horas), t = d.reduce((a, b) => a + b, 0);
  return `${d.length} ${d.length === 1 ? "día" : "días"} de clase · ${t} ${t === 1 ? "hora" : "horas"} por semana` + (+horas && t !== +horas ? ` (el plan dice ${esc(horas)})` : "");
};
const campoDias = horas => field("Horas de cada día de clase", `<input name="dias" id="dias" inputmode="numeric" value="${horasPorDia(horas).join(", ")}" data-horas="${esc(horas)}" oninput="this.nextElementSibling.textContent = notaDias(this.value, this.dataset.horas)"><small>${notaDias("", horas)}</small>`);

function formularioCatalogo(tipo, m, p) {
  const tri = field("Trimestre", `<select name="trimestre">${opciones(TRIMESTRES)}</select>`);
  const area = (todas, nombre = "area", mat = m, rotulo = "Área") => field(rotulo, `<select name="${nombre}">${opcionesArea(mat, todas)}</select>`);
  const marcas = `<fieldset id="marcas">${casillas(m, "")}</fieldset>`;
  const tema = field("Tema", `<select name="tema">${listaTemas(m, m.areas[0].area)}</select>`);
  const inicio = field("Primer día de clases (opcional)", '<input name="inicio" type="date">');
  return {
    anual: area(true) + '<p class="mute">Marca temas o déjalos sin marcar para incluir todos los del área elegida.</p>' + marcas,
    trimestral: tri + area(true) + marcas,
    semanal: tri + area() + tema + field("Duración", '<select name="semanas"><option value="1">Semanal</option><option value="2">Quincenal</option></select>') + campoSemana()
      + field("Metodología", `<select name="metodo">${opciones(Object.keys(METODOS))}</select>`)
      + campoDias(p.horas),
    proyecto: tri + field("Título del proyecto", '<input name="titulo" required>') + inicio + area() + tema
      + field("Segunda asignatura", `<select name="materia2">${otrasMaterias(m).map((x, i) => `<option value="${i}">${esc(x.materia)} · ${esc(x.grado)}</option>`).join("")}<option value="">Otra (aún sin programa cargado)</option></select>`)
      + '<div class="form" id="segunda"></div>'
  }[tipo] + '<button class="primary">⚡ Generar</button>';
}

// Al cambiar el área o la segunda asignatura se actualizan las listas que dependen de ella.
function conectarCatalogo(tipo, form, m) {
  const el = form.elements;
  if (el.area) el.area.onchange = () => {
    if (el.tema) el.tema.innerHTML = listaTemas(m, el.area.value);
    else document.getElementById("marcas").innerHTML = casillas(m, el.area.value);
  };
  if (tipo !== "proyecto") return;
  const segunda = () => {
    const m2 = otrasMaterias(m)[el.materia2.value === "" ? -1 : +el.materia2.value];
    document.getElementById("segunda").innerHTML = m2
      ? field("Área (asignatura 2)", `<select name="area2">${opcionesArea(m2)}</select>`) + field("Tema (asignatura 2)", `<select name="tema2">${listaTemas(m2, m2.areas[0].area)}</select>`)
      : field("Nombre de la segunda asignatura", '<input name="asig2" required>');
    if (m2) el.area2.onchange = () => el.tema2.innerHTML = listaTemas(m2, el.area2.value);
  };
  el.materia2.onchange = segunda; segunda();
}

function generarCatalogo(tipo, m, p, form) {
  const f = formData(form), todos = temasDe_(m), marcados = new FormData(form).getAll("temas");
  const elegidos = todos.filter(t => marcados.includes(t.tema));
  if (tipo === "anual") return { tema: "Dosificación anual", d: anualDe(elegidos.length ? elegidos : temasEn(m, f.area)) };
  if (tipo === "trimestral") {
    if (!elegidos.length) return alert("Marca al menos un tema.");
    return { tema: elegidos[0].tema, d: { ...trimestralDe(m, elegidos), trimestre: f.trimestre } };
  }
  const t = todos.find(x => x.tema === f.tema && x.area === f.area), comp = m.competencias.join("\n");
  if (tipo === "semanal") {
    const quincenal = f.semanas === "2";
    return { tema: t.tema, d: { ...semanalDe(trimestralDe(m, [t]).filas[0], { tema: t.tema, area: t.area, objetivos: t.objetivos, competencias: comp,
      metodo: f.metodo, dias: leerDias(f.dias, p.horas), quincenal }), ...fechas(f.inicio || f.semana, quincenal), trimestre: f.trimestre } };
  }
  const m2 = otrasMaterias(m)[f.materia2 === "" ? -1 : +f.materia2];
  const t2 = m2 && temasDe_(m2).find(x => x.tema === f.tema2 && x.area === f.area2);
  const d = generarProyecto({ tema: f.titulo, asig2: m2 ? m2.materia : f.asig2 }, p);
  const datos = (n, x, mat) => ({ [`competencias${n}`]: mat.competencias.join("\n"), [`objetivos${n}`]: x.objetivos,
    [`indicadores${n}`]: x.indicadores, [`temas${n}`]: `${x.area}\n${x.tema}:\n${x.conceptual}` });
  return { tema: f.titulo, d: { ...d, trimestre: f.trimestre, grado1: gradoTexto(p), grado2: m2 ? m2.grado : "",
    ...datos(1, t, m), ...(t2 ? datos(2, t2, m2) : {}),
    meses: [fechas(f.inicio).mes || "", "", ""],
    referencias: [m, m2].filter(Boolean).map(x => `MEDUCA. Programa de estudio de ${x.materia}, ${x.grado}.`).join("\n") } };
}
