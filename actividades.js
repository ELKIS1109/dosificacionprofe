// Generador de Actividades: proyecto interdisciplinario, adecuaciones y actividades de clase.
// Todo sale de los programas cargados y de plantillas propias. No usa internet ni APIs.
const TIPOS_ACT = { proyecto: "Proyecto interdisciplinario", adecuacion: "Adecuaciones", actividad: "Actividades de clase" };
const listaAct = () => db.actividades ||= [];
const lin = s => temasDe(s || "");
const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
// Contenidos del tema como frases cortas: una lista larga entre paréntesis o tras dos puntos se resume en su título.
const corto = x => { x = sinPunto(x); if (x.length <= 90) return x; const y = sinPunto(x.split(/\s*[(:;]/)[0]); return y.length > 7 ? y : x; };
const puntosDe = t => { const l = lin(t.conceptual), p = l.filter(x => l.length === 1 || sinPunto(x) !== sinPunto(t.tema)).map(corto); return [...new Set(p)]; };
const cita = x => `«${x}»`;
const enumera = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " y " + l[l.length - 1];
// Azar repetible: la misma semilla da siempre el mismo resultado, así la hoja no cambia al volver a abrirla.
function azar(semilla) { let a = semilla >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const mezclar = (l, r) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

/* ---------- 1. Proyecto interdisciplinario ---------- */
const PRODUCTOS = {
  "Revista o boletín digital": "procesador de texto o Canva, buscador y cámara de celular", "Video explicativo": "celular para grabar, editor de video gratuito y guion en procesador de texto",
  "Feria o exposición con estands": "programa de presentaciones, impresora y cámara de celular", "Campaña de concienciación": "programa de diseño de afiches, redes o mural de la escuela y cámara de celular",
  "Guía o folleto ilustrado": "procesador de texto, buscador de imágenes libres e impresora", "Maqueta o prototipo": "buscador, cámara de celular para documentar y programa de presentaciones",
  "Podcast o programa de radio escolar": "grabadora del celular, editor de audio gratuito y guion en procesador de texto", "Dramatización o presentación artística": "procesador de texto para el guion, reproductor de audio y cámara de celular",
  "Página web o blog": "editor web o blog gratuito, buscador y cámara de celular", "Estudio de la comunidad (encuesta e informe)": "formularios digitales, hoja de cálculo y programa de presentaciones"
};
const gradoDe = (m, grupo) => gradoTexto({ grado: m.grado, grupo, bachiller: parseInt(m.grado) >= 10 ? m.bachiller : "" });
function proyectoInter({ m1, t1, m2, t2, titulo, producto, semanas, trimestre, inicio, grupo }) {
  const a = m1.materia, b = m2.materia, pa = puntosDe(t1), pb = puntosDe(t2), prod = minus(producto), n = +semanas;
  const h = titulo.trim() || `${producto}: ${t1.tema} y ${t2.tema}`;
  const pr = (t, i) => { const l = lin(t.procedimental); return l.length ? sinPunto(l[i % l.length]) : `Aplicación de ${t.tema}`; };
  const ind = t => sinPunto(lin(t.indicadores)[0] || `Explica ${t.tema} con sus palabras`);
  const c = l => enumera(l.slice(0, 3).map(cita));
  const datos = (k, t, m) => ({ ["competencias" + k]: m.competencias.join("\n"), ["objetivos" + k]: t.objetivos, ["indicadores" + k]: t.indicadores, ["temas" + k]: `${t.area}\n${t.tema}:\n${t.conceptual}` });
  // Cada actividad del cronograma ocupa su parte del total de semanas.
  const etapas = [["Planificación y organización de equipos", 0, .2], ["Investigación en las dos asignaturas", .1, .45], ["Diseño del producto", .3, .55], ["Elaboración del producto", .45, .85], ["Revisión y mejoras", .7, .95], ["Presentación y evaluación", .9, 1]];
  const meses = [0, 1, 2].map(i => i * 4 < n && inicio ? fechas(masSemanas(inicio, i * 4)).mes : "");
  return { titulo: h, trimestre, duracion: `${n} semanas`, asig1: a, asig2: b, otras: "", grado1: gradoDe(m1, grupo), grado2: gradoDe(m2, grupo),
    justificacion: `Este proyecto une ${a} y ${b} para que los estudiantes de ${m1.grado} comprendan que los contenidos de una asignatura sirven para resolver tareas de la otra. A partir de «${t1.tema}» y «${t2.tema}», los equipos investigan, crean y presentan un producto con utilidad real: ${prod}.`,
    objetivo: `Elaborar y presentar un producto (${prod}) que integre los aprendizajes de ${a} sobre «${t1.tema}» y de ${b} sobre «${t2.tema}», mediante la investigación y el trabajo en equipo.`,
    ...datos(1, t1, m1), ...datos(2, t2, m2),
    herramientas: PRODUCTOS[producto].charAt(0).toUpperCase() + PRODUCTOS[producto].slice(1) + ".",
    fases: [
      [`Presentar el reto del proyecto, formar equipos y repartir roles.`, `Definir qué aporta cada asignatura: ${c(pa)} (${a}); ${c(pb)} (${b}).`, `Hacer la lista de materiales y el boceto del producto: ${prod}.`, `Organizar la presentación final: lugar, invitados y turnos de cada equipo.`],
      [`${a}: repasar «${t1.tema}» y buscar información en dos fuentes confiables.`, `${b}: repasar «${t2.tema}» y relacionarlo con lo investigado.`, `Elaborar el producto poniendo en práctica:\n• ${pr(t1, 0)}.\n• ${pr(t2, 0)}.`, `Terminar el producto y corregirlo con las sugerencias de los dos docentes.`],
      [`Acordar con el grupo los criterios de evaluación y la rúbrica.`, `Revisar la bitácora de cada equipo y aclarar dudas de las dos asignaturas.`, `Comprobar el avance:\n• ${ind(t1)}.\n• ${ind(t2)}.`, `Realizar la autoevaluación y la coevaluación del equipo.`],
      [`Anotar en la bitácora los acuerdos y las tareas de cada integrante.`, `Compartir con otro equipo lo que se ha investigado.`, `Ensayar la presentación y mejorar lo que no se entienda.`, `Presentar el producto a la comunidad educativa y comentar lo aprendido en ${a} y en ${b}.`]
    ],
    meses, crono: etapas.map(([nombre, x, y]) => ({ nombre, x: Array.from({ length: 12 }, (_, s) => s < n && s + 1 > x * n + .001 && s < y * n - .001) })),
    instrumentos: `Rúbrica del producto, lista de cotejo del trabajo en equipo y bitácora.\nCriterios: dominio de «${t1.tema}» (${a}); dominio de «${t2.tema}» (${b}); relación clara entre las dos asignaturas; calidad y creatividad del producto; participación y respeto; claridad al presentar.`,
    referencias: [m1, m2].map(x => `MEDUCA. Programa de estudio de ${x.materia}, ${x.grado}.`).join("\n"),
    observaciones: "", coordinador: "", director: "" };
}

/* ---------- 2. Adecuaciones ---------- */
// Apoyos generales por necesidad. Son un punto de partida: el docente los ajusta a su estudiante.
// ajustes: cómo cambia, para ese estudiante, cada actividad del grupo.
const NECESIDADES = {
  "TDAH (déficit de atención e hiperactividad)": {
    acceso: ["Sentarlo cerca del docente y lejos de puertas, ventanas y otras distracciones.", "Tener en la mesa solo el material que se usa en ese momento.", "Dejar a la vista los pasos de la clase para irlos marcando."],
    metodo: ["Dar una instrucción a la vez, oral y escrita, y pedirle que la repita.", "Dividir las tareas largas en partes cortas y revisar cada una.", "Permitir pausas breves con movimiento, como repartir material o pasar al tablero.", "Reconocer enseguida lo que hace bien y corregir en privado."],
    tiempo: ["Dar tiempo adicional en pruebas y tareas.", "Usar un reloj o cronómetro visible en cada parte."],
    evalua: ["Reducir la cantidad de ejercicios, no su nivel.", "Aplicar pruebas cortas y frecuentes en lugar de una sola larga.", "Aceptar respuestas orales cuando haga falta."],
    inicio: "Mostrar los pasos de la clase en una lista corta y activar lo que ya sabe de {t} con una imagen o una pregunta.",
    ajustes: ["Se entrega en pasos numerados; el docente revisa cada paso antes de pasar al siguiente.", "La hace con un compañero tutor, con una pausa breve a la mitad.", "Hace menos ejercicios, los más importantes, con tiempo adicional."],
    cierre: "Marcar en la lista los pasos logrados, decir en voz alta una idea de {t} y revisar que la tarea quedó anotada.",
    casa: "Informar a la familia los avances de la semana y acordar un horario fijo y corto para las tareas."
  },
  "Dislexia o dificultad en lectura y escritura": {
    acceso: ["Entregar los textos con letra grande y clara, buen espacio entre líneas y párrafos cortos.", "Dar los apuntes o el resumen impresos para que no tenga que copiar todo del tablero.", "Permitir audios, videos o lectura en voz alta del material."],
    metodo: ["Explicar primero de forma oral y con imágenes, y después con el texto.", "Presentar antes el vocabulario nuevo, con su significado y un ejemplo.", "No obligarlo a leer en voz alta ante el grupo si no lo desea.", "Usar mapas, colores y esquemas para organizar las ideas."],
    tiempo: ["Dar tiempo adicional para leer y escribir.", "Avisar con anticipación qué texto se va a leer."],
    evalua: ["Leerle las instrucciones y preguntas de la prueba.", "Valorar el contenido y no descontar por ortografía, salvo que ese sea el objetivo.", "Aceptar respuestas orales, dibujos o esquemas."],
    inicio: "Presentar {t} con imágenes y un vocabulario corto de palabras clave, leído por el docente.",
    ajustes: ["El docente o un compañero le lee las instrucciones; responde de forma oral o con palabras clave.", "La presenta en un esquema o dibujo con frases cortas en lugar de un texto largo.", "Recibe una guía con espacios para completar en vez de copiar."],
    cierre: "Resumir {t} de forma oral con apoyo del esquema y pegar en el cuaderno el resumen impreso.",
    casa: "Compartir con la familia el resumen y el vocabulario para repasarlos leyendo juntos."
  },
  "Discalculia o dificultad en matemática": {
    acceso: ["Permitir material concreto, tablas, regla numérica y calculadora cuando el cálculo no sea el objetivo.", "Usar hojas cuadriculadas y pocos ejercicios por página.", "Tener a la vista una tarjeta con fórmulas o pasos."],
    metodo: ["Pasar de lo concreto al dibujo y después al símbolo.", "Resolver un ejemplo completo y dejarlo a la vista.", "Relacionar cada cantidad con una situación de la vida diaria.", "Pedirle que explique en voz alta cómo lo hizo."],
    tiempo: ["Dar tiempo adicional en cálculos y problemas.", "Repasar al inicio lo visto en la clase anterior."],
    evalua: ["Valorar el procedimiento además del resultado.", "Reducir la cantidad de ejercicios y ordenarlos de fácil a difícil.", "Permitir la tarjeta de fórmulas durante la prueba."],
    inicio: "Presentar {t} con objetos, un dibujo o una situación diaria, y repasar los datos o números necesarios.",
    ajustes: ["Trabaja con un ejemplo resuelto al lado y sigue los mismos pasos.", "Usa material concreto o un dibujo antes de escribir la respuesta.", "Resuelve menos ejercicios y explica en voz alta uno de ellos."],
    cierre: "Resolver un ejercicio corto de {t} con la tarjeta de pasos y comentar qué paso le costó más.",
    casa: "Enviar un ejemplo resuelto y uno o dos ejercicios iguales para practicar en casa."
  },
  "Trastorno del espectro autista (TEA)": {
    acceso: ["Mantener un lugar fijo y un ambiente con poco ruido.", "Mostrar un horario visual con las actividades del día.", "Avisar con anticipación los cambios de rutina."],
    metodo: ["Usar instrucciones cortas, claras y literales, con apoyo visual.", "Mostrar un modelo del trabajo terminado.", "Aprovechar sus intereses para los ejemplos.", "Darle un rol concreto en el trabajo en grupo y un compañero de apoyo."],
    tiempo: ["Avisar cuando falten pocos minutos para cambiar de actividad.", "Permitir un descanso en un lugar tranquilo si se siente saturado."],
    evalua: ["Usar preguntas directas, sin doble sentido.", "Permitir que presente solo ante el docente en lugar de todo el grupo.", "Aceptar respuestas con imágenes, por escrito o en computadora."],
    inicio: "Mostrar la agenda visual de la clase y presentar {t} con una imagen y un ejemplo concreto.",
    ajustes: ["Recibe un modelo terminado y los pasos con imágenes.", "La hace con un compañero de apoyo y un rol definido.", "La entrega por escrito o la presenta solo al docente."],
    cierre: "Marcar en la agenda lo terminado, repetir la idea principal de {t} y anticipar qué se hará en la próxima clase.",
    casa: "Compartir con la familia la agenda y los cambios previstos para que los conozca antes."
  },
  "Discapacidad intelectual": {
    acceso: ["Usar material concreto, imágenes y ejemplos de la vida diaria.", "Entregar guías con poco texto y letra clara.", "Asignar un compañero tutor."],
    metodo: ["Enseñar una idea a la vez y repetirla en distintas situaciones.", "Mostrar cómo se hace, hacerlo juntos y después dejar que lo haga solo.", "Usar vocabulario sencillo y comprobar que entendió.", "Celebrar cada avance, aunque sea pequeño."],
    tiempo: ["Dar más tiempo y más oportunidades de práctica.", "Repasar al inicio y al final de cada clase."],
    evalua: ["Evaluar según los objetivos definidos para él.", "Preferir la observación, las demostraciones y los trabajos prácticos.", "Dar opciones para señalar, unir o completar."],
    inicio: "Presentar {t} con objetos o imágenes conocidas y una sola idea principal.",
    ajustes: ["Hace la parte básica con un modelo y ayuda directa.", "Une, señala o completa con imágenes en lugar de redactar.", "La practica con el compañero tutor y muestra lo que logró."],
    cierre: "Señalar o decir una idea aprendida de {t} y guardar el trabajo en su portafolio.",
    casa: "Sugerir una actividad diaria sencilla en la que use lo aprendido."
  },
  "Discapacidad visual": {
    acceso: ["Sentarlo donde vea o escuche mejor, con buena luz y sin reflejos.", "Entregar el material en letra ampliada, alto contraste, audio o braille, según use.", "Mantener el salón ordenado y avisar si cambian los muebles."],
    metodo: ["Leer en voz alta lo que se escribe en el tablero y describir las imágenes.", "Usar materiales que se puedan tocar.", "Llamar a cada persona por su nombre al hablar.", "Permitir lector de pantalla, lupa o grabadora."],
    tiempo: ["Dar tiempo adicional para leer o explorar el material.", "Entregar los textos antes de la clase."],
    evalua: ["Aplicar la prueba oral, ampliada, en audio o en braille.", "Cambiar las preguntas con imágenes por descripciones o relieves.", "Mantener los mismos criterios del grupo."],
    inicio: "Presentar {t} con una explicación oral, objetos que pueda tocar o un audio corto.",
    ajustes: ["Recibe el material ampliado, en audio o en relieve.", "Un compañero describe las imágenes y él dicta o graba su respuesta.", "La presenta de forma oral o con un modelo que se pueda tocar."],
    cierre: "Resumir {t} en voz alta y grabar el resumen para repasar.",
    casa: "Enviar el material en audio o ampliado antes de la próxima clase."
  },
  "Discapacidad auditiva": {
    acceso: ["Sentarlo al frente, donde vea la cara del docente y a sus compañeros.", "Usar imágenes, videos con subtítulos y textos cortos.", "Contar con intérprete de lengua de señas si la utiliza."],
    metodo: ["Hablar de frente, con claridad, sin taparse la boca ni hablar hacia el tablero.", "Escribir las palabras clave, las instrucciones y las tareas.", "Señalar quién habla en los debates.", "Comprobar que comprendió con una demostración, no solo con un «sí»."],
    tiempo: ["Dar tiempo para mirar el material antes de seguir con la explicación.", "Entregar el vocabulario nuevo antes de la clase."],
    evalua: ["Dar las instrucciones por escrito o en lengua de señas.", "Cambiar los dictados y audios por textos o imágenes.", "Aceptar respuestas escritas, en señas o con dibujos."],
    inicio: "Presentar {t} con imágenes, el objetivo escrito en el tablero y el vocabulario clave.",
    ajustes: ["Recibe las instrucciones por escrito y un ejemplo visual.", "Trabaja en un grupo pequeño, con turnos para hablar y de frente.", "La presenta con carteles, señas o un video con subtítulos."],
    cierre: "Completar un esquema visual de {t} y confirmar por escrito la tarea.",
    casa: "Enviar por escrito a la familia lo visto y el vocabulario de la semana."
  },
  "Discapacidad física o motora": {
    acceso: ["Asegurar el paso libre, una mesa a su altura y un lugar cercano a la salida.", "Permitir computadora, tableta, grabadora o adaptadores para escribir.", "Tener los materiales a su alcance."],
    metodo: ["Adaptar las actividades de movimiento para que participe con el grupo.", "Dar los apuntes impresos cuando escribir le canse.", "Asignarle roles activos: coordinar, medir, registrar o presentar.", "Preguntarle qué ayuda necesita antes de ayudar."],
    tiempo: ["Dar tiempo adicional para escribir, desplazarse o manipular materiales.", "Permitir pausas si se cansa."],
    evalua: ["Permitir respuestas orales, digitales o dictadas a un compañero.", "Valorar el conocimiento y no la rapidez ni la letra.", "Cambiar las pruebas de ejecución física por otras que pueda realizar."],
    inicio: "Presentar {t} con una actividad en la que todos puedan participar desde su lugar.",
    ajustes: ["La hace en computadora o la dicta a un compañero.", "Participa con un rol adaptado: dirige, registra o explica los pasos.", "La entrega en formato digital u oral, con tiempo adicional."],
    cierre: "Explicar de forma oral o digital lo aprendido de {t}.",
    casa: "Enviar los apuntes y las tareas en digital."
  },
  "Dificultad del habla o del lenguaje": {
    acceso: ["Ofrecer apoyos visuales, tarjetas o tableros de comunicación.", "Crear un ambiente en el que nadie interrumpa ni se burle.", "Sentarlo junto a compañeros que lo apoyen."],
    metodo: ["Esperar su respuesta sin completar la frase por él.", "Hacer preguntas de opciones o de respuesta corta.", "Presentar el vocabulario con imágenes y repetirlo en contexto.", "Repetir correctamente lo que dijo, sin señalar el error ante el grupo."],
    tiempo: ["Dar tiempo para pensar y responder.", "Avisarle antes de pedirle que participe en voz alta."],
    evalua: ["Cambiar la exposición oral por un trabajo escrito, un video grabado o una presentación solo ante el docente.", "Valorar lo que comunica y no la pronunciación, salvo que ese sea el objetivo.", "Permitir apoyos visuales al responder."],
    inicio: "Presentar {t} con imágenes y preguntas de respuesta corta.",
    ajustes: ["Responde con tarjetas, opciones o por escrito.", "Expone en pareja o entrega un video grabado con calma.", "Usa una guía con frases de inicio para expresarse."],
    cierre: "Elegir o decir una palabra clave de {t} y explicar por qué la escogió.",
    casa: "Compartir el vocabulario con imágenes para practicarlo en familia."
  },
  "Altas capacidades": {
    acceso: ["Ofrecer libros, enlaces y materiales de mayor profundidad.", "Permitir que use la biblioteca o el laboratorio cuando termine.", "Dar espacio para que trabaje con compañeros de intereses parecidos."],
    metodo: ["Cambiar la práctica repetida por retos y problemas abiertos.", "Permitirle elegir cómo investigar y presentar.", "Relacionar el tema con otras asignaturas.", "Proponerle ayudar a otros solo si lo desea."],
    tiempo: ["Avanzar más rápido en lo que ya domina.", "Usar el tiempo ganado en un proyecto propio."],
    evalua: ["Valorar la profundidad, la originalidad y el razonamiento.", "Mantener los criterios del grado y agregar un reto que no lo perjudique.", "Pedir que justifique sus conclusiones."],
    inicio: "Presentar una pregunta abierta sobre {t} que no tenga una sola respuesta.",
    ajustes: ["La hace con un reto adicional: comparar, crear o demostrar.", "Investiga una pregunta propia y la une al trabajo del grupo.", "Diseña un problema o caso nuevo y lo resuelve."],
    cierre: "Plantear una pregunta nueva sobre {t} y cómo se podría investigar.",
    casa: "Sugerir lecturas, concursos o proyectos relacionados con el tema."
  },
  "Otra (la escribo yo)": {
    acceso: ["Sentarlo en el lugar donde mejor vea, escuche y participe.", "Entregar el material con anticipación y en un formato claro.", "Asignar un compañero de apoyo."],
    metodo: ["Dar instrucciones cortas y comprobar que las entendió.", "Explicar con ejemplos, imágenes y práctica guiada.", "Dividir las tareas largas en partes.", "Reconocer sus avances."],
    tiempo: ["Dar tiempo adicional cuando lo necesite.", "Repasar lo visto antes de avanzar."],
    evalua: ["Ofrecer varias formas de demostrar lo aprendido: oral, escrita o práctica.", "Reducir la cantidad de ejercicios, no su nivel.", "Explicar antes los criterios de evaluación."],
    inicio: "Presentar {t} con un ejemplo cercano y repasar lo que ya sabe.",
    ajustes: ["Se entrega en pasos cortos, con un ejemplo.", "La hace con un compañero de apoyo.", "Elige cómo presentarla: oral, escrita o práctica."],
    cierre: "Decir una idea aprendida de {t} y una duda.",
    casa: "Acordar con la familia cómo apoyar el repaso en casa."
  }
};
const TIPOS_AD = {
  "No significativa": "Cambian la metodología, el tiempo y la evaluación. Se mantienen los objetivos y contenidos del grado.",
  "De acceso": "Cambian el espacio, los materiales o la comunicación. Se mantienen los objetivos y contenidos del grado.",
  "Significativa": "Cambian los objetivos y contenidos. Requiere la evaluación del equipo interdisciplinario."
};
function adecuacionDe({ m, t, necesidad, otra, tipoAd, estudiante }) {
  const n = NECESIDADES[necesidad], tema = t.tema, q = s => s.replaceAll("{t}", () => cita(tema)), puntos = puntosDe(t), altas = necesidad === "Altas capacidades", sig = tipoAd === "Significativa";
  const base = puntos.slice(0, Math.max(1, Math.ceil(puntos.length / 2))), act = lin(t.actividades).length ? lin(t.actividades) : [`Ejercicio o producto sobre ${tema}.`];
  const lista = l => l.map(x => "• " + x).join("\n"), acceso = tipoAd === "De acceso";
  return {
    estudiante, necesidad: necesidad.startsWith("Otra") ? otra.trim() : necesidad, tipoAd, area: t.area, tema, competencias: m.competencias.join("\n"), objetivos: t.objetivos,
    conceptual: t.conceptual, procedimental: t.procedimental, actitudinal: t.actitudinal, indicadores: t.indicadores,
    ajusteObjetivo: sig && altas ? `Se mantienen los objetivos del grado y se agrega: investiga y crea una propuesta propia sobre «${tema}», justificando sus decisiones.\nContenidos: todos los del tema, con mayor profundidad.`
      : sig ? `Objetivo adecuado: reconoce las ideas básicas de «${tema}» y las usa en una actividad sencilla, con apoyo.\nContenidos priorizados:\n${lista(base.map(x => x + "."))}`
      : `Se mantienen los objetivos, contenidos e indicadores del grado para «${tema}». El estudiante los alcanza con los apoyos de esta adecuación.`,
    ajusteAcceso: lista(n.acceso), ajusteMetodo: lista(acceso ? n.metodo.slice(0, 2) : n.metodo), ajusteTiempo: lista(n.tiempo), ajusteEvalua: lista(n.evalua),
    inicio: q(n.inicio),
    desarrollo: act.map((x, i) => `${act.length > 1 ? `Actividad ${i + 1}` : "Actividad"}: ${sinPunto(x)}.\nPara el estudiante: ${minus(n.ajustes[i % n.ajustes.length])}`).join("\n"),
    cierre: q(n.cierre),
    entregables: act.map(x => sinPunto(x) + ".").join("\n"), actuaciones: "Participación con los apoyos indicados y explicación de lo aprendido en la forma que mejor le funcione.",
    criterios: sig && !altas ? `Reconoce las ideas básicas de «${tema}».\nCompleta la actividad con el apoyo previsto.\nMuestra avance respecto a su punto de partida.\nParticipa con el grupo.` : `Los mismos indicadores del grado:\n${t.indicadores}`,
    diagnostica: `Preguntas cortas sobre lo que ya sabe de «${tema}».`, formativa: "Observación y lista de cotejo de cada paso, con comentarios inmediatos.", sumativa: sig && !altas ? "Trabajo práctico o portafolio, según el objetivo adecuado." : "La misma evaluación del grupo, con los ajustes indicados.",
    casa: n.casa, seguimiento: "", observaciones: ""
  };
}

/* ---------- 3. Actividades de clase ---------- */
// Palabras que no sirven para la sopa de letras.
const COMUNES = new Set(("para como entre desde hasta sobre cada este esta estos estas otro otra otros otras segun mediante traves durante dentro fuera tiene tienen puede pueden debe deben sido seran hacia donde cuando cual cuales cuyo cuya todo toda todos todas algunos algunas mismo misma ademas tambien pero porque aunque mas menos muy bien uso usos tipo tipos definicion definiciones concepto conceptos caracteristica caracteristicas importancia clasificacion introduccion generalidades elementos general generales principales principal diferentes distintos diversos diversas relacion partes parte forma formas ejemplo ejemplos aplicacion aplicaciones contenido contenidos tema temas "
  + "with that this from they them their there these those have been were will would should could about into than then when what which where your ours some such each other more most like uses using used focus grammar vocabulary pronunciation nouns verbs adjectives expressions expressing talking making describing things simple giving asking "
  + "avec pour dans leur leurs cette sont etre avoir plus tres mais comme entre sans sous vers chez elle elles nous vous ils aussi quelques certains notre votre theme rencontres grammaticaux lexique lexicaux phonetique").split(" "));
const letras = s => s.normalize("NFD").replace(/n\u0303/g, "ñ").replace(/N\u0303/g, "Ñ").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toUpperCase();
function palabrasDe(t, m, r, cuantas = 12) {
  const vistas = new Set(), sale = [];
  const agrega = s => (s.match(/[\p{L}’']+/gu) || []).forEach(w => {
    w = letras(w.replace(/^[\p{L}]{1,2}[’']/u, "")); const raiz = w.slice(0, 5);
    if (w.length < 5 || w.length > 12 || !/^[A-ZÑ]+$/.test(w) || COMUNES.has(w.toLowerCase()) || vistas.has(raiz) || /(MENTE|ANDO|IENDO)$/.test(w)) return;
    vistas.add(raiz); sale.push(w);
  });
  // En idiomas, primero el vocabulario del programa.
  lin(t.conceptual).filter(x => /^(vocabul|lexi)/i.test(llano(x))).forEach(agrega);
  agrega(t.tema); agrega(t.conceptual);
  if (sale.length < 8) agrega(t.procedimental || "");
  if (sale.length < 8) agrega(t.indicadores || "");
  if (sale.length < 5) agrega(m.materia + " " + t.area);
  return mezclar(sale.slice(0, 20), r).slice(0, cuantas);
}
// Cuadrícula de la sopa de letras: crece hasta que caben todas las palabras.
function sopa(palabras, semilla) {
  const l = palabras.map(letras).map(w => w.replace(/[^A-ZÑ]/g, "")).filter(w => w.length > 1 && w.length <= 18).sort((a, b) => b.length - a.length), DIR = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  if (!l.length) return null;
  for (let n = Math.max(12, l[0].length + 1), k = 0; ; k++) {
    const r = azar(semilla + k * 7919), g = Array.from({ length: n }, () => Array(n).fill("")), van = [];
    for (const w of l) {
      let puesto = false;
      for (let i = 0; i < 300 && !puesto; i++) {
        const [df, dc] = DIR[Math.floor(r() * 4)], f = Math.floor(r() * n), c = Math.floor(r() * n), ff = f + df * (w.length - 1), fc = c + dc * (w.length - 1);
        if (ff < 0 || ff >= n || fc >= n || [...w].some((x, j) => g[f + df * j][c + dc * j] && g[f + df * j][c + dc * j] !== x)) continue;
        [...w].forEach((x, j) => g[f + df * j][c + dc * j] = x); puesto = true; van.push(w);
      }
      if (!puesto) break;
    }
    if (van.length === l.length) return { clave: g.map(f => f.map(x => x || "·")), letras: g.map(f => f.map(x => x || "AEIOULNRSTDCMPB"[Math.floor(r() * 15)])) };
    if (k % 4 === 3) n++;
  }
}
const desordenar = (w, semilla) => { const r = azar(semilla + w.length * 31 + w.charCodeAt(0)); let x = w; for (let i = 0; i < 30 && x === w; i++) x = mezclar([...w], r).join(""); return x; };

// Textos de la hoja del estudiante en español y, para las asignaturas de idiomas, en inglés y francés.
const HOJA = {
  es: { nombre: "Nombre", fecha: "Fecha", grado: "Grado", nota: "Calificación", clave: "Clave para el docente",
    preg: [x => `Explica con tus palabras: ${x}.`, x => `Escribe un ejemplo de tu entorno relacionado con ${x}.`, x => `¿Por qué es importante conocer ${x}?`, x => `Anota tres ideas clave de ${x}.`, x => `Haz un dibujo o esquema sobre ${x}.`, x => `Escribe una pregunta sobre ${x} y respóndela.`, x => `¿Qué parte de ${x} te resulta más difícil? ¿Qué harías para entenderla mejor?`],
    union: (x, y) => `¿Qué relación encuentras entre ${x} y ${y}?`, q: x => `«${x}»`,
    ind: { preguntas: "Responde con oraciones completas.", taller: "Realiza cada tarea en el espacio indicado. Muestra el procedimiento.", orac: "Elige tres palabras y escribe una oración con cada una.", sopa: "Busca las palabras de la lista. Pueden estar en horizontal, vertical o diagonal.", ordenar: "Ordena las letras y escribe la palabra correcta.", organizador: "Completa el cuadro con lo aprendido en clase.", caso: "Lean la situación en equipo y respondan.", juego: "Recorten las tarjetas. Por turnos, tomen una y respondan. Cada respuesta correcta vale un punto.", investigacion: "Investiga en dos fuentes confiables y completa la ficha.", debate: "Preparen su posición antes de hablar. Escuchen y respeten los turnos.", salida: "Responde antes de salir de clase.", cotejo: "Marca con una X cómo va tu trabajo." },
    caso: t => `En tu escuela o comunidad surge una situación relacionada con «${t}» y le piden a tu equipo que la explique y proponga una solución. Usen lo aprendido en clase.`, qcaso: p => ["Describan la situación: ¿qué pasa, dónde y a quiénes afecta?", `¿Qué aprendimos que ayuda a entenderla? Usen: ${p}.`, "Propongan una solución y expliquen los pasos.", "¿Qué ventaja y qué dificultad tiene su solución?"],
    org: ["Contenido", "¿Qué es? (con mis palabras)", "Ejemplo", "¿Para qué me sirve?"], ficha: ["Pregunta que quiero responder", "Fuente 1 (autor, título, enlace)", "Ideas principales de la fuente 1", "Fuente 2 (autor, título, enlace)", "Ideas principales de la fuente 2", "Mi conclusión"],
    deb: t => [`Pregunta del debate: ¿cómo influye «${t}» en nuestra vida diaria?`, "Nuestra posición", "Argumento 1 y su evidencia", "Argumento 2 y su evidencia", "Qué puede decir el otro equipo y cómo responderemos", "Conclusión después del debate"],
    sal: t => [`Lo más importante que aprendí hoy de «${t}»:`, "Un ejemplo:", "Una duda que me queda:"], cot: ["Indicador", "Lo logré", "En proceso", "Necesito ayuda"], coment: "Comentario del docente:" },
  en: { nombre: "Name", fecha: "Date", grado: "Grade", nota: "Score", clave: "Answer key (teacher)",
    preg: [x => `Explain in your own words: ${x}.`, x => `Write an example from your daily life related to ${x}.`, x => `Why is it important to know ${x}?`, x => `Write three key ideas about ${x}.`, x => `Make a drawing or a diagram about ${x}.`, x => `Write a question about ${x} and answer it.`, x => `Which part of ${x} is the most difficult for you? What can you do to understand it better?`],
    union: (x, y) => `What is the connection between ${x} and ${y}?`, q: x => `“${x}”`,
    ind: { preguntas: "Answer in complete sentences.", taller: "Complete each task in the space provided.", orac: "Choose three words and write a sentence with each one.", sopa: "Find the words from the list. They can be horizontal, vertical or diagonal.", ordenar: "Unscramble the letters and write the correct word.", organizador: "Complete the chart with what you learned in class.", caso: "Read the situation as a team and answer.", juego: "Cut out the cards. Take turns to pick a card and answer. Each correct answer is worth one point.", investigacion: "Use two reliable sources and complete the form.", debate: "Prepare your position before you speak. Listen and respect turns.", salida: "Answer before you leave the class.", cotejo: "Mark with an X how your work is going." },
    caso: t => `A situation related to “${t}” comes up in your school or community. Your team has to explain it and propose a solution. Use what you learned in class.`, qcaso: p => ["Describe the situation: what is happening, where, and who is affected?", `What did we learn that helps us understand it? Use: ${p}.`, "Propose a solution and explain the steps.", "What is one advantage and one difficulty of your solution?"],
    org: ["Content", "What is it? (in my own words)", "Example", "How can I use it?"], ficha: ["Question I want to answer", "Source 1 (author, title, link)", "Main ideas from source 1", "Source 2 (author, title, link)", "Main ideas from source 2", "My conclusion"],
    deb: t => [`Debate question: how does “${t}” influence our daily life?`, "Our position", "Argument 1 and evidence", "Argument 2 and evidence", "What the other team may say and how we will answer", "Conclusion after the debate"],
    sal: t => [`The most important thing I learned today about “${t}”:`, "One example:", "One question I still have:"], cot: ["Indicator", "I can do it", "In progress", "I need help"], coment: "Teacher's comment:" },
  fr: { nombre: "Nom", fecha: "Date", grado: "Classe", nota: "Note", clave: "Corrigé (enseignant)",
    preg: [x => `Explique avec tes propres mots : ${x}.`, x => `Écris un exemple de ta vie quotidienne en lien avec ${x}.`, x => `Pourquoi est-il important de connaître ${x} ?`, x => `Note trois idées clés sur ${x}.`, x => `Fais un dessin ou un schéma sur ${x}.`, x => `Écris une question sur ${x} et réponds-y.`, x => `Quelle partie de ${x} est la plus difficile pour toi ? Que peux-tu faire pour mieux la comprendre ?`],
    union: (x, y) => `Quel est le lien entre ${x} et ${y} ?`, q: x => `« ${x} »`,
    ind: { preguntas: "Réponds avec des phrases complètes.", taller: "Fais chaque tâche dans l'espace indiqué.", orac: "Choisis trois mots et écris une phrase avec chacun.", sopa: "Cherche les mots de la liste. Ils peuvent être à l'horizontale, à la verticale ou en diagonale.", ordenar: "Remets les lettres dans l'ordre et écris le mot correct.", organizador: "Complète le tableau avec ce que tu as appris en classe.", caso: "Lisez la situation en équipe et répondez.", juego: "Découpez les cartes. À tour de rôle, prenez une carte et répondez. Chaque bonne réponse vaut un point.", investigacion: "Consulte deux sources fiables et complète la fiche.", debate: "Préparez votre position avant de parler. Écoutez et respectez les tours de parole.", salida: "Réponds avant de quitter la classe.", cotejo: "Marque d'un X où en est ton travail." },
    caso: t => `Une situation en lien avec « ${t} » se présente dans votre école ou votre communauté. Votre équipe doit l'expliquer et proposer une solution. Utilisez ce que vous avez appris en classe.`, qcaso: p => ["Décrivez la situation : que se passe-t-il, où et qui est concerné ?", `Qu'avons-nous appris qui aide à la comprendre ? Utilisez : ${p}.`, "Proposez une solution et expliquez les étapes.", "Quel est un avantage et une difficulté de votre solution ?"],
    org: ["Contenu", "Qu'est-ce que c'est ? (avec mes mots)", "Exemple", "À quoi cela me sert ?"], ficha: ["Question à laquelle je veux répondre", "Source 1 (auteur, titre, lien)", "Idées principales de la source 1", "Source 2 (auteur, titre, lien)", "Idées principales de la source 2", "Ma conclusion"],
    deb: t => [`Question du débat : comment « ${t} » influence-t-il notre vie quotidienne ?`, "Notre position", "Argument 1 et sa preuve", "Argument 2 et sa preuve", "Ce que l'autre équipe peut dire et notre réponse", "Conclusion après le débat"],
    sal: t => [`Le plus important que j'ai appris aujourd'hui sur « ${t} » :`, "Un exemple :", "Une question qui me reste :"], cot: ["Indicateur", "Je sais le faire", "En cours", "J'ai besoin d'aide"], coment: "Commentaire de l'enseignant :" }
};
const idiomaDe = materia => /^ingl[eé]s/i.test(materia) ? "en" : /^franc[eé]s/i.test(materia) ? "fr" : "es";
// Datos fijos de cada actividad: [nombre, organización, minutos, materiales, pasos para el docente, evaluación].
const ACTIVIDADES = {
  preguntas: ["Guía de preguntas", "Individual", 30, "Hoja del estudiante, cuaderno y apuntes de clase.", "Repasar en dos minutos «{t}».\nEntregar la guía y leer juntos la primera pregunta.\nResolver de forma individual mientras el docente recorre el salón.\nComparar respuestas en parejas.\nCorregir en grupo las preguntas con más errores.", "Revisión de respuestas con lista de cotejo."],
  taller: ["Taller práctico", "Parejas", 45, "Hoja del estudiante y los materiales propios de la asignatura.", "Mostrar un ejemplo resuelto de «{t}».\nFormar parejas y repartir las tareas.\nResolver las tareas en orden, con apoyo del docente.\nIntercambiar el trabajo con otra pareja y dar una sugerencia.\nCorregir y entregar.", "Rúbrica del procedimiento y del resultado."],
  sopa: ["Sopa de letras", "Individual o parejas", 20, "Hoja del estudiante y lápices de colores.", "Leer en voz alta la lista de palabras de «{t}».\nBuscar y marcar las palabras.\nElegir tres palabras y escribir una oración con cada una.\nCompartir una oración con el grupo.", "Palabras encontradas y uso correcto en las oraciones."],
  ordenar: ["Ordena las letras", "Individual o parejas", 15, "Hoja del estudiante.", "Recordar el vocabulario de «{t}».\nOrdenar las letras de cada palabra.\nExplicar con un compañero qué significa cada una.\nCorregir en el tablero.", "Palabras correctas y explicación de su significado."],
  organizador: ["Organizador gráfico", "Parejas", 35, "Hoja del estudiante, cuaderno y colores.", "Explicar cómo se llena cada columna con un ejemplo.\nCompletar el cuadro con los contenidos de «{t}».\nComparar con otra pareja y agregar lo que falte.\nArmar entre todos un cuadro en el tablero.", "Lista de cotejo: cuadro completo, ideas correctas y ejemplos propios."],
  caso: ["Estudio de caso", "Equipos de 4", 45, "Hoja del estudiante y fuentes de consulta.", "Leer la situación y aclarar dudas.\nRepartir roles: coordinador, secretario, vocero y encargado del tiempo.\nAnalizar el caso y responder las preguntas.\nPresentar la solución en tres minutos.\nElegir entre todos la solución más útil y explicar por qué.", "Rúbrica: comprensión del caso, uso de lo aprendido y solución propuesta."],
  juego: ["Juego de tarjetas", "Equipos de 4 o 5", 30, "Tarjetas recortadas, reloj y tablero para los puntos.", "Recortar las tarjetas y ponerlas boca abajo.\nPor turnos, cada equipo toma una y responde en un minuto.\nSi no responde bien, otro equipo puede completar.\nAnotar los puntos.\nRepasar las tarjetas que causaron más dificultad.", "Registro de participación y respuestas orales."],
  investigacion: ["Investigación corta", "Parejas", 45, "Hoja del estudiante, libros o internet.", "Elegir una pregunta sobre «{t}».\nBuscar en dos fuentes confiables.\nCompletar la ficha con sus propias palabras.\nCompartir la conclusión con otra pareja.", "Ficha completa, fuentes citadas y conclusión propia."],
  debate: ["Debate en equipos", "Dos o cuatro equipos", 45, "Hoja del estudiante y reloj.", "Presentar la pregunta y formar los equipos.\nPreparar los argumentos en quince minutos.\nExponer por turnos de dos minutos.\nResponder a los argumentos del otro equipo.\nEscribir una conclusión común.", "Rúbrica: argumentos, evidencias, escucha y respeto."],
  salida: ["Boleto de salida", "Individual", 10, "Hoja del estudiante.", "Repartir el boleto diez minutos antes de terminar.\nResponder en silencio.\nEntregar al salir.\nUsar las dudas para iniciar la próxima clase.", "Lectura de respuestas para saber qué reforzar."],
  cotejo: ["Lista de cotejo y autoevaluación", "Individual", 15, "Hoja del estudiante y trabajos del tema.", "Leer juntos los indicadores de «{t}».\nCada estudiante revisa su trabajo y marca cómo va.\nEl docente conversa con quienes necesitan ayuda.\nAcordar una mejora para la próxima clase.", "Autoevaluación contrastada con la observación del docente."]
};
function actividadDe(clave, t, m, semilla) {
  const [nombre, organizacion, min, materiales, pasos, evaluacion] = ACTIVIDADES[clave], T = HOJA[idiomaDe(m.materia)], r = azar(semilla), q = x => T.q(x);
  const p = puntosDe(t), azarP = mezclar(p, r), ind = lin(t.indicadores), pr = lin(t.procedimental);
  const preguntas = n => {
    const usa = mezclar(T.preg, r), l = [];
    // Si el tema trae pocos contenidos, cada uno recibe preguntas distintas.
    for (let i = 0; i < n && (i < p.length || i < usa.length); i++) l.push(usa[(i + Math.floor(i / usa.length)) % usa.length](q(p.length >= n ? azarP[i] : p[i % p.length])));
    if (p.length > 1) l[l.length - 1] = T.union(q(azarP[0]), q(azarP[1]));
    return [...new Set(l)];
  };
  const items = {
    preguntas: () => preguntas(6), taller: () => (pr.length ? pr : p.map(x => T.preg[0](q(x)))).slice(0, 5), sopa: () => palabrasDe(t, m, r), ordenar: () => palabrasDe(t, m, r, 8),
    organizador: () => p.slice(0, 7), caso: () => [T.caso(t.tema), ...T.qcaso(enumeraEn(T, azarP.slice(0, 3).map(q)))], juego: () => preguntas(8), investigacion: () => T.ficha.map((x, i) => i ? x : `${x}: ${T.union === HOJA.es.union ? "sobre " : ""}${q(t.tema)}`),
    debate: () => T.deb(t.tema), salida: () => T.sal(t.tema), cotejo: () => ind.length ? ind.slice(0, 8) : p.map(x => T.preg[0](q(x)))
  }[clave]();
  return { clave, semilla, nombre, organizacion, tiempo: `${min} minutos`, materiales, proposito: ind.length ? ind[Math.floor(r() * ind.length)] : `Explica ${t.tema} con sus palabras.`, pasos: pasos.replaceAll("{t}", () => t.tema), evaluacion, indicacion: T.ind[clave], items: items.join("\n") };
}
const enumeraEn = (T, l) => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + { es: " y ", en: " and ", fr: " et " }[Object.keys(HOJA).find(k => HOJA[k] === T)] + l[l.length - 1];

/* ---------- Documentos: un mismo esquema para el PDF y el Word ---------- */
// Celda: { cab, partes: [[rótulo, texto], …], ancho }. Los encabezados son los de los planeamientos.
const rotulado = (...l) => l.filter(([, x]) => String(x ?? "").trim()).map(([b, x]) => [b, String(x)]);
function esquemaAct(tipo, p, d) {
  const cel = (cab, x, span) => ({ cab, partes: [["", x]], span });
  const arriba = { anchos: [50, 50], filas: [[cel("ÁREA(S)", d.area, 2)], [cel("COMPETENCIA(S) - Rasgo(s) de la competencia", d.competencias), cel("OBJETIVO(S) DE APRENDIZAJE", d.objetivos)],
    [{ cab: "CONTENIDOS", partes: rotulado(["Conceptual", d.conceptual], ["Procedimental", d.procedimental], ["Actitudinal", d.actitudinal]) }, cel("INDICADOR(ES) DE LOGRO", d.indicadores)]] };
  const datos = [["ASIGNATURA", p.asignatura, 14], ["HORAS SEMANALES", p.horas, 4], ["GRADO", p.grado, 5], ["DOCENTE(S)", p.docentes, 18]], semana = [["SEMANA", d.del ? `del ${d.del} al ${d.al} de ${d.mes} ${p.anio}` : "", 24], ["TRIMESTRE", d.trimestre, 4]];
  if (tipo === "adecuacion") return { titulo: "ADECUACIÓN CURRICULAR – EDUCACIÓN PRIMARIA, PREMEDIA Y MEDIA", lineas: [datos, semana, [["ESTUDIANTE", d.estudiante, 14], ["NECESIDAD EDUCATIVA", d.necesidad, 20], ["TIPO DE ADECUACIÓN", d.tipoAd, 10]]],
    tablas: [arriba,
      { anchos: [27, 23, 25, 25], cab: ["OBJETIVOS Y CONTENIDOS ADECUADOS", "ACCESO (AMBIENTE Y MATERIALES)", "METODOLOGÍA", "TIEMPO Y EVALUACIÓN"], filas: [[{ partes: [["", d.ajusteObjetivo]] }, { partes: [["", d.ajusteAcceso]] }, { partes: [["", d.ajusteMetodo]] }, { partes: rotulado(["Tiempo", d.ajusteTiempo], ["Evaluación", d.ajusteEvalua]) }]] },
      { anchos: [44, 20, 19, 17], cab: ["ACTIVIDADES ADECUADAS", "EVIDENCIAS", "CRITERIOS", "TIPO DE EVALUACIÓN/ INSTRUMENTOS"], filas: [[{ partes: rotulado(["Actividad(es) de inicio", d.inicio], ["Actividad(es) de desarrollo", d.desarrollo], ["Actividad(es) de cierre", d.cierre], ["Apoyo de la familia", d.casa]) },
        { partes: rotulado(["Entregables", d.entregables], ["Actuaciones directas", d.actuaciones]) }, { partes: [["", d.criterios]] }, { partes: rotulado(["Diagnóstica", d.diagnostica], ["Formativa", d.formativa], ["Sumativa", d.sumativa]) }]] }],
    pie: [["Seguimiento y avances", d.seguimiento], ["Observaciones", d.observaciones]], firmas: ["Firma del docente", "Firma del docente de educación especial", "Firma del director(a)-subdirector(a)", "Firma del acudiente"] };
  return { titulo: "ACTIVIDADES DE CLASE COMPLEMENTARIAS AL PLANEAMIENTO – EDUCACIÓN PRIMARIA, PREMEDIA Y MEDIA", lineas: [datos, semana],
    tablas: [arriba, { anchos: [24, 37, 20, 19], cab: ["ACTIVIDAD Y PROPÓSITO", "PASOS", "ORGANIZACIÓN Y RECURSOS", "EVALUACIÓN"], filas: d.actividades.map((a, i) => [
      { partes: rotulado([`${i + 1}. ${a.nombre}`, a.proposito || " "]) }, { partes: [["", lin(a.pasos).map((x, j) => `${j + 1}. ${x}`).join("\n")]] },
      { partes: rotulado(["Organización", a.organizacion], ["Tiempo", a.tiempo], ["Materiales", a.materiales]) }, { partes: [["", a.evaluacion]] }]) }],
    pie: [["Observaciones", d.observaciones]], firmas: ["Firma del (los) docente(s)", "Firma del Coordinador(a) o Subdirector(a) Técnico docente"] };
}
const regionDe = p => (p.region || "").trim().toUpperCase() || "______________";
// Trozos que nunca se parten: cada renglón, con su rótulo en el primero.
const trozos = partes => partes.flatMap(([b, x]) => lin(x).map((y, i) => (b && !i ? `<b>• ${esc(b.replace(/^• /, ""))}:</b> ` : "") + esc(y)));
function hojaAct(tipo, p, d) {
  const e = esquemaAct(tipo, p, d), ln = (s, w) => `<span class="ln" style="min-width:${w}em">${esc(s)}</span>`;
  return `<img class="logo-semanal" src="${LOGOS.semanal}" alt="Ministerio de Educación">
  <h3>MINISTERIO DE EDUCACIÓN<br>DIRECCIÓN REGIONAL DE EDUCACIÓN DE ${esc(regionDe(p))}<br>${e.titulo}<br>Centro educativo: ${ln(p.centro, 20)}</h3>
  ${e.lineas.map(l => `<p><b>${l.map(([t, x, w]) => `${t}: ${ln(x, w)}`).join(" &ensp;")}</b></p>`).join("")}
  ${e.tablas.map(t => `<table data-llenar><colgroup>${t.anchos.map(a => `<col style="width:${a}%">`).join("")}</colgroup>${t.cab ? `<thead><tr>${t.cab.map(c => `<th>${c}</th>`).join("")}</tr></thead>` : ""}<tbody></tbody></table>`).join("")}
  ${e.pie.map(([t, x]) => `<p><b>${t}</b>: ${ln(x, 60)}</p>`).join("")}
  <p class="firmas">${e.firmas.map(f => `<b class="fir">____________________<br>${f}</b>`).join("")}</p>`;
}
const filasAct = (tipo, p, d) => esquemaAct(tipo, p, d).tablas.map(t => t.filas.map(f => f.map(c => { const l = trozos(c.partes); return { ...columna(l.length ? l : [""]), cab: c.cab, ancho: c.span ? ` colspan="${c.span}"` : "" }; })));

// Hoja del estudiante como lista de bloques: { p, b, c, chico } párrafo · { lineas } renglones · { caja } espacio en blanco · { tabla }.
function bloquesHoja(a, idioma) {
  const T = HOJA[idioma], it = lin(a.items), resp = (l, n) => l.flatMap((x, i) => [{ p: `${i + 1}. ${x}`, junto: 1 }, { lineas: n }]);
  if (a.clave === "preguntas") return resp(it, 3);
  if (a.clave === "taller") return it.flatMap((x, i) => [{ p: `${i + 1}. ${x}`, junto: 1 }, { caja: 3.2 }]);
  if (a.clave === "sopa") { const s = sopa(it, a.semilla); return s ? [{ tabla: { filas: s.letras, sopa: 1 } }, { p: it.map(letras).join("   ·   "), c: 1 }, { p: T.ind.orac, junto: 1 }, { lineas: 3 }] : []; }
  if (a.clave === "ordenar") return [{ tabla: { anchos: [8, 46, 46], filas: it.map((w, i) => [`${i + 1}.`, [...desordenar(letras(w), a.semilla)].join(" "), ""]), alto: 1 } }];
  if (a.clave === "organizador") return [{ tabla: { anchos: [25, 30, 25, 20], cab: T.org, filas: it.map(x => [x, "", "", ""]), alto: 2.3 } }];
  if (a.clave === "caso") return [{ p: it[0] || "", marco: 1 }, ...resp(it.slice(1), 4)];
  if (a.clave === "juego") { const f = []; it.forEach((x, i) => i % 2 ? f[f.length - 1][1] = x : f.push([x, ""])); return [{ tabla: { anchos: [50, 50], filas: f, alto: 3.6, medio: 1 } }]; }
  if (a.clave === "investigacion" || a.clave === "debate") return [{ tabla: { anchos: [34, 66], filas: it.map(x => [x, ""]), alto: 2.7 } }];
  if (a.clave === "salida") return it.flatMap(x => [{ p: x, junto: 1 }, { lineas: 3 }]);
  return [{ tabla: { anchos: [52, 16, 16, 16], cab: T.cot, filas: it.map(x => [x, "", "", ""]), alto: 1.1 } }, { p: T.coment }, { lineas: 3 }];
}
const claveHoja = a => a.clave === "sopa" ? (s => s ? [{ p: a.nombre, b: 1 }, { tabla: { filas: s.clave, sopa: 1 } }] : [])(sopa(lin(a.items), a.semilla)) : a.clave === "ordenar" ? [{ p: a.nombre, b: 1 }, { p: lin(a.items).map((w, i) => `${i + 1}. ${letras(w)}`).join("   ") }] : [];
// Páginas de las hojas: una actividad por página y, al final, la clave de las que la necesitan.
function paginasHojas(p, d) {
  const idioma = idiomaDe(p.asignatura), T = HOJA[idioma];
  const l = d.actividades.map(a => ({ titulo: idioma === "es" ? `${a.nombre}: ${d.tema}` : d.tema, datos: 1, bloques: [{ p: a.indicacion, i: 1 }, ...bloquesHoja(a, idioma)] })), clave = d.actividades.flatMap(claveHoja);
  return clave.length ? [...l, { titulo: T.clave, bloques: clave }] : l;
}
const encabezadoHoja = p => [`MINISTERIO DE EDUCACIÓN`, `DIRECCIÓN REGIONAL DE EDUCACIÓN DE ${regionDe(p)}`, p.centro ? `Centro educativo: ${p.centro}` : "", `${p.asignatura} · ${p.grado}`].filter(Boolean);
function hojasHTML(p, d) {
  const T = HOJA[idiomaDe(p.asignatura)];
  const bl = b => b.lineas ? `<div class="reng">${"<i></i>".repeat(b.lineas)}</div>` : b.caja ? `<div class="caja" style="height:${b.caja}cm"></div>`
    : b.tabla ? `<table class="${b.tabla.sopa ? "sopa" : ""}">${b.tabla.anchos ? `<colgroup>${b.tabla.anchos.map(x => `<col style="width:${x}%">`).join("")}</colgroup>` : ""}${b.tabla.cab ? `<thead><tr>${b.tabla.cab.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead>` : ""}<tbody>${b.tabla.filas.map(f => `<tr>${f.map(x => `<td${b.tabla.alto ? ` style="height:${b.tabla.alto}cm${b.tabla.medio ? ";vertical-align:middle;text-align:center" : ""}"` : ""}>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
    : `<p class="${[b.b && "neg", b.i && "cur", b.c && "cen", b.marco && "rec", b.junto && "jun"].filter(Boolean).join(" ")}">${esc(b.p)}</p>`;
  return paginasHojas(p, d).map(h => `<table class="marco"><thead><tr><td></td></tr></thead><tbody><tr><td>
    <h3>${encabezadoHoja(p).map(esc).join("<br>")}</h3>${h.datos ? `<p class="fila"><span>${T.nombre}: <u></u></span><span class="c">${T.fecha}: <u></u></span><span class="c">${T.nota}: <u></u></span></p>` : ""}
    <h4>${esc(h.titulo)}</h4>${h.bloques.map(bl).join("")}</td></tr></tbody><tfoot><tr><td></td></tr></tfoot></table>`).join("");
}

// Word con el logo y la letra del formato semanal; el cuerpo se arma con el mismo esquema del PDF.
async function wordAct(tipo, p, d) {
  const x = s => esc(limpio(s)), F = '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>';
  const R = (t, o = {}) => limpio(t) ? `<w:r><w:rPr>${F}${o.b ? "<w:b/>" : '<w:b w:val="0"/>'}${o.i ? "<w:i/>" : ""}${o.u ? '<w:u w:val="single"/>' : ""}<w:sz w:val="${o.sz || 20}"/><w:szCs w:val="${o.sz || 20}"/></w:rPr>${limpio(t).split("\n").map(y => `<w:t xml:space="preserve">${o.antes || ""}${x(y)}${o.tras || ""}</w:t>`).join("<w:br/>")}</w:r>` : "";
  const P = (r, o = {}) => `<w:p><w:pPr>${o.junto ? "<w:keepNext/>" : ""}${o.salto ? "<w:pageBreakBefore/>" : ""}${o.raya ? '<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="808080"/><w:between w:val="single" w:sz="4" w:space="1" w:color="808080"/></w:pBdr>' : o.marco ? '<w:pBdr><w:top w:val="single" w:sz="6" w:space="4" w:color="000000"/><w:left w:val="single" w:sz="6" w:space="4" w:color="000000"/><w:bottom w:val="single" w:sz="6" w:space="4" w:color="000000"/><w:right w:val="single" w:sz="6" w:space="4" w:color="000000"/></w:pBdr>' : ""}<w:spacing w:before="${o.antes || 0}" w:after="${o.tras || 0}" w:line="${o.alto || 240}" w:lineRule="${o.alto ? "exact" : "auto"}"/>${o.c ? '<w:jc w:val="center"/>' : ""}</w:pPr>${r}</w:p>`;
  const borde = '<w:tblBorders>' + ["top", "left", "bottom", "right", "insideH", "insideV"].map(b => `<w:${b} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`).join("") + "</w:tblBorders>";
  const tabla = (anchos, filas, o = {}) => `<w:tbl><w:tblPr><w:tblW w:w="${anchos.reduce((a, b) => a + b, 0)}" w:type="dxa"/>${o.centro ? '<w:jc w:val="center"/>' : ""}${borde}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${anchos.map(a => `<w:gridCol w:w="${a}"/>`).join("")}</w:tblGrid>${filas.map(f => `<w:tr><w:trPr>${o.entera || f.cab ? "<w:cantSplit/>" : ""}${o.alto && !f.cab ? `<w:trHeight w:val="${o.alto}" w:hRule="atLeast"/>` : ""}${f.cab ? "<w:tblHeader/>" : ""}</w:trPr>${f.celdas.map((c, i) => `<w:tc><w:tcPr><w:tcW w:w="${c.span ? anchos.reduce((a, b) => a + b, 0) : anchos[i]}" w:type="dxa"/>${c.span ? `<w:gridSpan w:val="${c.span}"/>` : ""}${o.medio ? '<w:vAlign w:val="center"/>' : ""}</w:tcPr>${c.xml}</w:tc>`).join("")}</w:tr>`).join("")}</w:tbl>`;
  const hojas = tipo === "hojas", ANCHO = hojas ? 10800 : 18600, pct = l => l.map(a => Math.round(ANCHO * a / 100)), cabeza = l => ({ cab: 1, celdas: l.map(t => ({ xml: P(R(t, { b: 1 }), { c: 1, junto: 1 }) })) });
  let cuerpo = "";
  if (hojas) {
    const T = HOJA[idiomaDe(p.asignatura)];
    const bl = b => b.lineas ? P("", { alto: 400, raya: 1 }).repeat(b.lineas) + P("", { alto: 120 }) : b.caja ? tabla([ANCHO], [{ celdas: [{ xml: P("") }] }], { alto: Math.round(b.caja * 567), entera: 1 }) + P("")
      : b.tabla ? tabla(b.tabla.sopa ? b.tabla.filas[0].map(() => 480) : pct(b.tabla.anchos), [...(b.tabla.cab ? [cabeza(b.tabla.cab)] : []), ...b.tabla.filas.map(f => ({ celdas: f.map(t => ({ xml: P(R(t, { sz: 24 }), { c: b.tabla.sopa || b.tabla.medio }) })) }))], { alto: b.tabla.alto ? Math.round(b.tabla.alto * 567) : b.tabla.sopa ? 420 : 0, entera: 1, centro: b.tabla.sopa, medio: b.tabla.sopa || b.tabla.medio }) + P("")
      : P(R(b.p, { b: b.b, i: b.i, sz: 24 }), { c: b.c, junto: b.junto, marco: b.marco, antes: 60, tras: b.junto ? 0 : 100 });
    cuerpo = paginasHojas(p, d).map((h, n) => encabezadoHoja(p).map((t, i) => P(R(t, { b: 1, sz: 22 }), { c: 1, salto: n && !i })).join("")
      + (h.datos ? P(R(`${T.nombre}: ______________________________   ${T.fecha}: ____________   ${T.nota}: ________`, { sz: 22 }), { antes: 160, tras: 160 }) : "") + P(R(h.titulo, { b: 1, sz: 28 }), { c: 1, antes: 60, tras: 100 }) + h.bloques.map(bl).join("")).join("");
  } else {
    const e = esquemaAct(tipo, p, d);
    cuerpo = ["MINISTERIO DE EDUCACIÓN", `DIRECCIÓN REGIONAL DE EDUCACIÓN DE ${regionDe(p)}`, e.titulo, `Centro educativo: ${limpio(p.centro) || "____________________"}`].map(t => P(R(t, { b: 1, sz: 22 }), { c: 1 })).join("")
      + e.lineas.map(l => P(l.map(([t, v]) => R(t + ":", { b: 1, tras: " " }) + (limpio(v) ? R(v, { u: 1, tras: "    " }) : R("______________", { tras: "    " }))).join(""), { antes: 100 })).join("") + P("")
      + e.tablas.map(t => tabla(pct(t.anchos), [...(t.cab ? [cabeza(t.cab)] : []), ...t.filas.map(f => ({ celdas: f.map(c => ({ span: c.span, xml: (c.cab ? P(R(c.cab + ":", { b: 1 }), { junto: 1 }) : "") + (c.partes.map(([b, v]) => (b ? P(R("• " + b + ":", { b: 1 }), { junto: 1 }) : "") + lin(v).map(y => P(R(y))).join("")).join("") || P("")) })) }))], { entera: tipo === "actividad" }) + P("")).join("")
      + e.pie.map(([t, v]) => P(R(t + ":", { b: 1, tras: " " }) + R(limpio(v) || "_".repeat(110)), { antes: 80 })).join("")
      + P(e.firmas.map(f => R(`${f} _______________`, { b: 1, sz: e.firmas.length > 2 ? 17 : 20, tras: "   " })).join(""), { antes: 480 });
  }
  const zip = await JSZip.loadAsync(PLANTILLAS.semanal, { base64: true }), ruta = "word/document.xml", s = await zip.file(ruta).async("string");
  let sect = s.match(/<w:sectPr(?![\s\S]*<w:sectPr)[\s\S]*?<\/w:sectPr>/)[0];
  if (hojas) sect = sect.replace(/<w:pgSz[^>]*>/, '<w:pgSz w:w="12240" w:h="15840"/>').replace(/<w:pgMar[^>]*>/, '<w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="400" w:footer="400" w:gutter="0"/>');
  zip.file(ruta, s.slice(0, s.indexOf("<w:body>") + 8) + cuerpo + sect + "</w:body></w:document>");
  return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

/* ---------- Pantallas ---------- */
const AYUDA_ACT = { proyecto: "Une dos materias del mismo grado, sin importar el bachiller de cada una. Sale en el formato de proyecto de MEDUCA.", adecuacion: "Elige la materia, el tema y la necesidad del estudiante. Sale una propuesta con los apoyos y las actividades del tema.", actividad: "Actividades para complementar el planeamiento, con sus hojas listas para imprimir y repartir." };
let tipoAct = "proyecto";
function generadorActividades() {
  const grados = GRADOS.filter(g => programasDe(g).length), previo = listaAct().at(-1) || db.planes.at(-1) || {};
  app.innerHTML = `<a href="#/" class="mute">← Inicio</a>
  <h1>Generador de Actividades</h1><p class="mute">Todo sale de los programas ya cargados. Lo que generes se guarda en este navegador y puedes corregirlo.</p>
  <div class="opciones">${Object.entries(TIPOS_ACT).map(([k, v]) => `<button data-act="${k}"><b>${v}</b><span>${AYUDA_ACT[k]}</span></button>`).join("")}</div>
  <form class="panel form" id="act"></form>
  <h2>// Mis actividades</h2><div class="grid">${[...listaAct()].reverse().map(p => { const s = p.secuencias[0]; return `<a class="card" href="#/actividades/${esc(p.id)}"><span class="tag">${esc(TIPOS_ACT[s.tipo])}</span> <span class="tag">${esc(s.estado)}</span><h3>${esc(s.tipo === "proyecto" ? s.d.titulo : s.tema)}</h3><span class="mute">${esc(p.asignatura)} · ${esc(p.grado)}</span></a>`; }).join("") || '<p class="mute">Aún no has generado actividades.</p>'}</div>`;
  const f = document.getElementById("act"), el = f.elements, temaDe = (m, n) => temasDe_(m).find(t => t.area === el["area" + n].value && t.tema === el["tema" + n].value);
  const elegir = n => `<div class="duo"><b>${n ? `Materia ${n}` : "Materia"}</b>${field("Materia", `<select name="mat${n}"></select>`)}${field("Área", `<select name="area${n}"></select>`)}${field("Tema", `<select name="tema${n}"></select>`)}</div>`;
  const mat = n => CATALOGO[el["mat" + n].value];
  const pintar = k => {
    tipoAct = k;
    const gradoAntes = el.grado?.value || (grados.includes(previo.grado) ? previo.grado : grados[0]);
    app.querySelectorAll("[data-act]").forEach(b => { b.classList.toggle("activa", b.dataset.act === k); b.setAttribute("aria-pressed", b.dataset.act === k); });
    f.innerHTML = field("Grado", `<select name="grado">${opciones(grados, gradoAntes)}</select>`) + field("Grupo", `<select name="grupo">${opciones("ABCDEFGHIJKL".split(""))}</select>`) + field("Trimestre", `<select name="trimestre">${opciones(TRIMESTRES)}</select>`)
      + field("Primer día (opcional)", '<input name="inicio" type="date">')
      + (k === "proyecto" ? elegir(1) + elegir(2) + field("Producto final", `<select name="producto">${opciones(Object.keys(PRODUCTOS))}</select>`) + field("Duración", '<select name="semanas"><option value="4">4 semanas</option><option value="6">6 semanas</option><option value="8">8 semanas</option><option value="12">12 semanas</option></select>') + field("Título del proyecto (opcional)", '<input name="titulo" placeholder="Si lo dejas vacío, la web lo propone">')
        : elegir("") + field("Horas semanales", '<input name="horas" type="number" min="1" max="40">'))
      + (k === "adecuacion" ? field("Necesidad del estudiante", `<select name="necesidad">${opciones(Object.keys(NECESIDADES))}</select>`) + field("¿Cuál?", '<input name="otra">') + field("Tipo de adecuación", `<select name="tipoAd">${opciones(Object.keys(TIPOS_AD))}</select><small></small>`) + field("Iniciales del estudiante (opcional)", '<input name="estudiante" maxlength="12" autocomplete="off"><small>Usa iniciales: así proteges sus datos.</small>')
          + '<p class="mute nota">Es una propuesta general, no un diagnóstico. Revísala con el docente de educación especial y la dirección de tu colegio antes de aplicarla.</p>' : "")
      + (k === "actividad" ? `<fieldset><legend>Actividades (marca las que quieras)</legend>${Object.entries(ACTIVIDADES).map(([c, a], i) => `<label><input type="checkbox" name="cuales" value="${c}" ${i < 3 ? "checked" : ""}> ${a[0]} <small>· ${a[2]} min</small></label>`).join("")}</fieldset>` : "")
      + ["docentes", "region", "centro", "anio"].map(c => { const l = { docentes: k === "proyecto" ? "Docentes" : "Docente", region: "Región educativa", centro: "Nombre del colegio", anio: "Año" }[c]; return field(l, c === "region" ? `<select name="region">${opcionesRegion(previo.region)}</select>` : `<input name="${c}" value="${esc(previo[c] || (c === "anio" ? new Date().getFullYear() + 1 : ""))}" ${c === "anio" ? 'type="number" required' : ""}>`); }).join("")
      + '<button class="primary">⚡ Generar</button>';
    const temas = n => el["tema" + n].innerHTML = listaTemas(mat(n), el["area" + n].value);
    const areas = n => { el["area" + n].innerHTML = opcionesArea(mat(n)); temas(n); if (el.horas) el.horas.value = db.planes.find(p => p.grado === mat(n).grado && p.programa && materiaDe(p) === mat(n))?.horas || mat(n).horas || ""; };
    const opMat = (l, act) => l.map(m => `<option value="${CATALOGO.indexOf(m)}" ${m === act ? "selected" : ""}>${esc(m.materia + (m.bachiller && parseInt(m.grado) >= 10 ? ` (${m.bachiller})` : ""))}</option>`).join("");
    // La segunda lista nunca ofrece la materia ya elegida en la primera, ni la misma con otro bachiller.
    const segunda = () => { const l = programasDe(el.grado.value).filter(m => llano(m.materia) !== llano(mat(1).materia)), antes = CATALOGO[el.mat2.value]; el.mat2.innerHTML = opMat(l, antes); if (!l.includes(antes) || !el.area2.value) areas(2); };
    const porGrado = () => { const ns = k === "proyecto" ? [1] : [""]; ns.forEach(n => { el["mat" + n].innerHTML = opMat(programasDe(el.grado.value)); areas(n); }); if (k === "proyecto") { segunda(); areas(2); } };
    el.grado.onchange = porGrado;
    (k === "proyecto" ? [1, 2] : [""]).forEach(n => { el["mat" + n].onchange = () => { areas(n); if (n === 1) segunda(); }; el["area" + n].onchange = () => temas(n); });
    if (k === "adecuacion") {
      const ver = () => { const o = el.necesidad.value.startsWith("Otra"); el.otra.closest("label").hidden = !o; el.otra.required = o; el.tipoAd.nextElementSibling.textContent = TIPOS_AD[el.tipoAd.value]; };
      el.necesidad.onchange = el.tipoAd.onchange = ver; ver();
    }
    porGrado();
  };
  app.querySelectorAll("[data-act]").forEach(b => b.onclick = () => pintar(b.dataset.act));
  pintar(tipoAct);
  f.onsubmit = e => {
    e.preventDefault();
    const v = formData(f), base = { id: uid(), grupo: v.grupo, docentes: v.docentes, region: v.region, centro: v.centro, anio: v.anio, grado: v.grado };
    const guardar = (p, tema, d) => { listaAct().push({ ...base, ...p, secuencias: [{ id: uid(), tipo: tipoAct, tema, estado: "Borrador", d }] }); save(); location.hash = `#/actividades/${base.id}`; };
    if (tipoAct === "proyecto") {
      const [m1, m2] = [mat(1), mat(2)], d = proyectoInter({ ...v, m1, m2, t1: temaDe(m1, 1), t2: temaDe(m2, 2) });
      return guardar({ asignatura: `${m1.materia} y ${m2.materia}`, bachiller: "", horas: "" }, d.titulo, d);
    }
    const m = mat(""), t = temaDe(m, ""), p = { asignatura: m.materia, bachiller: parseInt(m.grado) >= 10 ? m.bachiller || "" : "", horas: v.horas, programa: clavePrograma(m) }, dias = { trimestre: v.trimestre, del: "", al: "", mes: "", ...fechas(v.inicio, false) };
    if (tipoAct === "adecuacion") { const d = adecuacionDe({ ...v, m, t }); return guardar(p, `${t.tema} · ${d.necesidad}`, { ...d, ...dias }); }
    const cuales = new FormData(f).getAll("cuales");
    if (!cuales.length) return alert("Marca al menos una actividad.");
    const semilla = Date.now() % 1e6;
    guardar(p, t.tema, { ...dias, tema: t.tema, area: t.area, competencias: m.competencias.join("\n"), objetivos: t.objetivos, conceptual: t.conceptual, procedimental: t.procedimental, actitudinal: t.actitudinal, indicadores: t.indicadores, actividades: cuales.map((c, i) => actividadDe(c, t, m, semilla + i * 101)), observaciones: "" });
  };
}

const CAMPOS_PROGRAMA = [["area", "Área(s)"], ["competencias", "Competencia(s)"], ["objetivos", "Objetivo(s) de aprendizaje"], ["conceptual", "Contenido conceptual"], ["procedimental", "Contenido procedimental"], ["actitudinal", "Contenido actitudinal"], ["indicadores", "Indicador(es) de logro"]];
const CAMPOS_AD = [["ajusteObjetivo", "Objetivos y contenidos adecuados"], ["ajusteAcceso", "Acceso (ambiente y materiales)"], ["ajusteMetodo", "Metodología"], ["ajusteTiempo", "Tiempo"], ["ajusteEvalua", "Ajustes en la evaluación"]];
const CAMPOS_AD2 = [["inicio", "Actividades de inicio"], ["desarrollo", "Actividades de desarrollo"], ["cierre", "Actividades de cierre"], ["casa", "Apoyo de la familia"], ["entregables", "Evidencias: entregables"], ["actuaciones", "Evidencias: actuaciones directas"], ["criterios", "Criterios"], ["diagnostica", "Evaluación diagnóstica"], ["formativa", "Evaluación formativa"], ["sumativa", "Evaluación sumativa"], ["seguimiento", "Seguimiento y avances"], ["observaciones", "Observaciones"]];
function editorActividad(p, s) {
  const d = s.d, esAd = s.tipo === "adecuacion", campos = l => l.map(([k, r]) => field(r, area(k, d[k]))).join(""), corta = l => l.map(([k, r]) => field(r, `<input data-k="${k}" value="${esc(d[k])}">`)).join("");
  app.innerHTML = `<a href="#/actividades" class="mute">← Generador de Actividades</a>
  <h1>${esc(s.tema)}</h1><p class="mute">${esc(TIPOS_ACT[s.tipo])} · ${esc(p.asignatura)} · ${esc(gradoTexto(p))} · los cambios se guardan solos</p>
  <div class="row"><button class="primary" id="pdf">🖨 ${esAd ? "Imprimir / PDF" : "Planeamiento (PDF)"}</button><button id="docx">⬇ ${esAd ? "Descargar Word" : "Planeamiento (Word)"}</button>
    ${esAd ? "" : '<button class="primary" id="hojas">🖨 Hojas del estudiante (PDF)</button><button id="hojasw">⬇ Hojas del estudiante (Word)</button>'}
    <select id="estado" style="width:auto">${opciones(["Borrador", "Lista"], s.estado)}</select><button class="danger" id="del">Eliminar</button></div>
  <details class="panel"><summary>Datos del encabezado</summary><div class="form">${DATOS_PLAN.map(([k, l]) => field(l, k === "region" ? `<select data-plan="region">${opcionesRegion(p.region)}</select>` : `<input data-plan="${k}" value="${esc(p[k])}">`)).join("")}
    ${corta([["del", "Semana del (día)"], ["al", "al (día)"], ["mes", "Mes"], ["trimestre", "Trimestre"]])}</div></details>
  ${esAd ? `<h2>// Adecuación</h2><div class="panel"><div class="form">${corta([["estudiante", "Estudiante (iniciales)"], ["necesidad", "Necesidad educativa"], ["tipoAd", "Tipo de adecuación"]])}</div>${campos(CAMPOS_AD)}</div><h2>// Actividades adecuadas y evaluación</h2><div class="panel">${campos(CAMPOS_AD2)}</div>`
    : `<h2>// Actividades</h2>${d.actividades.map((a, i) => `<div class="card session"><div class="row"><b>${i + 1}. ${esc(a.nombre)}</b><button data-otra="${i}">↻ Otra versión</button><button class="danger" data-quitar="${i}">Quitar</button></div>
      ${field("Propósito", area(`actividades.${i}.proposito`, a.proposito))}<div class="form">${[["organizacion", "Organización"], ["tiempo", "Tiempo"], ["materiales", "Materiales"]].map(([k, r]) => field(r, `<input data-k="actividades.${i}.${k}" value="${esc(a[k])}">`)).join("")}</div>
      ${field("Pasos (uno por línea)", area(`actividades.${i}.pasos`, a.pasos))}${field("Evaluación", area(`actividades.${i}.evaluacion`, a.evaluacion))}${field("Hoja del estudiante: indicación", area(`actividades.${i}.indicacion`, a.indicacion))}${field(/sopa|ordenar/.test(a.clave) ? "Hoja del estudiante: palabras (una por línea)" : "Hoja del estudiante: preguntas o tareas (una por línea)", area(`actividades.${i}.items`, a.items))}</div>`).join("")}
      <div class="panel form">${field("Agregar otra actividad", `<select id="cual">${Object.entries(ACTIVIDADES).map(([c, a]) => `<option value="${c}">${a[0]}</option>`).join("")}</select>`)}<button id="mas">+ Agregar</button></div><div class="panel" style="margin-top:12px">${campos([["observaciones", "Observaciones"]])}</div>`}
  <h2>// Del programa de estudio</h2><details class="panel"><summary>Área, competencias, objetivos, contenidos e indicadores</summary>${campos(CAMPOS_PROGRAMA)}</details>`;
  const id = x => document.getElementById(x), plano = () => ({ ...p, grado: gradoTexto(p) }), nombre = t => `${t} ${s.tema}`.replaceAll("/", "o");
  app.querySelectorAll("[data-plan]").forEach(i => i.oninput = () => { p[i.dataset.plan] = i.value; save(); });
  app.querySelectorAll("[data-k]").forEach(x => x.oninput = () => { const r = x.dataset.k.split("."), u = r.pop(); r.reduce((o, k) => o[k], d)[u] = x.value; save(); });
  id("estado").onchange = e => { s.estado = e.target.value; save(); };
  id("del").onclick = () => { if (!confirm("¿Eliminar este documento?")) return; db.actividades = listaAct().filter(x => x !== p); save(); location.hash = "#/actividades"; };
  const word = (tipo, t) => async () => { try { download(nombre(t) + ".docx", await wordAct(tipo, plano(), d)); } catch (e) { console.error(e); alert("No se pudo crear el Word."); } };
  id("pdf").onclick = () => imprimirPDF(s.tipo, plano(), d, nombre(TIPOS_ACT[s.tipo])); id("docx").onclick = word(s.tipo, TIPOS_ACT[s.tipo]);
  if (esAd) return;
  id("hojas").onclick = () => imprimirPDF("hojas", plano(), d, nombre("Hojas del estudiante")); id("hojasw").onclick = word("hojas", "Hojas del estudiante");
  const redibuja = () => { const y = scrollY; save(); editorActividad(p, s); scrollTo(0, y); }, m = materiaDe(p), t = { ...d, actividades: "" };
  const nueva = c => actividadDe(c, t, m || { materia: p.asignatura }, Date.now() % 1e6);
  app.querySelectorAll("[data-otra]").forEach(b => b.onclick = () => { if (confirm("Se cambian las preguntas o palabras de esta actividad. ¿Continuar?")) { const i = +b.dataset.otra, n = nueva(d.actividades[i].clave); Object.assign(d.actividades[i], { semilla: n.semilla, items: n.items }); redibuja(); } });
  app.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => { if (confirm("¿Quitar esta actividad?")) { d.actividades.splice(+b.dataset.quitar, 1); redibuja(); } });
  id("mas").onclick = () => { d.actividades.push(nueva(id("cual").value)); redibuja(); };
}
