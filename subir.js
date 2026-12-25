// Página del administrador: PDF -> revisión -> catalogo.js publicado en GitHub (o descargado).
const $ = id => document.getElementById(id);
const COLS = [["conceptual", "Contenidos conceptuales"], ["procedimental", "Procedimentales"], ["actitudinal", "Actitudinales"], ["indicadores", "Indicadores de logro"], ["actividades", "Actividades de evaluación"]];
let catalogo = typeof CATALOGO === "undefined" ? [] : CATALOGO, borradores = [], quitar = [];

const clave = m => [m.materia, m.grado, m.bachiller].map(x => simple(x || "")).join("|");
const esMedia = m => parseInt(m.grado) >= 10;
const lineas = s => s.split("\n").map(x => x.trim()).filter(Boolean);

// Competencias sugeridas según la materia. Se pueden cambiar al revisar.
const SUGERIDAS = [[/ESPANOL|INGLES|FRANCES|LENGUA|LITERATURA/, ["Comunicativa"]], [/MATEMATICA|ESTADISTICA|CALCULO|CONTABILIDAD/, ["Razonamiento lógico-matemático"]],
  [/CIENCIAS NATURALES|BIOLOGIA|QUIMICA|FISICA(?!.*EDUC)|AGRO|AMBIENT/, ["Conocimiento e interacción con el mundo físico"]], [/SOCIALES|HISTORIA|GEOGRAFIA|CIVICA|RELIGION|FILOSOFIA|TURISMO|ETICA/, ["Social y ciudadana"]],
  [/ARTE|ARTISTICA|MUSICA/, ["Cultural y artística"]], [/TECNOLOG|INFORMATIC|PROGRAMACION|COMPUTADOR|REDES|BASES? DE DATOS/, ["Tratamiento de la información y competencia digital", "Informática"]], [/COMERCI|EMPRE|FAMILIA/, ["Emprendimiento"]], [/EDUCACION FISICA|DEPORT/, ["Autonomía e iniciativa personal"]]];
function sugerir(materia) {
  const u = simple(materia), l = (/EDUCACION FISICA/.test(u) ? SUGERIDAS.slice(-1) : SUGERIDAS).filter(([r]) => r.test(u)).flatMap(([, c]) => c);
  return [...new Set([...l, "Aprender a aprender"])];
}

$("pdfs").onchange = async e => {
  const archivos = [...e.target.files], avisos = [];
  for (const a of archivos) {
    try {
      const r = await leerPrograma(new Uint8Array(await a.arrayBuffer()), (n, t) => $("estadoPdf").textContent = `Leyendo ${a.name}: página ${n} de ${t}…`);
      if (!r.length) avisos.push(`${a.name}: no encontré áreas con la tabla de contenidos del formato MEDUCA.`);
      r.forEach(p => borradores.push({ materia: p.materia, grado: p.grado, horas: p.horas, bachiller: p.bachiller, programa: a.name.replace(/\.pdf$/i, ""), competencias: sugerir(p.materia), areas: p.areas }));
    } catch (x) {
      console.error(x);
      avisos.push(`${a.name}: ` + (x.message === "ESCANEADO" ? "es una imagen escaneada, sin texto que leer. Busca la versión digital del programa." : "no se pudo leer el PDF."));
    }
  }
  e.target.value = "";
  $("estadoPdf").innerHTML = avisos.length ? `<span class="aviso">${avisos.map(esc).join("<br>")}</span>` : `<span class="bien">Listo: revisa lo que se leyó antes de publicar.</span>`;
  pintar();
};

const vaciosArea = a => vacios({ areas: [a] });
const rotulo = a => `${esc(a.area)} · ${a.temas.length} ${a.temas.length === 1 ? "tema" : "temas"}` + (vaciosArea(a) ? ` · <span class="aviso">${vaciosArea(a)} sin llenar</span>` : "");
const vacios = p => p.areas.reduce((n, a) => n + (a.objetivos.trim() ? 0 : 1) + a.temas.reduce((k, t) => k + ["tema", ...COLS.map(c => c[0])].filter(c => !(t[c] || "").trim()).length, 0), 0);
// Áreas numeradas que no aparecieron: señal de que algo del PDF no se pudo leer.
function saltos(p) {
  const n = p.areas.map(a => +(a.area.match(/^Área (\d+)/)?.[1] || 0)).filter(Boolean), falta = [];
  for (let i = 1; i < Math.max(0, ...n); i++) if (!n.includes(i)) falta.push(i);
  return falta;
}
function resumen(p) {
  const temas = p.areas.reduce((n, a) => n + a.temas.length, 0), v = vacios(p), f = saltos(p);
  return `${p.areas.length} áreas · ${temas} temas` + (v ? ` · <span class="aviso">${v} ${v === 1 ? "casilla vacía" : "casillas vacías"}</span>` : ' · <span class="bien">completo</span>') + (f.length ? ` · <span class="aviso">falta el área ${f.join(", ")}: compárala con el PDF</span>` : "");
}

function pintar(abierto) {
  $("borradores").innerHTML = borradores.map((p, i) => `<div class="panel" style="margin-bottom:14px" data-p="${i}">
    <div class="form">${field("Materia", `<input data-c="materia" value="${esc(p.materia)}" class="${p.materia ? "" : "vacio"}">`)}
      ${field("Grado", `<select data-c="grado" class="${p.grado ? "" : "vacio"}"><option value="">Elige…</option>${opciones(GRADOS, p.grado)}</select>`)}
      <label class="f" ${esMedia(p) ? "" : "hidden"}>Bachiller en (si es propio de uno)<input data-c="bachiller" value="${esc(p.bachiller)}"></label>
      ${field("Horas semanales", `<input data-c="horas" type="number" min="1" max="40" value="${esc(p.horas)}">`)}</div>
    <fieldset style="margin-top:12px"><legend>Competencias (sugeridas; confírmalas con el programa)</legend>${COMPETENCIAS.map(c => `<label><input type="checkbox" data-comp="${esc(c)}" ${p.competencias.includes(c) ? "checked" : ""}> ${esc(c)}</label>`).join("")}</fieldset>
    <p class="mute" data-resumen>${resumen(p)}</p>
    ${p.areas.map((a, j) => `<details data-a="${j}" ${abierto === `${i}.${j}` ? "open" : ""}><summary>${rotulo(a)}</summary><div></div></details>`).join("")}
    <div class="row"><button data-nueva>+ Agregar área</button><button class="danger" data-descartar>Descartar este programa</button></div></div>`).join("") || '<p class="mute">Aún no has elegido un PDF. <button id="manual">Escribir un programa a mano</button></p>';
  if ($("manual")) $("manual").onclick = () => { borradores.push({ materia: "", grado: "", horas: "", bachiller: "", programa: "", competencias: ["Aprender a aprender"], areas: [nuevaArea(1)] }); pintar(); };
  document.querySelectorAll("[data-p]").forEach(caja => {
    const i = +caja.dataset.p, p = borradores[i];
    const alDia = () => { caja.querySelector("[data-resumen]").innerHTML = resumen(p); caja.querySelectorAll("[data-a]").forEach(d => d.firstElementChild.innerHTML = rotulo(p.areas[+d.dataset.a])); botones(); };
    caja.querySelectorAll("[data-c]").forEach(el => el.oninput = () => {
      p[el.dataset.c] = el.value.trim(); el.classList.toggle("vacio", !el.value && el.dataset.c !== "bachiller" && el.dataset.c !== "horas");
      if (el.dataset.c === "grado") caja.querySelector("[data-c=bachiller]").closest("label").hidden = !esMedia(p);
      botones();
    });
    caja.querySelector("[data-c=materia]").onchange = () => { p.competencias = sugerir(p.materia); caja.querySelectorAll("[data-comp]").forEach(c => c.checked = p.competencias.includes(c.dataset.comp)); };
    caja.querySelectorAll("[data-comp]").forEach(el => el.onchange = () => { p.competencias = [...caja.querySelectorAll("[data-comp]:checked")].map(x => x.dataset.comp); botones(); });
    caja.querySelector("[data-descartar]").onclick = () => { if (confirm("¿Descartar este programa? No se publicará.")) { borradores.splice(i, 1); pintar(); } };
    caja.querySelector("[data-nueva]").onclick = () => { p.areas.push(nuevaArea(p.areas.length + 1)); pintar(`${i}.${p.areas.length - 1}`); };
    caja.querySelectorAll("[data-a]").forEach(det => {
      const pintarSi = () => { if (det.open && !det.lastElementChild.innerHTML) pintarArea(det, p, +det.dataset.a, alDia, i); };
      det.ontoggle = pintarSi; pintarSi();
    });
  });
  botones();
}
const temaVacio = () => ({ tema: "", conceptual: "", procedimental: "", actitudinal: "", indicadores: "", actividades: "", obj: [] });
const nuevaArea = n => ({ area: `Área ${n}. `, objetivos: "", temas: [temaVacio()] });

function pintarArea(det, p, j, alDia, i) {
  const a = p.areas[j], caja = det.lastElementChild, objetivos = lineas(a.objetivos);
  const txt = (k, v) => `<textarea data-k="${k}" class="${String(v).trim() ? "" : "vacio"}">${esc(v)}</textarea>`;
  caja.innerHTML = field("Área", `<input data-k="area" value="${esc(a.area)}">`) + field("Objetivos de aprendizaje (uno por línea)", txt("objetivos", a.objetivos))
    + a.temas.map((t, n) => `<div class="card session" style="margin-top:12px"><div class="row"><b>${esc(t.tema) || "Tema nuevo"}</b><button class="danger" data-borrar="${n}">Quitar</button></div>
      ${field("Tema", txt(`${n}.tema`, t.tema).replace("<textarea", '<textarea style="min-height:44px"'))}
      <fieldset class="temas-obj"><legend>Objetivos que corresponden a este tema</legend>${objetivos.map((o, x) => `<label><input type="checkbox" data-obj="${n}.${x}" ${(t.obj || []).includes(x) ? "checked" : ""}> ${esc(o)}</label>`).join("") || "Escribe primero los objetivos del área."}</fieldset>
      ${COLS.map(([k, l]) => field(l, txt(`${n}.${k}`, t[k]))).join("")}</div>`).join("")
    + `<div class="row"><button data-tema>+ Agregar tema</button><button class="danger" data-area>Quitar esta área</button></div>`;
  caja.querySelectorAll("[data-k]").forEach(el => el.oninput = () => {
    const [n, k] = el.dataset.k.split(".");
    if (k) a.temas[n][k] = el.value; else a[n] = el.value;
    if (el.tagName === "TEXTAREA") el.classList.toggle("vacio", !el.value.trim());
    alDia();
  });
  // Al cambiar los objetivos cambian sus posiciones: se vuelven a relacionar con los temas.
  caja.querySelector('[data-k="objetivos"]').onchange = () => { a.temas.forEach(t => t.obj = objetivosDelTema(lineas(a.objetivos), t)); pintarArea(det, p, j, alDia, i); };
  caja.querySelectorAll("[data-obj]").forEach(el => el.onchange = () => {
    const n = el.dataset.obj.split(".")[0];
    a.temas[n].obj = [...caja.querySelectorAll(`[data-obj^="${n}."]:checked`)].map(x => +x.dataset.obj.split(".")[1]);
  });
  caja.querySelectorAll("[data-borrar]").forEach(b => b.onclick = () => { if (confirm("¿Quitar este tema?")) { a.temas.splice(+b.dataset.borrar, 1); pintarArea(det, p, j, alDia, i); alDia(); } });
  caja.querySelector("[data-tema]").onclick = () => { a.temas.push(temaVacio()); pintarArea(det, p, j, alDia, i); alDia(); };
  caja.querySelector("[data-area]").onclick = () => { if (confirm("¿Quitar el área y todos sus temas?")) { p.areas.splice(j, 1); pintar(); } };
}

function pintarPublicados() {
  const orden = [...catalogo].sort((a, b) => GRADOS.indexOf(a.grado) - GRADOS.indexOf(b.grado) || a.materia.localeCompare(b.materia, "es"));
  $("publicados").innerHTML = orden.map(m => { const c = clave(m), fuera = quitar.includes(c); return `<div class="card"><span class="tag">${esc(m.grado)}</span><h3>${esc(m.materia)}</h3><span class="mute">${m.bachiller ? esc(m.bachiller) + " · " : ""}${m.areas.reduce((n, a) => n + a.temas.length, 0)} temas</span>
    <div class="row"><button data-editar="${esc(c)}">Editar</button><button class="danger" data-fuera="${esc(c)}">${fuera ? "No quitar" : "Quitar"}</button></div>${fuera ? '<span class="aviso">Se quitará al publicar</span>' : ""}</div>`; }).join("") || '<p class="mute">Aún no hay programas.</p>';
  document.querySelectorAll("[data-editar]").forEach(b => b.onclick = () => {
    const m = structuredClone(catalogo.find(x => clave(x) === b.dataset.editar));
    m.areas.forEach(a => a.temas.forEach(t => t.obj ||= lineas(a.objetivos).map((_, i) => i)));
    borradores.push({ bachiller: "", ...m, original: clave(m) }); pintar(); $("borradores").lastElementChild.scrollIntoView();
  });
  document.querySelectorAll("[data-fuera]").forEach(b => b.onclick = () => { const c = b.dataset.fuera; quitar = quitar.includes(c) ? quitar.filter(x => x !== c) : [...quitar, c]; pintarPublicados(); botones(); });
}

// Quita lo que solo sirve en esta página y los temas o áreas sin nombre.
function limpiar({ original, ...p }) {
  return { ...p, bachiller: esMedia(p) ? p.bachiller : "", areas: p.areas.map(a => ({ area: a.area.trim(), objetivos: lineas(a.objetivos).join("\n"),
    temas: a.temas.filter(t => t.tema.trim()).map(t => ({ ...t, tema: lineas(t.tema).join(" "), ...Object.fromEntries(COLS.map(([k]) => [k, lineas(t[k] || "").join("\n")])) })) })).filter(a => a.temas.length) };
}
function mezclar(actual) {
  const nuevos = borradores.map(limpiar), fuera = [...quitar, ...borradores.map(b => b.original).filter(Boolean), ...nuevos.map(clave)];
  return [...actual.filter(m => !fuera.includes(clave(m))), ...nuevos];
}
const aTexto = c => `// Programas cargados. Se actualiza desde subir.html (no hace falta editarlo a mano).\n// "obj": posición, desde 0, de los objetivos del área que corresponden al tema. Sin "obj" se usan todos.\nconst CATALOGO = ${JSON.stringify(c, null, 1)};\n`;
// Lee un catalogo.js como datos, sin ejecutarlo.
function deTexto(s) { const i = s.indexOf("[", s.indexOf("const CATALOGO")); return JSON.parse(s.slice(i, s.lastIndexOf("]") + 1)); }

function problema() {
  if (!borradores.length && !quitar.length) return "No hay cambios que publicar.";
  const p = borradores.find(x => !x.materia || !x.grado);
  if (p) return "Falta la materia o el grado de un programa.";
  if (borradores.some(x => !x.competencias.length)) return "Marca al menos una competencia en cada programa.";
  if (borradores.some(x => !limpiar(x).areas.length)) return "Hay un programa sin temas.";
  const c = borradores.map(clave), rep = borradores[c.findIndex((x, i) => c.indexOf(x) !== i)];
  if (rep) return `${rep.materia} de ${rep.grado} está dos veces en la revisión.`;
}
function confirmar() {
  const v = borradores.reduce((n, p) => n + vacios(p), 0), ya = borradores.filter(b => b.original !== clave(b) && catalogo.some(m => clave(m) === clave(b)));
  return (!v || confirm(`Quedan ${v} casillas vacías y así las verán los docentes. ¿Continuar?`)) && (!ya.length || confirm(`Ya existe: ${ya.map(b => `${b.materia} ${b.grado}`).join(", ")}. ¿Reemplazarlo?`));
}
function botones() {
  const x = problema();
  $("aviso").textContent = x || `${borradores.length} por agregar o actualizar, ${quitar.length} por quitar.`;
  $("enviar").disabled = $("bajar").disabled = !!x;
}

const enPages = location.hostname.endsWith(".github.io");
const usuario = enPages ? location.hostname.split(".")[0] : "", carpeta = location.pathname.split("/").filter(x => x && !/\.html$/.test(x));
$("publicar").innerHTML = `<p id="aviso" class="mute"></p>
  <div class="form">${field("Repositorio de GitHub (usuario/repositorio)", `<input id="repo" placeholder="usuario/repositorio" value="${esc(enPages ? `${usuario}/${carpeta[0] || location.hostname}` : "")}">`)}
    ${field("Rama", '<input id="rama" value="main">')}${field("Clave de GitHub (token)", '<input id="token" type="password" autocomplete="off">')}</div>
  <div class="row"><button class="primary" id="enviar">Publicar para los docentes</button><button id="bajar">Descargar catalogo.js</button></div>
  <p id="resultado" role="status"></p>
  <details><summary>¿Cómo obtengo la clave?</summary><ol class="pasos">
    <li>En GitHub abre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Settings → Developer settings → Fine-grained tokens</a>.</li>
    <li>En <b>Repository access</b> elige solo el repositorio de esta web.</li>
    <li>En <b>Permissions → Repository permissions → Contents</b> elige <b>Read and write</b>.</li>
    <li>Crea la clave y pégala aquí. No se guarda: se borra al cerrar la página. No la compartas.</li></ol>
    <p class="mute">Si tu web no está en GitHub, usa «Descargar catalogo.js» y reemplaza ese archivo en tu hosting.</p></details>`;

const aBase64 = s => { const b = new TextEncoder().encode(s); let r = ""; for (let i = 0; i < b.length; i += 32768) r += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(r); };
async function github(ruta, opciones = {}, tipo = "application/vnd.github+json") {
  const r = await fetch(`https://api.github.com/repos/${$("repo").value.trim()}/${ruta}`, { cache: "no-store", ...opciones, headers: { Accept: tipo, Authorization: `Bearer ${$("token").value.trim()}` } });
  if (!r.ok) throw Object.assign(new Error((await r.text()).slice(0, 200)), { codigo: r.status });
  return tipo.includes("raw") ? r.text() : r.json();
}
$("bajar").onclick = () => {
  if (!confirmar()) return;
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([aTexto(mezclar(catalogo))], { type: "text/javascript" })); a.download = "catalogo.js"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  $("resultado").textContent = "Descargado. Reemplaza catalogo.js en tu web para que los docentes vean los cambios.";
};
$("enviar").onclick = async () => {
  if (!/^[\w.-]+\/[\w.-]+$/.test($("repo").value.trim()) || !$("token").value.trim()) return $("resultado").innerHTML = '<span class="aviso">Escribe el repositorio (usuario/repositorio) y la clave.</span>';
  if (!confirmar()) return;
  const rama = $("rama").value.trim() || "main";
  $("enviar").disabled = true; $("resultado").textContent = "Publicando…";
  try {
    // Parte siempre de lo que hay publicado, para no borrar lo que subió otra persona.
    const lista = await github(`contents/?ref=${encodeURIComponent(rama)}`), f = lista.find(x => x.name === "catalogo.js");
    if (!f) throw Object.assign(new Error(), { codigo: "SIN_ARCHIVO" });
    const nuevo = mezclar(deTexto(await github(`git/blobs/${f.sha}`, {}, "application/vnd.github.raw+json")));
    await github("contents/catalogo.js", { method: "PUT", body: JSON.stringify({ message: "Actualizar programas de estudio", content: aBase64(aTexto(nuevo)), sha: f.sha, branch: rama }) });
    catalogo = nuevo; borradores = []; quitar = []; pintar(); pintarPublicados();
    $("resultado").innerHTML = '<span class="bien">Publicado. En uno o dos minutos los docentes lo verán al abrir o recargar la web.</span>';
  } catch (e) {
    console.error(e);
    const m = { 401: "La clave no es válida o ya venció.", 403: "La clave no tiene permiso para escribir (Contents: Read and write).", 404: "No encontré ese repositorio o rama, o la clave no tiene acceso a él.", 409: "Otra persona publicó al mismo tiempo. Vuelve a pulsar Publicar.", 422: "GitHub rechazó el cambio. Revisa el nombre de la rama.", SIN_ARCHIVO: "En la raíz de ese repositorio no está catalogo.js." }[e.codigo];
    $("resultado").innerHTML = `<span class="aviso">No se publicó. ${esc(m || "Revisa tu conexión e inténtalo de nuevo.")} Lo que revisaste sigue aquí.</span>`;
    botones();
  }
};
addEventListener("beforeunload", e => { if (borradores.length || quitar.length) e.preventDefault(); });
pintar(); pintarPublicados();
