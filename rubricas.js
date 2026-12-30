// Generador de Rúbricas: plantillas propias que el docente ajusta y descarga en Word o PDF. No usa internet ni APIs.
const NIVELES = [["Excelente", 4], ["Bueno", 3], ["Regular", 2], ["Por mejorar", 1]];

// Cada criterio: [nombre, excelente, bueno, regular, por mejorar]. {t} es el tema.
const CRITERIOS_RUB = {
  dominio: ["Dominio del tema", "Explica {t} con seguridad, sin errores y responde todas las preguntas.", "Explica {t} con pocos errores y responde casi todas las preguntas.", "Explica solo parte de {t} y duda al responder.", "No logra explicar {t} ni responder las preguntas."],
  contenido: ["Contenido", "Información completa, correcta y bien relacionada con {t}.", "Información correcta con pequeñas omisiones.", "Información incompleta o con varios errores.", "La información es muy escasa o no trata sobre {t}."],
  organizacion: ["Organización", "Sigue un orden claro: inicio, desarrollo y cierre bien conectados.", "El orden es claro, con algunas partes poco conectadas.", "Las ideas aparecen desordenadas en varias partes.", "No se distingue un orden."],
  claridad: ["Expresión oral", "Habla claro, con buen volumen, ritmo y vocabulario de la materia.", "Se entiende bien; a veces baja la voz o se apresura.", "Cuesta entender partes; lee la mayor parte.", "No se entiende o solo lee sin mirar al grupo."],
  recursos: ["Material de apoyo", "El material es claro, atractivo y ayuda mucho a entender {t}.", "El material es claro y ayuda a entender.", "El material es pobre o poco relacionado.", "No presenta material de apoyo."],
  tiempo: ["Uso del tiempo", "Usa exactamente el tiempo asignado y aprovecha cada parte.", "Se ajusta casi por completo al tiempo.", "Le sobra o le falta bastante tiempo.", "No respeta el tiempo asignado."],
  redaccion: ["Redacción y ortografía", "Oraciones claras y sin errores de ortografía ni puntuación.", "Pocos errores que no afectan la comprensión.", "Varios errores que dificultan la lectura.", "Muchos errores; el texto no se entiende."],
  fuentes: ["Fuentes consultadas", "Usa varias fuentes confiables y las cita correctamente.", "Usa fuentes confiables y las cita con pequeños errores.", "Usa una sola fuente o la cita mal.", "No indica de dónde sacó la información."],
  presentacion: ["Presentación y limpieza", "Trabajo limpio, ordenado y con todas las partes pedidas.", "Trabajo ordenado; falta algún detalle.", "Presenta desorden, borrones o partes incompletas.", "Trabajo descuidado e incompleto."],
  puntualidad: ["Entrega", "Entrega completo en la fecha indicada.", "Entrega completo con un día de atraso.", "Entrega incompleto o con varios días de atraso.", "No entrega o entrega muy tarde."],
  equipo: ["Trabajo en equipo", "Cumple su rol, ayuda a los demás y aporta ideas.", "Cumple su rol y colabora casi siempre.", "Participa poco y necesita que le recuerden sus tareas.", "No participa ni cumple su parte."],
  respeto: ["Respeto y escucha", "Escucha con atención, respeta turnos y opiniones.", "Casi siempre escucha y respeta los turnos.", "Interrumpe o se distrae con frecuencia.", "No respeta turnos ni opiniones."],
  participacion: ["Participación", "Participa por iniciativa propia con aportes valiosos sobre {t}.", "Participa con frecuencia y aportes adecuados.", "Participa solo cuando se le pide.", "No participa."],
  responsabilidad: ["Responsabilidad", "Trae sus materiales y termina siempre sus tareas.", "Casi siempre trae materiales y termina.", "A menudo olvida materiales o deja tareas sin terminar.", "No trae materiales ni termina las tareas."],
  argumentos: ["Argumentos y evidencias", "Argumentos sólidos sobre {t}, apoyados en datos y ejemplos.", "Argumentos claros con algunas evidencias.", "Argumentos débiles y con pocas evidencias.", "Opina sin argumentos."],
  replica: ["Respuesta a otras ideas", "Responde con respeto y razones a lo que dicen los demás.", "Responde casi siempre con razones.", "Responde sin explicar sus razones.", "No responde o lo hace con irrespeto."],
  creatividad: ["Creatividad", "Propuesta original que mejora la comprensión de {t}.", "Tiene ideas propias interesantes.", "Aporta poco de propio.", "Copia un modelo sin cambios."],
  elaboracion: ["Elaboración", "Bien construido, resistente y con detalles cuidados.", "Bien construido, con pequeños detalles por mejorar.", "Construcción débil o incompleta.", "No está terminado."],
  utilidad: ["Producto final", "Cumple por completo el propósito y resuelve lo planteado sobre {t}.", "Cumple el propósito en su mayor parte.", "Cumple el propósito solo en parte.", "No cumple el propósito."],
  planificacion: ["Planificación", "Plan claro, con tareas, responsables y fechas que se cumplen.", "Plan claro que se cumple casi por completo.", "Plan incompleto o poco seguido.", "Trabaja sin plan."],
  conceptos: ["Ideas principales", "Están todas las ideas clave de {t}, bien escogidas.", "Están la mayoría de las ideas clave.", "Faltan ideas importantes o sobran detalles.", "No identifica las ideas principales."],
  relaciones: ["Relaciones entre ideas", "Jerarquía y conectores correctos en todo el esquema.", "Relaciones correctas con pocos errores.", "Varias relaciones confusas.", "Las ideas aparecen sueltas."],
  diseno: ["Diseño visual", "Letra legible, imágenes pertinentes y buena distribución.", "Se lee bien; la distribución puede mejorar.", "Cuesta leerlo o las imágenes no ayudan.", "No se puede leer ni entender."],
  mensaje: ["Mensaje", "El mensaje sobre {t} se entiende de inmediato y convence.", "El mensaje se entiende bien.", "El mensaje es poco claro.", "No se identifica un mensaje."],
  completo: ["Actividades completas", "Tiene todas las clases, fechas y tareas.", "Faltan una o dos actividades.", "Faltan varias actividades.", "Falta la mayor parte."],
  correcciones: ["Correcciones", "Corrige todos los errores señalados.", "Corrige la mayoría de los errores.", "Corrige muy pocos errores.", "No corrige."],
  seleccion: ["Selección de trabajos", "Incluye todas las evidencias pedidas y muestran su avance en {t}.", "Incluye casi todas las evidencias.", "Faltan varias evidencias.", "Casi no hay evidencias."],
  reflexion: ["Reflexión personal", "Explica qué aprendió, qué le costó y cómo mejorará.", "Explica qué aprendió con algún ejemplo.", "Reflexión muy general.", "No reflexiona."],
  audio: ["Audio e imagen", "Sonido e imagen claros; la edición ayuda a seguir el tema.", "Sonido e imagen claros con pequeños fallos.", "Fallos que dificultan seguir el video.", "No se ve o no se escucha."],
  actuacion: ["Interpretación", "Voz, gestos y movimiento expresan muy bien el personaje.", "Interpreta bien, con algunos momentos de duda.", "Poca expresión; olvida partes.", "No interpreta su papel."],
  fluidez: ["Fluidez", "Lee de corrido, a buen ritmo y sin tropiezos.", "Lee bien con pocas pausas.", "Lee despacio y se detiene a menudo.", "Lee palabra por palabra."],
  pronunciacion: ["Pronunciación y entonación", "Pronuncia bien y respeta los signos de puntuación.", "Comete pocos errores de pronunciación o entonación.", "Varios errores; entonación plana.", "La lectura no se entiende."],
  comprension: ["Comprensión", "Explica lo que entendió y lo relaciona con su experiencia.", "Explica las ideas principales.", "Recuerda solo detalles sueltos.", "No logra explicar lo leído."],
  datos: ["Comprensión del problema", "Identifica los datos y lo que se pide en todos los problemas.", "Identifica casi todos los datos.", "Confunde datos o lo que se pide.", "No comprende el problema."],
  procedimiento: ["Procedimiento", "Sigue un procedimiento correcto, ordenado y completo.", "Procedimiento correcto con pequeños errores.", "Procedimiento incompleto o con errores importantes.", "No presenta procedimiento."],
  resultado: ["Resultado", "Todos los resultados son correctos y los comprueba.", "La mayoría de los resultados son correctos.", "Pocos resultados correctos.", "Ningún resultado correcto."],
  hipotesis: ["Pregunta e hipótesis", "Plantea una pregunta y una hipótesis claras sobre {t}.", "La hipótesis es clara pero poco justificada.", "La hipótesis es confusa.", "No plantea hipótesis."],
  seguridad: ["Seguridad y materiales", "Cumple las normas y cuida materiales y espacio.", "Cumple casi todas las normas.", "Necesita que le recuerden las normas.", "No cumple las normas."],
  conclusiones: ["Conclusiones", "Conclusiones claras, apoyadas en lo observado.", "Conclusiones correctas con poco apoyo.", "Conclusiones confusas.", "No presenta conclusiones."],
  tecnica: ["Ejecución técnica", "Ejecuta los movimientos o la técnica con control y precisión.", "Ejecuta bien con pequeños errores.", "Ejecuta con dificultad.", "No logra ejecutar."],
  reglas: ["Reglas del juego", "Conoce y respeta todas las reglas y el juego limpio.", "Casi siempre respeta las reglas.", "Olvida reglas con frecuencia.", "No respeta las reglas."],
  esfuerzo: ["Actitud y esfuerzo", "Se esfuerza, persevera y anima a los demás.", "Muestra buena disposición.", "Se esfuerza poco.", "No muestra interés."],
  tecnicaArte: ["Técnica y materiales", "Aplica la técnica con dominio y usa bien los materiales.", "Aplica la técnica correctamente.", "Aplica la técnica con dificultad.", "No aplica la técnica pedida."],
  tesis: ["Idea central", "Plantea una idea central clara sobre {t} y la sostiene.", "La idea central es clara.", "La idea central es vaga.", "No hay idea central."],
  funcionamiento: ["Funcionamiento", "Funciona sin errores y cumple todo lo pedido.", "Funciona con pequeños errores.", "Funciona solo en parte.", "No funciona."],
  herramientas: ["Uso de las herramientas", "Usa las herramientas correctas y organiza bien sus archivos.", "Usa las herramientas con poca ayuda.", "Necesita ayuda constante.", "No logra usar las herramientas."]
};

const TIPOS_RUB = {
  "Exposición oral": ["dominio", "organizacion", "claridad", "recursos", "tiempo"],
  "Trabajo escrito o informe": ["contenido", "organizacion", "redaccion", "fuentes", "presentacion", "puntualidad"],
  "Investigación": ["contenido", "fuentes", "organizacion", "conclusiones", "redaccion"],
  "Ensayo o redacción": ["tesis", "argumentos", "organizacion", "redaccion", "puntualidad"],
  "Proyecto": ["planificacion", "contenido", "utilidad", "creatividad", "equipo", "claridad"],
  "Trabajo en equipo": ["equipo", "responsabilidad", "respeto", "planificacion", "utilidad"],
  "Participación en clase": ["participacion", "respeto", "responsabilidad", "dominio"],
  "Debate": ["dominio", "argumentos", "replica", "claridad", "respeto"],
  "Maqueta o prototipo": ["contenido", "elaboracion", "creatividad", "dominio", "puntualidad"],
  "Mapa conceptual u organizador gráfico": ["conceptos", "relaciones", "diseno", "redaccion"],
  "Afiche o mural": ["mensaje", "contenido", "diseno", "creatividad", "redaccion"],
  "Cuaderno": ["completo", "presentacion", "correcciones", "redaccion"],
  "Portafolio": ["seleccion", "organizacion", "reflexion", "presentacion", "puntualidad"],
  "Video o presentación multimedia": ["contenido", "organizacion", "audio", "creatividad", "tiempo"],
  "Dramatización": ["contenido", "actuacion", "claridad", "creatividad", "equipo"],
  "Lectura oral": ["fluidez", "pronunciacion", "comprension", "esfuerzo"],
  "Resolución de problemas": ["datos", "procedimiento", "resultado", "presentacion"],
  "Experimento o laboratorio": ["hipotesis", "procedimiento", "seguridad", "conclusiones", "equipo"],
  "Actividad física o deportiva": ["tecnica", "reglas", "equipo", "esfuerzo"],
  "Trabajo artístico": ["tecnicaArte", "creatividad", "presentacion", "esfuerzo"],
  "Práctica de computadora o programación": ["funcionamiento", "procedimiento", "herramientas", "puntualidad"],
  "Rúbrica en blanco (la escribo yo)": []
};

const criterioVacio = () => ({ nombre: "", niveles: NIVELES.map(() => "") });
function rubricaDe(tipo, tema) {
  const t = tema.trim() ? `«${tema.trim()}»` : "el tema";
  const l = TIPOS_RUB[tipo].map(k => { const [nombre, ...niveles] = CRITERIOS_RUB[k]; return { nombre, niveles: niveles.map(x => x.replaceAll("{t}", () => t)) }; });
  return l.length ? l : Array.from({ length: 4 }, criterioVacio);
}
const listaRub = () => db.rubricas ||= [];
const totalRub = r => r.criterios.length * NIVELES[0][1];
const INDICACION_RUB = "Marque en cada criterio el nivel alcanzado y anote los puntos.";
const DATOS_RUB = [["titulo", "Título de la rúbrica"], ["materia", "Materia"], ["grado", "Grado y grupo"], ["tema", "Tema o actividad"], ["docentes", "Docente(s)"], ["centro", "Nombre del colegio"], ["region", "Región educativa"], ["trimestre", "Trimestre"], ["fecha", "Fecha"]];
const lineasEncabezado = r => ["MINISTERIO DE EDUCACIÓN", `DIRECCIÓN REGIONAL DE EDUCACIÓN DE ${regionDe(r)}`, `Centro educativo: ${limpio(r.centro) || "____________________"}`];
const datosRubrica = r => [["Materia", r.materia], ["Grado", r.grado], ["Docente(s)", r.docentes], ["Trimestre", r.trimestre], ["Fecha", r.fecha], ["Tema", r.tema]];
const cabezaRubrica = ["CRITERIOS", ...NIVELES.map(([n, v]) => `${n.toUpperCase()} (${v})`), "PUNTOS"];
const ANCHOS_RUB = [16, 19, 19, 19, 19, 8];

function rubricaHTML(r) {
  const ln = (s, w) => `<span class="ln" style="min-width:${w}em">${esc(s)}</span>`;
  return `<table class="marco"><thead><tr><td></td></tr></thead><tbody><tr><td>
    <h3>${lineasEncabezado(r).map(esc).join("<br>")}<br>${esc(r.titulo.toUpperCase())}</h3>
    <p><b>${datosRubrica(r).map(([t, v]) => `${t}: ${ln(v, 8)}`).join(" &ensp;")}</b></p>
    <p><b>Estudiante(s): ${ln("", 30)}</b></p><p>${INDICACION_RUB}</p>
    <table><colgroup>${ANCHOS_RUB.map(a => `<col style="width:${a}%">`).join("")}</colgroup>
    <thead><tr>${cabezaRubrica.map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${r.criterios.map(c => `<tr><td><b>${esc(c.nombre)}</b></td>${c.niveles.map(x => `<td class="tx">${esc(x)}</td>`).join("")}<td></td></tr>`).join("")}
    <tr><th class="iz" colspan="5">TOTAL (máximo ${totalRub(r)} puntos)</th><td></td></tr></tbody></table>
    <p><b>Observaciones</b>: ${ln(r.observaciones, 60)}</p>
    <p class="firmas"><b class="fir">____________________<br>Firma del docente</b><b class="fir">____________________<br>Firma del estudiante</b><b class="fir">____________________<br>Firma del acudiente</b></p>
    </td></tr></tbody><tfoot><tr><td></td></tr></tfoot></table>`;
}

// Word en hoja carta horizontal, con la tabla editable.
async function wordRubrica(r) {
  const F = '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>';
  const R = (t, o = {}) => `<w:r><w:rPr>${F}${o.b ? "<w:b/>" : ""}<w:sz w:val="${o.sz || 20}"/><w:szCs w:val="${o.sz || 20}"/></w:rPr>${String(t ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").split("\n").map(y => `<w:t xml:space="preserve">${esc(y)}</w:t>`).join("<w:br/>")}</w:r>`;
  const P = (x, o = {}) => `<w:p><w:pPr><w:spacing w:before="${o.antes || 0}" w:after="${o.tras || 0}"/>${o.c ? '<w:jc w:val="center"/>' : ""}</w:pPr>${x}</w:p>`;
  const anchos = ANCHOS_RUB.map(a => Math.round(14400 * a / 100)), total = anchos.reduce((a, b) => a + b, 0);
  const borde = "<w:tblBorders>" + ["top", "left", "bottom", "right", "insideH", "insideV"].map(b => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`).join("") + "</w:tblBorders>";
  const celda = (xml, ancho, span) => `<w:tc><w:tcPr><w:tcW w:w="${ancho}" w:type="dxa"/>${span ? `<w:gridSpan w:val="${span}"/>` : ""}</w:tcPr>${xml}</w:tc>`;
  const fila = (celdas, cab) => `<w:tr><w:trPr><w:cantSplit/>${cab ? "<w:tblHeader/>" : ""}</w:trPr>${celdas}</w:tr>`;
  const tabla = `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/>${borde}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${anchos.map(a => `<w:gridCol w:w="${a}"/>`).join("")}</w:tblGrid>`
    + fila(cabezaRubrica.map((c, i) => celda(P(R(c, { b: 1, sz: 18 }), { c: 1 }), anchos[i])).join(""), true)
    + r.criterios.map(c => fila(celda(P(R(c.nombre, { b: 1 })), anchos[0]) + c.niveles.map((x, i) => celda(P(R(x)), anchos[i + 1])).join("") + celda(P(""), anchos[5]))).join("")
    + fila(celda(P(R(`TOTAL (máximo ${totalRub(r)} puntos)`, { b: 1 })), total - anchos[5], 5) + celda(P(""), anchos[5]))
    + "</w:tbl>";
  const cuerpo = [...lineasEncabezado(r), r.titulo.toUpperCase()].map(t => P(R(t, { b: 1, sz: 22 }), { c: 1 })).join("")
    + P(datosRubrica(r).map(([t, v]) => R(`${t}: `, { b: 1 }) + R(`${limpio(v) || "______________"}    `)).join(""), { antes: 160 })
    + P(R("Estudiante(s): ", { b: 1 }) + R("_".repeat(70)), { antes: 120 }) + P(R(INDICACION_RUB), { antes: 80, tras: 120 }) + tabla
    + P(R("Observaciones: ", { b: 1 }) + R(limpio(r.observaciones) || "_".repeat(100)), { antes: 160 })
    + P(["Firma del docente", "Firma del estudiante", "Firma del acudiente"].map(f => R(`${f}: __________________      `, { b: 1 })).join(""), { antes: 480 });
  const zip = await JSZip.loadAsync(PLANTILLAS.semanal, { base64: true }), ruta = "word/document.xml", s = await zip.file(ruta).async("string");
  const sect = s.match(/<w:sectPr(?![\s\S]*<w:sectPr)[\s\S]*?<\/w:sectPr>/)[0]
    .replace(/<w:pgSz[^>]*>/, '<w:pgSz w:w="15840" w:h="12240" w:orient="landscape"/>')
    .replace(/<w:pgMar[^>]*>/, '<w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="400" w:footer="400" w:gutter="0"/>');
  zip.file(ruta, s.slice(0, s.indexOf("<w:body>") + 8) + cuerpo + sect + "</w:body></w:document>");
  return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

/* ---------- Pantallas ---------- */
function generadorRubricas() {
  const previo = listaRub().at(-1) || db.planes.at(-1) || {}, hoy = new Date().toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
  app.innerHTML = `<a href="#/" class="mute">← Inicio</a>
  <h1>Generador de Rúbricas</h1><p class="mute">Elige el tipo de actividad. Luego puedes cambiar cualquier texto aquí o en Word. Lo que generes se guarda en este navegador.</p>
  <form class="panel form" id="rub">
    ${field("Actividad a evaluar", `<select name="tipo">${opciones(Object.keys(TIPOS_RUB))}</select>`)}
    ${field("Grado", `<select name="grado">${opciones(GRADOS, GRADOS.includes(previo.grado) ? previo.grado : "7°")}</select>`)}
    ${field("Grupo", `<select name="grupo">${opciones(["", ..."ABCDEFGHIJKL"], previo.grupo || "")}</select>`)}
    ${field("Materia", `<input name="materia" list="listaMaterias" autocomplete="off" required><datalist id="listaMaterias"></datalist>`)}
    ${field("Tema o actividad (opcional)", `<input name="tema" list="listaTemasRub" autocomplete="off"><datalist id="listaTemasRub"></datalist>`)}
    ${field("Trimestre", `<select name="trimestre">${opciones(TRIMESTRES)}</select>`)}
    ${field("Fecha", `<input name="fecha" value="${esc(hoy)}">`)}
    ${field("Docente(s)", `<input name="docentes" value="${esc(previo.docentes)}">`)}
    ${field("Región educativa", `<select name="region">${opcionesRegion(previo.region)}</select>`)}
    ${field("Nombre del colegio", `<input name="centro" value="${esc(previo.centro)}">`)}
    <button class="primary">⚡ Crear rúbrica</button>
  </form>
  <h2>// Mis rúbricas</h2><div class="grid">${[...listaRub()].reverse().map(r => `<a class="card" href="#/rubricas/${esc(r.id)}"><span class="tag">${esc(r.actividad)}</span><h3>${esc(r.titulo)}</h3><span class="mute">${esc(r.materia)} · ${esc(r.grado)} · ${r.criterios.length} criterios</span></a>`).join("") || '<p class="mute">Aún no has creado rúbricas.</p>'}</div>`;
  const f = document.getElementById("rub"), el = f.elements;
  // La materia y el tema sugieren lo que hay en los programas, pero se puede escribir cualquier otro.
  const temas = () => { const m = buscarPrograma(el.materia.value, el.grado.value); document.getElementById("listaTemasRub").innerHTML = m ? temasDe_(m).map(t => `<option value="${esc(t.tema)}"></option>`).join("") : ""; };
  const materias = () => { document.getElementById("listaMaterias").innerHTML = [...new Set(programasDe(el.grado.value).map(m => m.materia))].map(m => `<option value="${esc(m)}"></option>`).join(""); temas(); };
  el.grado.onchange = materias; el.materia.oninput = temas; materias();
  f.onsubmit = e => {
    e.preventDefault();
    const { tipo, grado, grupo, ...v } = formData(f);
    const blanca = !TIPOS_RUB[tipo].length;
    const r = { id: uid(), ...v, actividad: blanca ? "Personalizada" : tipo, titulo: blanca ? "Rúbrica de evaluación" : `Rúbrica de evaluación: ${tipo}`,
      grado: grupo ? `${grado} "${grupo}"` : grado, criterios: rubricaDe(tipo, v.tema), observaciones: "" };
    listaRub().push(r); save(); location.hash = `#/rubricas/${r.id}`;
  };
}

function editorRubrica(r) {
  app.innerHTML = `<a href="#/rubricas" class="mute">← Generador de Rúbricas</a>
  <h1>${esc(r.titulo)}</h1><p class="mute">${esc(r.materia)} · ${esc(r.grado)} · los cambios se guardan solos</p>
  <div class="row"><button class="primary" id="docx">⬇ Descargar Word</button><button id="pdf">🖨 Imprimir / PDF</button><button id="copia">⧉ Duplicar</button><button class="danger" id="del">Eliminar</button></div>
  <div class="panel form">${DATOS_RUB.map(([k, l]) => field(l, k === "region" ? `<select data-r="region">${opcionesRegion(r.region)}</select>` : `<input data-r="${k}" value="${esc(r[k])}">`)).join("")}</div>
  <h2>// Criterios · total ${totalRub(r)} puntos</h2>
  ${r.criterios.map((c, i) => `<div class="card session"><div class="row"><b>Criterio ${i + 1}</b><button class="danger" data-quitar="${i}">Quitar</button></div>
    ${field("Nombre del criterio", `<input data-c="${i}" value="${esc(c.nombre)}">`)}
    <div class="niveles">${NIVELES.map(([n, v], j) => field(`${n} (${v})`, `<textarea data-c="${i}" data-n="${j}">${esc(c.niveles[j])}</textarea>`)).join("")}</div></div>`).join("")}
  <div class="row"><button id="mas">+ Agregar criterio</button><select id="banco" style="width:auto" aria-label="Agregar un criterio ya escrito"><option value="">o agrega uno ya escrito…</option>${Object.entries(CRITERIOS_RUB).map(([k, c]) => `<option value="${k}">${esc(c[0])}</option>`).join("")}</select></div>
  <div class="panel">${field("Observaciones", `<textarea data-r="observaciones">${esc(r.observaciones)}</textarea>`)}</div>`;
  const id = x => document.getElementById(x), redibuja = () => { const y = scrollY; save(); editorRubrica(r); scrollTo(0, y); };
  app.querySelectorAll("[data-r]").forEach(x => x.oninput = () => { r[x.dataset.r] = x.value; save(); });
  app.querySelectorAll("[data-c]").forEach(x => x.oninput = () => { const c = r.criterios[x.dataset.c]; if (x.dataset.n === undefined) c.nombre = x.value; else c.niveles[x.dataset.n] = x.value; save(); });
  app.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => { if (confirm("¿Quitar este criterio?")) { r.criterios.splice(+b.dataset.quitar, 1); redibuja(); } });
  id("mas").onclick = () => { r.criterios.push(criterioVacio()); redibuja(); };
  id("banco").onchange = e => {
    if (!e.target.value) return;
    const [nombre, ...niveles] = CRITERIOS_RUB[e.target.value], t = r.tema.trim() ? `«${r.tema.trim()}»` : "el tema";
    r.criterios.push({ nombre, niveles: niveles.map(x => x.replaceAll("{t}", () => t)) }); redibuja();
  };
  const nombre = () => r.titulo.replace(/[\\/:]/g, " ") + " " + r.materia;
  id("docx").onclick = async () => { try { download(nombre() + ".docx", await wordRubrica(r)); } catch (e) { console.error(e); alert("No se pudo crear el Word."); } };
  id("pdf").onclick = () => imprimirPDF("rubrica", r, r, nombre());
  id("copia").onclick = () => { const n = { ...structuredClone(r), id: uid(), titulo: r.titulo + " (copia)" }; listaRub().push(n); save(); location.hash = `#/rubricas/${n.id}`; };
  id("del").onclick = () => { if (!confirm("¿Eliminar esta rúbrica?")) return; db.rubricas = listaRub().filter(x => x !== r); save(); location.hash = "#/rubricas"; };
}
