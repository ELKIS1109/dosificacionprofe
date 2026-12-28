// Generador local basado en plantillas pedagógicas. No usa internet ni APIs.
// Cada momento tiene 5 pasos en orden, del primero al último día. {c} es el contenido que toca ese día.
const METODOS = {
  "Aprendizaje basado en proyectos": {
    inicio: ["Presentar un reto real sobre {c} y recoger ideas previas.", "Retomar el reto y definir qué falta saber de {c}.", "Revisar el plan del equipo y relacionarlo con {c}.", "Mostrar un producto de ejemplo que use {c} y comentarlo.", "Repasar {c} y la lista de cotejo antes de presentar."],
    desarrollo: ["Formar equipos, repartir roles e investigar.", "Diseñar el producto del equipo.", "Construir el producto.", "Probar el producto y mejorarlo con sugerencias.", "Presentar el producto al grupo."],
    cierre: ["Anotar qué sabemos y qué falta averiguar.", "Compartir el diseño con otro equipo.", "Registrar en la bitácora un avance y una dificultad.", "Acordar los ajustes finales.", "Autoevaluación y coevaluación del producto."],
    formativa: "Bitácora del proyecto y lista de cotejo."
  },
  "Aula invertida": {
    inicio: ["Resolver dudas del material visto en casa sobre {c}.", "Cuestionario corto sobre lo estudiado de {c}.", "Comparar en parejas los apuntes de {c}.", "Un estudiante explica {c} y el grupo completa.", "Repasar {c} con preguntas preparadas por los estudiantes."],
    desarrollo: ["Resolver en parejas problemas de aplicación.", "Rotar por estaciones: practicar, explicar y crear.", "Analizar un caso en grupo.", "Crear un recurso para explicar el contenido a otros.", "Exponer la solución y defenderla."],
    cierre: ["Ticket de salida: lo que entendí y lo que me cuesta.", "Asignar el material de la próxima clase.", "Corregir los apuntes con lo aprendido.", "Formular una pregunta para el siguiente material.", "Autoevaluar la preparación en casa y el trabajo en clase."],
    formativa: "Cuestionarios cortos y tickets de salida."
  },
  "Indagación": {
    inicio: ["Mostrar una situación sobre {c} y formular preguntas.", "Elegir la pregunta de investigación sobre {c}.", "Revisar qué fuentes o datos hacen falta sobre {c}.", "Comentar los primeros hallazgos sobre {c}.", "Volver a la pregunta inicial y contrastarla con {c}."],
    desarrollo: ["Plantear hipótesis y planear cómo comprobarlas.", "Buscar fuentes confiables y recoger datos.", "Organizar los datos en una tabla o esquema.", "Contrastar los resultados con las hipótesis.", "Comunicar las conclusiones con evidencias."],
    cierre: ["Escribir la hipótesis en el cuaderno.", "Valorar qué fuente fue más confiable y por qué.", "Identificar un dato que falta.", "Debate breve: ¿qué evidencia apoya la conclusión?", "Anotar nuevas preguntas para investigar."],
    formativa: "Registro de indagación y preguntas orales."
  },
  "Instrucción directa": {
    inicio: ["Explicar el objetivo y activar saberes previos sobre {c}.", "Repasar la clase anterior y presentar {c}.", "Tres preguntas orales para introducir {c}.", "Corregir errores frecuentes y conectar con {c}.", "Resumir lo visto y completar con {c}."],
    desarrollo: ["Modelar paso a paso un ejemplo.", "Práctica guiada con verificación frecuente.", "Práctica en parejas con apoyo del docente.", "Práctica independiente y corrección entre pares.", "Ejercicio integrador de todo el tema."],
    cierre: ["Síntesis colectiva en un organizador gráfico.", "Ejercicio de salida para verificar la comprensión.", "Aclarar dudas y anotar los pasos clave.", "Corregir el ejercicio y registrar los errores.", "Repaso final con preguntas de todo el tema."],
    formativa: "Ejercicios de práctica con lista de cotejo."
  }
};
// Pasos adicionales cuando hay más de 5 días de clase, para que ninguno se repita.
const PASOS_EXTRA = {
  inicio: ["Lluvia de ideas: ¿qué recordamos de {c}?", "Comentar un caso cercano sobre {c}.", "Responder en parejas dos preguntas sobre {c}.", "Corregir el trabajo anterior y enlazarlo con {c}.", "Observar una imagen o video corto sobre {c}."],
  desarrollo: ["Elaborar un organizador con las ideas principales.", "Trabajar por turnos en tareas distintas.", "Resolver una guía con apoyo del docente.", "Aplicar lo aprendido a un caso del entorno.", "Revisar y mejorar el trabajo con la lista de cotejo."],
  cierre: ["Escribir en una frase lo más importante de la clase.", "Responder una pregunta de salida.", "Compartir un ejemplo propio con el grupo.", "Intercambiar trabajos y dar una sugerencia.", "Anotar las dudas para la próxima clase."]
};

// Un tema de varias semanas alterna semanas de contenido con estas, que afianzan lo ya visto sin agregar contenido nuevo.
const FASES = {
  "Práctica": {
    inicio: ["Recordar con preguntas cortas lo visto sobre {c}.", "Resolver entre todos un ejemplo de {c}.", "Comentar los errores más comunes en {c}.", "Explicar en parejas un punto de {c}.", "Aclarar las últimas dudas sobre {c}."],
    desarrollo: ["Resolver una guía de práctica con apoyo del docente.", "Trabajar por estaciones con ejercicios de distinta dificultad.", "Practicar en parejas y comparar respuestas.", "Resolver de forma individual y corregir entre pares.", "Completar la guía y explicar un ejercicio al grupo."],
    cierre: ["Marcar en la guía lo que falta dominar.", "Compartir un paso que ayudó a resolver.", "Corregir y anotar el procedimiento.", "Dar una sugerencia al trabajo de un compañero.", "Entregar la guía corregida."],
    producto: "Guía de práctica resuelta y corregida.", formativa: "Revisión de la guía de práctica con lista de cotejo."
  },
  "Aplicación": {
    inicio: ["Presentar una situación del entorno relacionada con {c}.", "Leer el caso e identificar dónde aparece {c}.", "Comparar dos formas de resolver el caso usando {c}.", "Revisar el avance del caso y su relación con {c}.", "Repasar cómo se usó {c} en el caso."],
    desarrollo: ["Escoger en equipo un caso del entorno y describirlo.", "Buscar la información que hace falta para resolverlo.", "Proponer una solución y justificarla.", "Mejorar la solución con las sugerencias del grupo.", "Exponer el caso resuelto."],
    cierre: ["Escribir qué se necesita saber para resolver el caso.", "Compartir el avance con otro equipo.", "Anotar una ventaja y una dificultad de la solución.", "Acordar los últimos cambios.", "Valorar en grupo qué solución fue más útil y por qué."],
    producto: "Caso del entorno resuelto y explicado.", formativa: "Registro del avance del caso y preguntas orales."
  },
  "Refuerzo": {
    inicio: ["Identificar qué parte de {c} causa más dificultad.", "Ver otro ejemplo de {c} explicado de forma distinta.", "Relacionar {c} con un tema anterior.", "Un equipo explica {c} con sus palabras.", "Comprobar con tres preguntas lo aprendido de {c}."],
    desarrollo: ["Elaborar un organizador gráfico con las ideas principales.", "Formar grupos según la dificultad y trabajar con apoyo del docente.", "Rehacer los ejercicios que tuvieron errores.", "Crear preguntas con su respuesta e intercambiarlas.", "Presentar el organizador gráfico terminado."],
    cierre: ["Señalar una idea que quedó más clara.", "Anotar una duda para resolverla la próxima clase.", "Comparar el trabajo de hoy con el anterior.", "Responder una pregunta de otro equipo.", "Autoevaluar el avance logrado."],
    producto: "Organizador gráfico y ejercicios corregidos.", formativa: "Autoevaluación y revisión de ejercicios corregidos."
  },
  "Investigación": {
    inicio: ["Plantear una pregunta sobre {c} que falte responder.", "Revisar en equipo qué fuentes sirven para {c}.", "Leer un dato o noticia reciente relacionada con {c}.", "Comparar lo encontrado con lo estudiado de {c}.", "Resumir los hallazgos sobre {c}."],
    desarrollo: ["Buscar información en dos fuentes confiables.", "Registrar las ideas principales y citar la fuente.", "Organizar los hallazgos en una tabla o esquema.", "Preparar una explicación breve para el grupo.", "Exponer los hallazgos y responder preguntas."],
    cierre: ["Anotar la fuente más útil y por qué.", "Señalar un dato nuevo que se aprendió.", "Revisar que la información esté completa.", "Recibir sugerencias de otro equipo.", "Escribir una conclusión con sus palabras."],
    producto: "Ficha de investigación con fuentes citadas.", formativa: "Registro de la investigación y preguntas orales."
  },
  "Repaso y evaluación": {
    inicio: ["Repasar el tema con un mapa de ideas sobre {c}.", "Resolver dudas sobre {c}.", "Juego de preguntas y respuestas sobre {c}.", "Revisar los criterios de evaluación de {c}.", "Comentar los resultados y aclarar {c}."],
    desarrollo: ["Hacer un resumen del tema en equipo.", "Resolver ejercicios de repaso de todo el tema.", "Terminar y revisar los trabajos pendientes.", "Realizar la prueba o presentar el producto final del tema.", "Corregir la evaluación y mejorar lo que faltó."],
    cierre: ["Anotar los puntos que se deben estudiar.", "Corregir en grupo los ejercicios.", "Revisar el trabajo con la lista de cotejo.", "Comentar cómo se sintieron con la evaluación.", "Autoevaluación y coevaluación del tema."],
    producto: "Prueba o producto final del tema, revisado y corregido.", formativa: "Ejercicios de repaso y lista de cotejo."
  }
};

// Cada función devuelve un BORRADOR con los campos del formato oficial.
const actitud = "Participa con respeto, colabora con sus compañeros y cuida los materiales.";
const temasDe = s => s.split("\n").map(x => x.trim()).filter(Boolean);

const sinPunto = s => s.trim().replace(/[.:]+$/, "");
// Horas de la materia por día de clase: 5 -> [2, 2, 1]. Bloques de 2 horas y, si sobra, un día de 1.
function horasPorDia(horas) {
  const h = Math.min(40, Math.max(1, parseInt(horas) || 3)), n = Math.min(5, Math.ceil(h / 2));
  return Array.from({ length: n }, (_, i) => Math.floor(h / n) + (i < h % n ? 1 : 0));
}
// Lo que escribe el docente ("2, 2, 1", "2-2-1" o "221"). Máximo 5 días por semana.
const leerDias = (texto, horas) => { const l = (String(texto ?? "").match(/[1-9]/g) || []).slice(0, 5).map(Number); return l.length ? l : horasPorDia(horas); };
// Reparte una lista, en orden, entre los días: los de más horas reciben más. Si hay menos elementos que días, uno abarca varios.
const repartir = (lista, dias) => {
  const total = dias.reduce((a, b) => a + b, 0);
  let antes = 0;
  return dias.map(h => {
    const a = Math.floor(antes * lista.length / total);
    antes += h;
    return lista.slice(a, Math.max(a + 1, Math.floor(antes * lista.length / total)));
  });
};
// n pasos distintos y en orden: siempre incluye el primero y, si hay más de un día, el último.
// Para que dos semanas del mismo tema no digan lo mismo, "otros" empieza por los pasos adicionales.
function pasos(metodo, momento, n, otros, fase) {
  let m = METODOS[metodo][momento], x = PASOS_EXTRA[momento];
  if (otros) [m, x] = [x, m];
  if (fase) m = FASES[fase][momento];
  // El examen y el cierre del tema no pueden faltar aunque haya pocos días.
  if (fase === "Repaso y evaluación" && n < 4) { const cual = { 1: [3], 2: [1, 3], 3: [0, 1, 3] }[n]; return cual.map(i => m[i]); }
  const lista = n <= 5 ? m : [m[0], x[0], m[1], x[1], m[2], x[2], m[3], x[3], x[4], m[4]];
  return Array.from({ length: n }, (_, i) => lista[n === 1 ? 0 : Math.round(i * (lista.length - 1) / (n - 1))]);
}

// "fila" trae los contenidos del programa o del trimestral; sin ella se usan textos generales del tema.
// "dias" son las horas de cada día de clase de una semana; en la quincena se repite el mismo horario.
function generarSemanal({ tema, metodo, dias = [2, 2, 1], fila = {}, quincenal = false, fase = "", otros = false }) {
  const horario = quincenal ? [...dias, ...dias] : dias, n = horario.length;
  const rotulo = i => (quincenal ? `Semana ${i < dias.length ? 1 : 2}, día ${i % dias.length + 1}` : `Día ${i + 1}`) + ` (${horario[i]} ${horario[i] === 1 ? "hora" : "horas"})`;
  const t = tema.trim(), o = (k, texto) => (fila[k] || "").trim() || texto;
  const conceptual = o("conceptual", `Conceptos principales de ${t}.`);
  const procedimental = o("procedimental", `Aplicación de ${t} en ejercicios y situaciones concretas.`);
  const indicadores = o("indicadores", `Explica ${t} con sus palabras.\nAplica ${t} en una situación concreta.`);
  const actividades = o("actividades", `Producto o ejercicio aplicado sobre ${t}.`);
  // Contenidos sin la línea que solo repite el nombre del tema.
  const puntos = temasDe(conceptual).filter((x, i, l) => l.length === 1 || sinPunto(x) !== t).map(sinPunto);
  // "Tipos" o "Definición" solos no dicen nada: se acompañan del tema.
  const citar = x => `«${x}»` + (/^(definici[oó]n|conceptos?|caracter[ií]sticas|tipos|topolog[ií]as|aplicaciones|importancia|novedades|introducci[oó]n|clasificaci[oó]n)( \S+)?$|^definici[oó]n de conceptos$/i.test(x) && x !== t ? ` (${t})` : "");
  const contenido = repartir(puntos, horario).map(l => l.length > 3 ? `«${t}»` : l.map(citar).join(", ").replace(/, ([^,]*)$/, " y $1"));
  const practica = repartir(temasDe(procedimental), horario), logros = repartir(temasDe(indicadores), horario), act = repartir(temasDe(actividades), horario);
  const nuevo = (l, i) => !i || l[i].join() !== l[i - 1].join();   // no repite lo del día anterior
  const sigue = i => i < n - 1 && !nuevo(act, i + 1);
  const etiqueta = i => nuevo(act, i) ? (sigue(i) ? "Iniciar" : "Actividad") : (sigue(i) ? "Continuar" : "Terminar");
  const momento = (k, extra) => pasos(metodo, k, n, otros, fase).map((p, i) => `${rotulo(i)}: ${p.replaceAll("{c}", () => contenido[i])}${extra ? extra(i) : ""}`).join("\n");
  const productos = fase ? [FASES[fase].producto] : temasDe(actividades);
  return {
    del: "", al: "", mes: "", area: "", competencias: "",
    objetivos: `Aplica ${t} en situaciones de su contexto para resolver problemas, explicando el procedimiento.`,
    conceptual, procedimental, actitudinal: o("actitudinal", actitud), indicadores,
    inicio: momento("inicio"),
    desarrollo: fase ? momento("desarrollo") : momento("desarrollo", i => (nuevo(practica, i) ? " " + practica[i].join(" ") : "") + ` ${etiqueta(i)}: ${act[i].join(" ")}`),
    cierre: momento("cierre", i => nuevo(logros, i) ? ` Verificar: ${logros[i].join(" ")}` : ""),
    entregables: fase ? productos[0] : actividades,
    actuaciones: "Participación en clase y explicación oral del procedimiento.",
    criterios: `Dominio de los contenidos de ${t}.\nAplicación correcta de los procedimientos practicados.\nProductos completos, ordenados y entregados a tiempo.\nClaridad al explicar y uso de vocabulario adecuado.\nParticipación respetuosa y trabajo colaborativo.`,
    diagnostica: fase || otros ? `Preguntas orales sobre lo visto la semana anterior de ${t}.` : `Preguntas orales de saberes previos sobre ${t}.`,
    formativa: (fase ? FASES[fase] : METODOS[metodo]).formativa,
    sumativa: `Rúbrica del producto ${quincenal ? "quincenal" : "semanal"}: ${productos[productos.length - 1]}`,
    observaciones: ""
  };
}

// Semanas de cada fila del trimestral: una como mínimo y el resto según cuánto contenido trae.
const pesoFila = f => Math.max(temasDe(f.conceptual || "").length, temasDe(f.actividades || "").length * 2, 2);
function semanasPorFila(filas, total) {
  const n = filas.map(() => 1), peso = filas.map(pesoFila);
  for (let quedan = total - filas.length; quedan > 0; quedan--) {
    let j = 0;
    peso.forEach((p, i) => { if (p / n[i] > peso[j] / n[j]) j = i; });
    n[j]++;
  }
  return n;
}
// Un renglón que termina en dos puntos ("Tipos:") no se separa del que le sigue.
const bloques = s => temasDe(s || "").reduce((l, x) => { const u = l[l.length - 1]; if (u && /:$/.test(u)) l[l.length - 1] = u + "\n" + x; else l.push(x); return l; }, []);
// Divide una fila en k semanas, en orden y sin perder ningún renglón: [{ fila, fase, otros }].
function dividirFila(fila, tema, k) {
  if (k <= 1) return [{ fila, fase: "", otros: false }];
  const CAMPOS_FILA = ["conceptual", "procedimental", "actitudinal", "indicadores", "actividades"];
  const partes = Object.fromEntries(CAMPOS_FILA.map(c => [c, bloques(fila[c])]));
  // El primer renglón repite el nombre del tema: va en todas las semanas.
  const lineas = temasDe(fila.conceptual || ""), titulo = lineas.length > 1 && /:$/.test(lineas[0]) && sinPunto(lineas[0]) === sinPunto(tema) ? lineas[0] : "";
  if (titulo) partes.conceptual = bloques(lineas.slice(1).join("\n"));
  const c = Math.min(k, Math.max(1, partes.conceptual.length, partes.actividades.length)), extra = k - c;
  const corte = Object.fromEntries(CAMPOS_FILA.map(x => [x, partes[x].length ? repartir(partes[x], Array(c).fill(1)).map(l => l.join("\n")) : Array(c).fill("")]));
  const lista = [], tipos = ["Práctica", "Aplicación", "Refuerzo", "Investigación"];
  let usadas = 0;
  for (let i = 0; i < c; i++) {
    const f = { ...fila, ...Object.fromEntries(CAMPOS_FILA.map(x => [x, corte[x][i]])) };
    if (titulo) f.conceptual = titulo + "\n" + f.conceptual;
    lista.push({ fila: f, fase: "", otros: i % 2 === 1 });
    const hasta = Math.floor((extra - 1) * (i + 1) / c);
    for (; usadas < hasta; usadas++) lista.push({ fila: f, fase: tipos[usadas % 4], otros: false });
  }
  if (extra > 0) lista.push({ fila, fase: "Repaso y evaluación", otros: false });
  return lista;
}

function generarTrimestral({ tema, area = "", competencias = "" }) {
  return {
    area, competencias,
    objetivos: temasDe(tema).map(t => `Aplica ${t} en situaciones de su contexto para resolver problemas.`).join("\n"),
    filas: temasDe(tema).map(t => ({
      conceptual: t,
      procedimental: `Aplicación de ${t} en situaciones concretas.`,
      actitudinal: actitud,
      indicadores: `Explica y aplica ${t} correctamente.`,
      actividades: `Taller práctico sobre ${t} (lista de cotejo).\nProducto final (rúbrica).`
    }))
  };
}

function generarProyecto({ tema, asig2 }, plan) {
  const t = tema.trim(), pasos = ["Planificación", "Investigación y diseño", "Construcción del producto", "Socialización"];
  return {
    titulo: t,
    justificacion: `El proyecto permite comprender ${t} integrando ${plan.asignatura} y ${asig2} a partir de una situación real del entorno.`,
    duracion: "4 semanas",
    asig1: plan.asignatura, grado1: plan.grado, asig2, grado2: "", otras: "",
    objetivo: `Desarrollar un producto sobre ${t} que integre aprendizajes de ${plan.asignatura} y ${asig2}.`,
    competencias1: "", competencias2: "", objetivos1: "", objetivos2: "", indicadores1: "", indicadores2: "",
    temas1: "", temas2: "",
    herramientas: "Procesador de texto y presentaciones colaborativas, buscador y cámara de celular.",
    fases: [
      ["Formar equipos, presentar el reto y repartir roles.", "", "", ""],
      ["", `Investigar sobre ${t} y diseñar el producto.`, "Construir el producto.", ""],
      ["Acordar criterios de evaluación.", "Revisar avances.", "Probar y ajustar el producto.", "Autoevaluación y coevaluación."],
      ["", "", "", "Presentar el producto a la comunidad educativa."]
    ],
    meses: ["", "", ""],
    crono: pasos.map((nombre, i) => ({ nombre, x: Array.from({ length: 12 }, (_, s) => s === i) })),
    instrumentos: "Rúbrica del producto y lista de cotejo de trabajo en equipo.",
    referencias: "", observaciones: "", coordinador: "", director: ""
  };
}

// Agrupa las actividades por día de clase: [{ rotulo, inicio, desarrollo, cierre }]. También sirve para los documentos
// anteriores ("Sesión 1: …"). Devuelve null si el docente escribió los textos sin separarlos por día.
const MOMENTOS = [["inicio", "Actividad(es) de inicio"], ["desarrollo", "Actividad(es) de desarrollo"], ["cierre", "Actividad(es) de cierre"]];
const ROTULO_DIA = /^\s*((?:Semana \d+, día \d+|Día \d+|Sesión \d+)(?: \([^)]*\))?)\s*:\s*/i;
function porDia(d) {
  const partes = MOMENTOS.map(([k]) => {
    const l = [];
    for (const linea of String(d[k] ?? "").split("\n")) {
      const m = linea.match(ROTULO_DIA);
      if (m) l.push({ rotulo: m[1], x: linea.slice(m[0].length) });
      else if (l.length) l[l.length - 1].x += "\n" + linea;
      else if (linea.trim()) return [];
    }
    return l;
  });
  const [a, b, c] = partes;
  if (!a.length || b.length !== a.length || c.length !== a.length || a.some((p, i) => p.rotulo !== b[i].rotulo || p.rotulo !== c[i].rotulo)) return null;
  return a.map((p, i) => ({ rotulo: p.rotulo, inicio: p.x, desarrollo: b[i].x, cierre: c[i].x }));
}
const deDias = (dias, k) => dias.map(x => `${x.rotulo}: ${x[k]}`).join("\n");
if (typeof module !== "undefined") module.exports = { METODOS, semanasPorFila, dividirFila, generarSemanal, generarTrimestral, generarProyecto };
