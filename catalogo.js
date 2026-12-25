// Programas cargados. Se actualiza desde subir.html (no hace falta editarlo a mano).
// "obj": posición, desde 0, de los objetivos del área que corresponden al tema. Sin "obj" se usan todos.
const CATALOGO = [
 {
  "materia": "Tecnología de la Información",
  "grado": "10°",
  "horas": "5",
  "bachiller": "Tecnología Informática",
  "programa": "Bachillerato en Tecnología Informática · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos de la Tecnología de la Información",
    "objetivos": "Identifica los conceptos generales de las tecnologías de la información, mediante el análisis de sus principales hitos históricos, normas de convivencia y ergonomía informática, para comprender su relevancia actual.\nRelaciona los componentes del sistema informático, para entender su funcionamiento integral y su utilidad en la resolución de problemas.\nDiseña una campaña digital de concienciación ambiental, mediante situaciones reales, para fomentar el pensamiento crítico, ético y sostenible en el uso de las TI.",
    "temas": [
     {
      "tema": "Conceptos generales de la Tecnología de la Información",
      "obj": [
       0
      ],
      "conceptual": "Definición y tipos de TI.\nOrigen y evolución de las computadoras.\nTipos de computadoras.\nNormas de convivencia en el laboratorio.\nErgonomía informática.\nEncendido y apagado del computador.",
      "procedimental": "Descripción de tipos de TI aplicadas en diferentes contextos.\nComparación de la evolución y tipos de computadoras.\nIdentificación y práctica de las normas en el laboratorio.\nAdopción de postura correcta y ejercicios ergonómicos.\nEncendido y apagado seguro del computador.",
      "actitudinal": "Interés por la importancia de la TI.\nCompromiso con las normas de convivencia y el cuidado del equipo.\nDisposición para asumir hábitos saludables.",
      "indicadores": "Identifica los conceptos generales de la TI en contextos educativos, empresariales y personales.\nSelecciona el tipo de computadora adecuado según un caso de uso.\nAplica las normas de convivencia en simulaciones de laboratorio.\nDemuestra posturas correctas frente al computador.\nEjecuta de manera ordenada los pasos para encender y apagar el computador.",
      "actividades": "Cuestionario digital diagnóstico de conceptos generales de TI.\nDiseñar con una herramienta de IA la computadora del futuro.\nEnsayo de 250-300 palabras sobre cambios tecnológicos y laborales.\nEstudio de caso: ¿qué computadora elegiría?\nJuego de roles sobre situaciones de convivencia en el laboratorio.\nDiagrama de flujo sobre posturas y aparatos ergonómicos."
     },
     {
      "tema": "Componentes del sistema informático",
      "obj": [
       1
      ],
      "conceptual": "Hardware: definición y clasificación.\nSoftware: definición y tipos; sistema operativo Windows.\nRecurso humano.\nDatos e información.",
      "procedimental": "Identificación de los componentes del sistema informático.\nClasificación del hardware y software.\nConfiguración del entorno de Windows.\nManejo de carpetas y archivos, local y en la nube.\nDiferenciación entre dato e información.",
      "actitudinal": "Valoración de la importancia de los componentes de un sistema informático.\nCompromiso con la gestión ordenada de la información digital.",
      "indicadores": "Clasifica el hardware en un ambiente colaborativo.\nDiferencia tipos de software con ejemplos de uso cotidiano.\nIdentifica roles de técnicos, programadores y usuarios.\nOrganiza el trabajo de clase usando carpetas, local o en la nube.\nIdentifica las propiedades del equipo que utiliza.",
      "actividades": "Tablero digital colaborativo de clasificación del hardware.\nLista de tipos de software de uso cotidiano.\nJuego de roles sobre el recurso humano.\nCarpeta de trabajo con evidencias.\nQuiz digital ramificado de los componentes."
     },
     {
      "tema": "Redes informáticas",
      "obj": [
       1
      ],
      "conceptual": "Definición.\nCaracterísticas.\nTipos.\nTopologías.",
      "procedimental": "Descripción de los elementos de una red.\nClasificación de tipos y topologías de redes.",
      "actitudinal": "Interés por el funcionamiento de las redes y su importancia en la conectividad.",
      "indicadores": "Define elementos básicos de una red.\nClasifica las redes según tipo y topología.\nAnaliza la funcionalidad de las topologías en escenarios de conectividad.\nCrea una red punto a punto en el hogar o la escuela.",
      "actividades": "Glosario técnico digital de redes.\nDiagrama digital de tipos de redes y topologías.\nConfigurar una red punto a punto."
     },
     {
      "tema": "Impacto social del computador",
      "obj": [
       0
      ],
      "conceptual": "Impacto social del computador.",
      "procedimental": "Identificación de los efectos del uso del computador en la sociedad.\nDiscusión de cambios sociales generados por la tecnología.",
      "actitudinal": "Reflexión sobre los efectos positivos y negativos del computador.",
      "indicadores": "Explica el impacto social del computador con ejemplos en educación, salud y entretenimiento.",
      "actividades": "Presentación digital grupal con ejemplos reales del impacto social, por áreas."
     },
     {
      "tema": "Medio ambiente y Tecnología de la Información",
      "obj": [
       2
      ],
      "conceptual": "Medio ambiente y Tecnología de la Información.",
      "procedimental": "Reconocimiento de los efectos de las TI en el medio ambiente.",
      "actitudinal": "Compromiso con el cuidado del ambiente mediante el uso racional de los recursos tecnológicos.",
      "indicadores": "Analiza el impacto ambiental del uso y desecho de dispositivos.\nPropone acciones de cuidado ambiental mediante el uso responsable de la TI.",
      "actividades": "Estudio de casos sobre manejo de residuos tecnológicos.\nCampaña digital con infografía de acciones de cuidado ambiental."
     }
    ]
   },
   {
    "area": "Área 2. Ciudadanía digital y ciberseguridad",
    "objetivos": "Comprende los principios de la ciudadanía digital y su impacto en la vida personal, académica y social, mediante ejemplos y situaciones reales, para promover una actitud ética y responsable.\nAplica normas de etiqueta digital y medidas de seguridad en plataformas virtuales, mediante simulaciones, prácticas guiadas y guías, para demostrar un comportamiento ético y seguro.\nAnaliza situaciones de riesgo en entornos digitales para identificar amenazas y aplicar medidas de protección, mediante estudio de casos y ejercicios prácticos.",
    "temas": [
     {
      "tema": "Fundamentos de la ciudadanía digital",
      "obj": [
       0
      ],
      "conceptual": "Definición y principios básicos.\nDerechos y deberes en entornos digitales.\nElementos de una ciudadanía responsable.\nNetiqueta y comportamiento responsable en línea.",
      "procedimental": "Identificación de los fundamentos de la ciudadanía digital.\nComparación de derechos y deberes físicos y digitales.\nElaboración de un código de convivencia digital para el aula.",
      "actitudinal": "Valoración de los derechos y deberes digitales, con un rol respetuoso y participativo.",
      "indicadores": "Define los fundamentos de la ciudadanía digital.\nIdentifica los derechos y deberes digitales.\nClasifica los elementos de la ciudadanía digital.\nExplica la importancia de la ciudadanía digital en entornos virtuales.",
      "actividades": "Mapa conceptual digital sobre ciudadanía digital.\nLluvia de ideas colaborativa en Padlet.\nForo virtual en la plataforma escolar.\nDebate virtual aplicando netiqueta."
     },
     {
      "tema": "Ciberseguridad",
      "obj": [
       2
      ],
      "conceptual": "Concepto.\nHuella digital y reputación en línea.\nAmenazas: virus, malware, phishing, ciberacoso.\nCultura y buenas prácticas de ciberseguridad.",
      "procedimental": "Definición de conceptos de ciberseguridad.\nClasificación de amenazas digitales.\nAplicación de buenas prácticas de seguridad.\nCreación de una campaña de concienciación.",
      "actitudinal": "Sensibilización ética en el manejo de datos personales.\nResponsabilidad en la autoprotección y el apoyo mutuo.",
      "indicadores": "Reconoce amenazas digitales básicas.\nClasifica las ciberamenazas según su ataque y consecuencias.\nAnaliza un caso de suplantación de identidad.\nPropone medidas de protección frente al phishing.",
      "actividades": "Quiz interactivo de tipos de amenazas.\nVideotutorial de configuración segura de una cuenta o dispositivo.\nPodcast de 3-5 minutos sobre riesgos del mal uso de datos personales."
     },
     {
      "tema": "Privacidad digital y uso de datos personales",
      "obj": [
       1,
       2
      ],
      "conceptual": "Definición de privacidad digital.\nTipos de datos personales.\nRiesgos del uso inadecuado.\nMedidas de protección.\nImportancia en la vida estudiantil.",
      "procedimental": "Descripción de riesgos de compartir datos en redes.\nAjustes de privacidad en plataformas.\nEvaluación de contraseñas.\nConfiguración de la autenticación en dos pasos.",
      "actitudinal": "Respeto en la interacción en línea y rechazo de la violencia digital.",
      "indicadores": "Distingue datos personales sensibles y no sensibles.\nDescribe los riesgos del uso inadecuado de datos.\nExplica la importancia de la privacidad digital.\nAplica medidas básicas de protección de datos.",
      "actividades": "Perfil ficticio seguro en un simulador digital.\nJuego de roles sobre robo de identidad.\nLaboratorio de contraseñas seguras con reporte visual."
     },
     {
      "tema": "Identidad digital y navegación segura",
      "obj": [
       1
      ],
      "conceptual": "Concepto de identidad digital.\nUso responsable de redes sociales y navegación segura.\nHuella digital y reputación.\nContraseñas y autenticación en dos pasos.",
      "procedimental": "Medidas para navegar con seguridad.\nEvaluación de contraseñas.\nConfiguración de la verificación en dos pasos.",
      "actitudinal": "Apreciación de los principios éticos digitales.\nActitud cortés y respetuosa al comunicarse.",
      "indicadores": "Distingue datos sensibles y no sensibles.\nDescribe los riesgos del uso inadecuado de datos.\nExplica la importancia de la privacidad para proteger la identidad.",
      "actividades": "Infografía interactiva de amenazas digitales.\nVideo que distingue correos legítimos y fraudulentos.\nTutorial de medidas de seguridad en un dispositivo."
     },
     {
      "tema": "Ética, convivencia y marco legal",
      "obj": [
       0,
       1
      ],
      "conceptual": "Concepto de ética digital.\nRespeto, empatía y colaboración en entornos virtuales.\nCiberacoso: tipos e impacto.\nLey 81 de Protección de Datos Personales.",
      "procedimental": "Distinción entre conductas digitales seguras e inseguras.\nElaboración de un protocolo personal de protección digital.\nInterpretación de los tipos de ciberacoso.",
      "actitudinal": "Empatía con las víctimas de ciberacoso.\nHonestidad digital: evitar plagio y desinformación.",
      "indicadores": "Aplica medidas de protección de datos en cuentas y perfiles.\nEvalúa la privacidad en aplicaciones digitales.\nIdentifica phishing, ingeniería social y suplantación.",
      "actividades": "Campaña digital grupal contra fraudes.\nTaller de antivirus, bloqueo de pantalla y contraseñas.\nPresentación colaborativa sobre el ciberacoso.\nAnálisis de un testimonio sobre ciberacoso.\nAnálisis ético de publicaciones en redes."
     }
    ]
   },
   {
    "area": "Área 3. Internet y herramientas digitales",
    "objetivos": "Fomenta competencias informacionales y digitales para la búsqueda, análisis y evaluación crítica de la información.\nComprende y aplica principios de ética digital sobre derechos de autor, privacidad y seguridad en línea.\nIntegra diversas herramientas digitales para desarrollar proyectos académicos de distintas áreas del conocimiento.",
    "temas": [
     {
      "tema": "Introducción a la Internet",
      "obj": [
       0
      ],
      "conceptual": "Concepto, estructura y servicios.\nImportancia en la sociedad.\nComponentes físicos y lógicos.",
      "procedimental": "Explicación de qué es Internet y su importancia.\nIdentificación de componentes y servicios.\nAnálisis de la relevancia de sus servicios.",
      "actitudinal": "Valoración de la investigación autónoma.\nResponsabilidad en la selección y uso de fuentes.",
      "indicadores": "Describe el concepto, estructura y servicios de Internet.\nExplica su importancia en la sociedad actual.\nIdentifica sus componentes físicos y lógicos.",
      "actividades": "Infografía digital sobre Internet.\nEnsayo sobre cómo Internet transformó dos sectores.\nMapa conceptual de componentes físicos y lógicos.\nForo: diferencia entre Internet y la World Wide Web."
     },
     {
      "tema": "Navegadores y buscadores en Internet",
      "obj": [
       0,
       1
      ],
      "conceptual": "Estructura de un navegador.\nMotores y técnicas de búsqueda avanzada.\nEvaluación crítica de fuentes.\nPrácticas éticas y legales.",
      "procedimental": "Reconocimiento de los elementos del navegador.\nBúsqueda avanzada con operadores y filtros.\nAnálisis de la credibilidad de las fuentes.\nAplicación de normas de citas y derechos de autor.",
      "actitudinal": "Compromiso con la ética digital y los derechos de autor.\nProtección de la privacidad.",
      "indicadores": "Utiliza técnicas de búsqueda avanzada.\nEvalúa la credibilidad de fuentes digitales.\nAplica prácticas éticas y legales en el uso de información.",
      "actividades": "Reporte sobre los elementos de un navegador.\nBúsqueda avanzada sobre un tema histórico.\nEvaluación de tres fuentes sobre un tema científico.\nVideo sobre plagio, derechos de autor y privacidad."
     },
     {
      "tema": "Herramientas de comunicación",
      "obj": [
       2
      ],
      "conceptual": "Definición y tipos.\nCorreo electrónico.\nMensajería instantánea.\nVideoconferencias.\nForos.",
      "procedimental": "Clasificación de herramientas según su función.\nComparación de sus usos según el contexto.",
      "actitudinal": "Uso ético, responsable y respetuoso de las herramientas.\nValoración del trabajo en equipo.",
      "indicadores": "Selecciona herramientas adecuadas para coordinar un proyecto.\nElabora mensajes claros y efectivos.\nGestiona participaciones en foros o videoconferencias.",
      "actividades": "Matriz comparativa de herramientas.\nCorreo profesional solicitando información.\nForo de discusión.\nReunión virtual con un compañero."
     },
     {
      "tema": "Herramientas organizativas",
      "obj": [
       2
      ],
      "conceptual": "Computación en la nube.\nCalendarios digitales.\nGestión de actividades.",
      "procedimental": "Creación de cuentas y gestión de archivos en la nube.\nMedidas de seguridad.\nPlanificación con calendarios digitales.",
      "actitudinal": "Uso responsable de la nube.\nUso ético y colaborativo de las herramientas.",
      "indicadores": "Organiza tareas con calendarios digitales.\nComparte y sincroniza documentos en la nube.\nMonitorea el progreso de un proyecto.",
      "actividades": "Calendario personal en línea con recordatorios.\nEdición colaborativa en tiempo real.\nCronograma de un proyecto con hitos."
     },
     {
      "tema": "Herramientas para creación de contenidos",
      "obj": [
       1,
       2
      ],
      "conceptual": "Blogs.\nWikis.\nRedes sociales.\nSitios web.",
      "procedimental": "Identificación de plataformas para crear contenidos.\nEvaluación de sus funcionalidades.",
      "actitudinal": "Disposición para proteger la información.\nUso ético y colaborativo.",
      "indicadores": "Monitorea el progreso del proyecto y registra avances.",
      "actividades": "Entrada de blog.\nEdición colaborativa de un contenido citando fuentes.\nCampaña en redes sociales.\nSitio web sencillo como portafolio digital."
     }
    ]
   },
   {
    "area": "Área 4. Herramientas de productividad",
    "objetivos": "Analiza las funciones y el potencial de las herramientas de productividad en contextos educativos, profesionales y personales.\nDiseña documentos, hojas de cálculo y presentaciones con funciones básicas y avanzadas para resolver necesidades concretas.\nIntegra información con herramientas colaborativas y éticas, para presentar resultados de forma clara y profesional.",
    "temas": [
     {
      "tema": "Concepto y alcance de las herramientas de productividad",
      "obj": [
       0
      ],
      "conceptual": "Definición, evolución y tipos.\nHerramientas en línea y de escritorio.\nRol en la transformación digital.",
      "procedimental": "Identificación de funciones comunes, incluida la IA.\nDescripción de su evolución.\nDemostración de herramientas en línea y de escritorio.",
      "actitudinal": "Valoración del uso de herramientas de productividad.",
      "indicadores": "Explica su alcance para organizar tareas.\nAnaliza ejemplos de su impacto en la transformación digital.",
      "actividades": "Comentar 3 herramientas de productividad o IA usadas.\nLista ilustrada de herramientas del equipo y su función."
     },
     {
      "tema": "Procesador de textos",
      "obj": [
       1,
       2
      ],
      "conceptual": "Interfaz, edición y formatos.\nImágenes, diagramas, tablas y vínculos.\nEstilos, plantillas, índice y normas APA.\nCorrespondencia combinada, trabajo en la nube y seguridad.",
      "procedimental": "Reconocimiento de la interfaz.\nImplementación de formatos y elementos multimedia.\nValidación de formatos y referencias.\nPersonalización de documentos colaborativos.",
      "actitudinal": "Iniciativa para mejorar la presentación del texto.\nÉtica en el uso de información y citas.\nParticipación respetuosa en documentos colaborativos.",
      "indicadores": "Identifica los elementos de la interfaz.\nEdita con formato de fuente, párrafo y página.\nInserta elementos que enriquecen el documento.\nConfigura al menos dos niveles de acceso.\nIntegra correspondencia combinada.",
      "actividades": "Recorrido por la interfaz con lista de cotejo.\nDocumento de 200-250 palabras con formatos.\nDiagrama con hipervínculo.\nCuento colaborativo en la nube."
     },
     {
      "tema": "Hoja de cálculo: fundamentos",
      "obj": [
       1
      ],
      "conceptual": "Conceptos e interfaz.\nTipos de datos.\nFórmulas simples.\nSUMA, PROMEDIO, MÍNIMO y MÁXIMO.",
      "procedimental": "Manipulación de filas, columnas, celdas, rangos y hojas.\nInserción y formato de datos.\nAplicación de funciones elementales.",
      "actitudinal": "Curiosidad por explorar las funciones de la hoja de cálculo.",
      "indicadores": "Reconoce conceptos e interfaz.\nIntroduce y organiza datos con formatos adecuados.\nAplica funciones básicas.",
      "actividades": "Mapa conceptual de la interfaz.\nTabla de control de gastos personales.\nBoletín escolar con fórmulas."
     },
     {
      "tema": "Otras funciones y manejo de datos",
      "obj": [
       1
      ],
      "conceptual": "Funciones matemáticas, lógicas y de texto.\nAutocompletar, copiar y mover.\nValidación y protección de celdas.\nFormato de celdas.",
      "procedimental": "Aplicación de funciones para procesar información.\nGestión, validación y protección de datos.",
      "actitudinal": "Responsabilidad y atención al detalle en el manejo de datos.",
      "indicadores": "Aplica funciones matemáticas, lógicas y de texto.\nOrganiza datos garantizando su coherencia.\nAplica formatos de celda adecuados.",
      "actividades": "Hoja de cálculo con ejercicios guiados.\nBase de datos de inventario con validación."
     },
     {
      "tema": "Análisis y visualización de datos",
      "obj": [
       1
      ],
      "conceptual": "Ordenamiento y filtrado.\nGráficos.\nValidación y formato condicional.\nReferencias absolutas y relativas.",
      "procedimental": "Ordenamiento y filtrado.\nCreación de gráficos.\nUso de reglas y referencias en fórmulas.",
      "actitudinal": "Interés y rigor en el análisis de datos.",
      "indicadores": "Organiza y analiza datos con filtros.\nInterpreta información mediante gráficos.\nAplica formato condicional y referencias.",
      "actividades": "Filtrar una base de inventario.\nPersonalizar gráficos.\nBoletín con formato condicional y referencias absolutas."
     },
     {
      "tema": "Tablas dinámicas",
      "obj": [
       1
      ],
      "conceptual": "Diseño y creación de tablas dinámicas.\nCampos de valor, filas y columnas.\nGráficos dinámicos.",
      "procedimental": "Configuración de tablas dinámicas.\nElaboración de gráficos dinámicos.",
      "actitudinal": "Curiosidad por las herramientas de análisis visual.",
      "indicadores": "Organiza y resume información con tablas dinámicas.\nInterpreta datos y tendencias.",
      "actividades": "Tabla dinámica de ventas o materiales.\nGráfico dinámico con comentario."
     },
     {
      "tema": "Automatización con macros",
      "obj": [
       1
      ],
      "conceptual": "Grabación y ejecución de macros.\nBotones para ejecutar macros.",
      "procedimental": "Grabación de macros sencillas.\nAsignación de botones o accesos directos.",
      "actitudinal": "Responsabilidad al aplicar la automatización.",
      "indicadores": "Graba y ejecuta una macro sencilla.\nAsigna un botón o acceso directo.",
      "actividades": "Macro de formato automático para una tabla.\nBotón que ejecute la macro."
     },
     {
      "tema": "Introducción a las presentaciones digitales",
      "obj": [
       1
      ],
      "conceptual": "Concepto y buenas prácticas.\nEntorno del software.\nObjetivo y planificación.",
      "procedimental": "Exploración del entorno.\nPlanificación del contenido y la estructura.",
      "actitudinal": "Valoración de la planificación y las buenas prácticas.",
      "indicadores": "Explica conceptos y buenas prácticas.\nUtiliza el software para preparar una presentación organizada.",
      "actividades": "Mapa conceptual sobre presentaciones.\nBorrador con objetivo y esquema de diapositivas."
     },
     {
      "tema": "Diseño y estructuración de la presentación",
      "obj": [
       1
      ],
      "conceptual": "Esquema de contenidos.\nPlantillas, estilos y coherencia visual.\nTransiciones y animaciones.",
      "procedimental": "Organización de diapositivas según propósito y audiencia.\nAplicación de plantillas.",
      "actitudinal": "Orden y creatividad en el diseño.",
      "indicadores": "Organiza contenidos con esquemas y plantillas.\nAplica transiciones y animaciones con propósito.",
      "actividades": "Presentación de 5 diapositivas con plantilla.\nAgregar transiciones y animaciones."
     },
     {
      "tema": "Integración de elementos multimedia",
      "obj": [
       1
      ],
      "conceptual": "Inserción y edición de imágenes, videos y audios.",
      "procedimental": "Incorporación de multimedia que fortalezca el mensaje.",
      "actitudinal": "Responsabilidad y creatividad al seleccionar recursos.",
      "indicadores": "Inserta y edita imágenes, videos y audios con ubicación y tamaño adecuados.",
      "actividades": "Agregar imagen, video y audio a una presentación."
     },
     {
      "tema": "Interactividad y navegación",
      "obj": [
       1
      ],
      "conceptual": "Mapas de navegación.\nHipervínculos y botones interactivos.",
      "procedimental": "Bosquejo de índice interactivo.\nIntegración de hipervínculos y botones.",
      "actitudinal": "Perseverancia y apertura a sugerencias.",
      "indicadores": "Diseña presentaciones interactivas.\nAutoevalúa y coevalúa presentaciones.",
      "actividades": "Presentación de 5-6 diapositivas con índice y botones de acción."
     },
     {
      "tema": "Publicación y difusión de la presentación",
      "obj": [
       2
      ],
      "conceptual": "Exportación a PDF, imagen o video.\nPresentación en línea y herramientas colaborativas.",
      "procedimental": "Exportación a diversos formatos.\nSocialización en línea.",
      "actitudinal": "Responsabilidad y colaboración al difundir.",
      "indicadores": "Exporta y comparte presentaciones asegurando accesibilidad y visualización.",
      "actividades": "Convertir una presentación a PDF, imagen o video y compartirla en línea."
     }
    ]
   },
   {
    "area": "Área 5. Tecnologías emergentes",
    "objetivos": "Describe las principales tecnologías emergentes, mediante información visual, textual y audiovisual, para identificar su funcionamiento e impacto.\nAnaliza beneficios, desafíos y riesgos de las tecnologías emergentes, con debates y estudios de caso, para fomentar una actitud crítica y ética.\nAplica habilidades digitales para resolver problemas y crear productos tecnológicos sencillos.",
    "temas": [
     {
      "tema": "Introducción a las tecnologías emergentes",
      "obj": [
       0,
       1
      ],
      "conceptual": "Definición, importancia y características.\nAplicaciones actuales.\nImpacto social, económico y ambiental.\nInnovación y rol de los jóvenes.\nUso responsable.",
      "procedimental": "Clasificación según características y áreas de aplicación.\nAnálisis de casos reales.\nDebate sobre el papel de la juventud.",
      "actitudinal": "Valoración del papel de estas tecnologías.\nActitud crítica y responsable.",
      "indicadores": "Identifica sus principales características.\nExplica sus aplicaciones actuales.\nAnaliza su impacto social, económico y ambiental.",
      "actividades": "Infografía o tríptico digital sobre aplicaciones.\nMural colaborativo sobre innovación y juventud."
     },
     {
      "tema": "Inteligencia artificial y automatización",
      "obj": [
       1,
       2
      ],
      "conceptual": "Conceptos.\nAplicaciones cotidianas.\nConstrucción de prompts.\nAutomatización: ventajas y desventajas.\nÉtica de la IA.",
      "procedimental": "Explicación del funcionamiento básico.\nSimulación de asistentes virtuales.\nComparación de ventajas y desventajas.\nArgumentación sobre dilemas éticos.",
      "actitudinal": "Curiosidad y actitud crítica frente a la IA.\nRespeto por las opiniones.",
      "indicadores": "Identifica aplicaciones de la IA.\nDiferencia ventajas y desventajas de la automatización.",
      "actividades": "Mapa mental de aplicaciones de la IA.\nCampaña sobre el uso irresponsable.\nPodcast sobre riesgos éticos."
     },
     {
      "tema": "Realidad aumentada, virtual y mixta",
      "obj": [
       0,
       1
      ],
      "conceptual": "Diferencias entre AR, VR y realidad mixta.\nDispositivos y experiencias inmersivas.\nAplicaciones.\nRiesgos y efectos en la salud.",
      "procedimental": "Comparación con ejemplos.\nCategorización de aplicaciones por sector.\nAnálisis de riesgos.\nInvestigación de tendencias.",
      "actitudinal": "Apertura a experimentar con responsabilidad.\nActitud preventiva ante riesgos de salud.",
      "indicadores": "Aplica AR y VR en prácticas guiadas.\nAnaliza riesgos de las experiencias inmersivas.",
      "actividades": "Infografía de diferencias entre AR, VR y MR.\nVideo de experiencias inmersivas.\nReto gamificado sobre riesgos."
     },
     {
      "tema": "Internet de las cosas (IoT) y espacios conectados",
      "obj": [
       1,
       2
      ],
      "conceptual": "Definición y fundamentos.\nDispositivos inteligentes.\nVentajas y riesgos de la hiperconectividad.\nBuenas prácticas.",
      "procedimental": "Identificación de dispositivos IoT.\nSimulación de vulnerabilidades.\nElaboración de guías de uso responsable.",
      "actitudinal": "Equilibrio entre conectividad y privacidad.\nPrácticas seguras.",
      "indicadores": "Explica los fundamentos del IoT.\nIdentifica dispositivos inteligentes.\nAnaliza ventajas y riesgos.",
      "actividades": "Infografía sobre IoT.\nAfiche sobre hiperconectividad.\nDiseñar un dispositivo IoT sostenible para la escuela."
     },
     {
      "tema": "Otras tecnologías emergentes",
      "obj": [
       0,
       2
      ],
      "conceptual": "Blockchain y criptomonedas.\nImpresión 3D.\nRobótica inteligente y colaborativa.\nBiotecnología y nanotecnología.\nNovedades.",
      "procedimental": "Investigación de su funcionamiento.\nSimulación de operaciones de blockchain.\nModelado 3D.\nProgramación de robots educativos.",
      "actitudinal": "Reflexión ética y ambiental.\nPerseverancia frente a retos.",
      "indicadores": "Describe fundamentos del blockchain y la impresión 3D.\nReconoce ejemplos de robótica.\nAnaliza beneficios y riesgos de la bio y nanotecnología.",
      "actividades": "Línea de tiempo digital.\nPóster de robótica.\nArtículo de blog sobre biotecnología y nanotecnología."
     }
    ]
   }
  ]
 },
 {
  "materia": "Arquitectura de Computadoras",
  "grado": "11°",
  "horas": "4",
  "bachiller": "Tecnología Informática",
  "programa": "prog_arquit_de_comp_11-2026_0",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Informática",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos del hardware y sus componentes",
    "objetivos": "Explica las características del hardware y la función de los componentes internos del computador, construyendo un conocimiento técnico básico mediante la observación, identificación y análisis de las partes y estructuras que conforman el equipo.\nAplica técnicas de identificación, clasificación, manipulación y ensamblaje de componentes internos, con el fin de desarrollar configuraciones funcionales en entornos físicos y virtuales, siguiendo procedimientos adecuados.\nDemuestra responsabilidad en el manejo de componentes de hardware, garantizando la preservación de su integridad y el óptimo funcionamiento del equipo, a través del cumplimiento de normas técnicas, ambientales y de seguridad.",
    "temas": [
     {
      "tema": "Hardware",
      "conceptual": "Introducción.\nDefinición de conceptos.\nImportancia.\nClasificación.",
      "procedimental": "Identificación de conceptos, características y funciones del hardware, orientada a su reconocimiento dentro de la arquitectura computacional.",
      "actitudinal": "Muestra interés activo en la exploración, identificación y uso responsable del hardware del computador, promoviendo el fortalecimiento de sus competencias técnicas.",
      "indicadores": "Clasifica los tipos de hardware. describiendo su función dentro del sistema.",
      "actividades": "Investiga acerca de los conceptos, importancia y clasificación del hardware.\nIdentifica los tipos de hardware mediante la observación de imágenes o equipos reales.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Componentes internos",
      "conceptual": "Definición.\nClasificación.\nComponentes de procesamiento:\nCPU, GPU, Chipset.\nComponentes de memoria:\nRAM.\nROM.\nMemoria caché.\nComponentes de almacenamiento.\nDisco Duro (HDD).\nUnidad de estado sólido (SSD).\nM2/NVMe SSD.\nComponentes de comunicación interna.\nPlaca base.\nBuses.\nConectores y puertos internos.\nComponentes de energía y refrigeración.\nFuente de Poder.\nVentiladores, disipadores térmicos y sistema de refrigeración líquida.\nComponentes adicionales o integrados.\nEnsamble de componentes.",
      "procedimental": "Clasificación de los componentes internos del computador según su función y tecnología.\nIdentifica y clasifica los componentes internos del computador según su función y características.\nUtilización de simuladores para ensamblaje de componentes internos de computadoras.",
      "actitudinal": "Demuestra responsabilidad y orden en el manejo de los componentes internos, respetando y cuidando los recursos tecnológicos durante las prácticas.\nValora la responsabilidad, autonomía y actitud colaborativa al usar simuladores, aplicando correctamente procedimientos y respetando normas de ética y cuidado de los recursos tecnológicos.",
      "indicadores": "Clasifica los componentes internos del computador en sus categorías.\nInstala los componentes internos de un computador, siguiendo procedimientos técnicos y de seguridad.\nReconoce y diferencia HDD, SSD y M.2/NVMe mediante imágenes, equipos reales o presentaciones.\nEnsambla un computador utilizando los componentes internos, mediante prácticas en el laboratorio.",
      "actividades": "Reconoce los componentes internos del computador de forma física o través simuladores.\nIdentifica correctamente cada componente interno del computador utilizando una lista de cotejo.\nDesarrolla caso práctico de ensamblaje completo de un computador, documentando todo el proceso.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Tendencias actuales en arquitectura de computadoras",
      "conceptual": "Procesamiento paralelo y multi-core (CPU y GPU).\nIntegración de IA y aprendizaje automático en hardware.\nComputación en la nube y edge computing.",
      "procedimental": "Descripción de las características básicas del procesamiento paralelo y multi-core mediante el análisis de ejemplos gráficos o simulaciones simples.\nReconoce la relación entre hardware e inteligencia artificial identificando dispositivos que integran IA o aceleradores de aprendizaje automático.\nCompara los modelos de computación en la nube y edge computing utilizando casos reales o escenarios tecnológicos.",
      "actitudinal": "Muestra interés por comprender las innovaciones tecnológicas relacionadas con el procesamiento moderno y la IA.\nValora la importancia de la actualización tecnológica continua ante las nuevas tendencias del hardware.\nParticipa de manera responsable y reflexiva en discusiones y actividades sobre tecnologías emergentes.",
      "indicadores": "Explica las características básicas del procesamiento paralelo y multi-core, relacionándolas con el rendimiento del sistema.\nIdentifica dispositivos o componentes que integran inteligencia artificial o aceleradores de aprendizaje automático, describiendo su función principal.\nDiferencia los modelos de computación en la nube y edge computing, reconociendo sus ventajas y usos en escenarios reales.\nAplica las tendencias actuales en arquitectura de computadoras en la simulación o resolución de un caso práctico.",
      "actividades": "Diseña un proyecto interdisciplinario para crear un prototipo de “aula del futuro”.\nAnaliza un caso real o hipotético donde una institución educativa moderniza su infraestructura tecnológica, y propone mejoras.\nEn equipo de trabajo resuelva las siguientes preguntas, exponga sus opiniones a la clase:\n¿En qué situaciones es mejor usar la nube?\n¿En qué situaciones es mejor usar edge computing?\n¿Crees que en el futuro uno reemplazará al otro? ¿Por qué?",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 2. Diagnóstico, evaluación y solución de daños en las computadoras",
    "objetivos": "Analiza las características y causas de los daños más comunes en las computadoras, con el fin de identificar fallas y proponer soluciones adecuadas, a partir del estudio de casos prácticos y el uso de herramientas de diagnóstico escolar.\nAplica herramientas básicas de diagnóstico informático para identificar y resolver problemas técnicos frecuentes en equipos de cómputo, mediante el análisis de fallas reales o simuladas en el entorno escolar.\nDemuestra disposición y responsabilidad en el trabajo en equipo durante actividades de diagnóstico y solución de problemas informáticos, promoviendo la colaboración, la comunicación efectiva y el respeto por las ideas de sus compañeros en prácticas grupales.",
    "temas": [
     {
      "tema": "Diagnóstico de daños",
      "conceptual": "Síntomas y sus características.\nDiagnóstico de fallas comunes.\nCódigos POST y señales de error.\nVerificación de conexiones físicas y energía.\nEvaluación de daños.\nEvaluación visual y funcional de componentes.\nIdentificación de fallas en fuentes, memorias, ventiladores, puertos.\nSolución de problemas.\nSustitución de componentes defectuosos.\nMontaje y desmontaje seguro.\nProcedimientos de instalación y desinstalación de hardware.\nHerramientas para diagnóstico.\nMultímetro, extractor de chips, prueba de fuente, software de diagnóstico.\nHerramientas de código abierto para la detección de errores.",
      "procedimental": "Observación y descripción de características visibles y funcionales que evidencien daños en el equipo, mediante revisión visual y pruebas básicas de encendido.\nRegistro del tipo de frecuencia y comportamiento de los problemas detectados, utilizando listas de verificación o formatos de diagnóstico.\nClasificación de los daños identificados según su origen (físico, lógico o mixto), relacionándolos con los síntomas observados.\nAplicación de herramientas de diagnóstico, simuladores o software especializado para verificar el estado funcional del equipo y sus componentes.\nElaboración de un informe técnico que detalla el proceso de diagnóstico, las fallas encontradas y las soluciones recomendadas.",
      "actitudinal": "Demuestra responsabilidad en la manipulación, instalación y uso de componentes y herramientas, aplicando medidas de seguridad para prevenir daños.\nValora la importancia de identificar correctamente las fallas en un equipo, reconociendo su impacto en el funcionamiento del sistema.\nMuestra disposición para registrar con precisión la información obtenida durante el diagnóstico, manteniendo orden y rigurosidad.\nMantiene una actitud crítica y fundamentada al evaluar diagnósticos, evitando conclusiones apresuradas y promoviendo la mejora continua del proceso.",
      "indicadores": "Diagnostica fallas básicas y moderadas del computador mediante prácticas de laboratorio, analizando síntomas, interpretando señales de error y justificando las posibles causas.\nCorrige fallas en componentes internos del computador, aplicando procedimientos técnicos establecidos, normas de seguridad y criterios de compatibilidad entre componentes.\nCorrige fallas en componentes internos del computador siguiendo procedimientos técnicos establecidos y aplicando normas de seguridad durante el desmontaje y montaje.\nUtiliza herramientas de código abierto para detectar y corregir errores en programas o sistemas sencillos, interpretando adecuadamente los resultados obtenidos.",
      "actividades": "Identifica fallas del sistema elaborando un cuadro digital donde interpreta los códigos POST o pitidos.\nUtiliza un simulador de hardware para diagnosticar fallas simuladas, también registra los resultados y aplica la solución elaborando un informe digital del taller práctico.\nCrea una presentación digital que evidencie el uso de herramientas de código abierto para la detección de errores. correcciones aplicadas y resultado final.\nDiseña y presenta proyecto interdisciplinario que integre los contenidos con otras áreas del conocimiento.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Mantenimiento de computadoras",
    "objetivos": "Reconocer los tipos, características, ventajas y procedimientos del mantenimiento de computadoras, con el fin de comprender su importancia en la optimización del rendimiento y la vida útil del equipo, siguiendo criterios técnicos y de sostenibilidad.\nEjecutar tareas de mantenimiento preventivo, correctivo y predictivo, garantizando el correcto funcionamiento del equipo informático mediante la aplicación de protocolos técnicos, normas de seguridad y buenas prácticas profesionales.\nAplicar tecnologías emergentes, como inteligencia artificial, software de diagnóstico predictivo y herramientas de mantenimiento remoto, para mejorar la detección y resolución de fallas, actuando conforme a principios éticos y sostenibles.\nValorar la importancia de los aspectos éticos, ambientales y de sostenibilidad en el mantenimiento del equipo informático, promoviendo un uso responsable de los recursos tecnológicos y energéticos.",
    "temas": [
     {
      "tema": "Introducción al mantenimiento",
      "conceptual": "Importancia.\nTipos de mantenimiento.\nPreventivo.\nCorrectivo.\nPredictivo.\nVentajas y desventajas del mantenimiento.\nLimpieza adecuada de las computadoras.\nHerramientas y accesorios utilizados en el mantenimiento de computadoras.",
      "procedimental": "Clasificación y diferenciación de los tipos de mantenimiento (preventivo, correctivo y predictivo) mediante la aplicación práctica en escenarios o casos simulados que permitan comprender cuándo y cómo debe aplicarse cada uno.\nEjecución de procesos de mantenimiento preventivo, correctivo y predictivo, aplicando técnicas, herramientas y protocolos de seguridad para garantizar el funcionamiento óptimo y la prolongación de la vida útil de los equipos informáticos.\nRealización de limpieza interna y externa de los componentes del computador, aplicando técnicas adecuadas, el uso correcto de herramientas y medidas de seguridad para garantizar la conservación física del equipo.\nUtilización de herramientas y accesorios de mantenimiento (multímetro, aire comprimido, destornilladores, software de diagnóstico, entre otros) para identificar fallas, desmontar componentes y ejecutar procesos básicos de reparación siguiendo protocolos técnicos.",
      "actitudinal": "Demuestra responsabilidad y cuidado en la ejecución de las labores de mantenimiento, cumpliendo con los protocolos establecidos para garantizar la calidad del trabajo y la seguridad de los equipos y del entorno.\nDemuestra responsabilidad y compromiso al realizar las tareas de mantenimiento de computadoras con orden, puntualidad y rigurosidad, asegurando la correcta manipulación de los equipos.\nFomenta el cuidado y respeto por los recursos tecnológicos al utilizar adecuadamente las herramientas, materiales y equipos para evitar daños y promover la sostenibilidad tecnológica.",
      "indicadores": "Identifica los tipos de mantenimiento de computadoras al analizar casos prácticos en el aula de informática, de acuerdo con criterios técnicos establecidos.",
      "actividades": "Realiza Investigación de los tipos de mantenimiento y elabora un cuadro comparativo donde presente su definición, ejemplos, ventajas y desventajas.",
      "obj": [
       0,
       1,
       3
      ]
     },
     {
      "tema": "Herramientas de mantenimiento remoto",
      "conceptual": "Software predictivo.\nInteligencia artificial para el diagnóstico y optimización del funcionamiento de los equipos de cómputo.",
      "procedimental": "Uso de herramientas y tecnologías de diagnóstico, orientado a la detección y solución de fallas, empleando procedimientos técnicos apropiados.\nAplicación de procedimientos de limpieza interna y externa, destinada a la preservación de la vida útil de los componentes, con el uso de técnicas seguras.",
      "actitudinal": "Compromiso con el cuidado y protección de los equipos, orientado a la prolongación de su vida útil.\nRespeto por las normas técnicas y procedimientos establecidos, destinado a mantener la integridad del equipo.",
      "indicadores": "Utiliza el software de diagnóstico con inteligencia artificial, para identificar y analizar fallas en el equipo asignado.",
      "actividades": "Explora herramientas de inteligencia artificial en el diagnóstico de fallas informáticas durante prácticas de laboratorio, siguiendo normas éticas y procedimientos sostenibles.\nRealiza taller práctico aplicando las herramientas de diagnóstico a los equipos de computadoras.\nPresenta un informe digital, registrando los resultados: síntomas y soluciones posibles.\nElabora un plan de propuesta practica que incluya: ejemplos de piezas que pueden ser reutilizadas, estrategias de reciclaje de componentes electrónicos y principios de ética profesional que un técnico debe aplicar en su trabajo.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Redes de Computadora",
  "grado": "11°",
  "horas": "4",
  "bachiller": "Tecnología Informática",
  "programa": "Redes de Computadora 11° · Actualización 2026",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos de redes de computadoras",
    "objetivos": "Describe conceptos generales sobre redes de computadora y su clasificación, reconociendo su importancia para el desarrollo de actividades diarias.\nExplora la importancia de las redes y las diferentes topologías, reconociendo sus características y funciones, necesarios para el correcto funcionamiento de las redes de computadoras, en su ámbito laboral.",
    "temas": [
     {
      "tema": "Introducción a las redes de computadoras",
      "conceptual": "Definición del concepto.\nComponentes principales.",
      "procedimental": "Descripción de conceptos de una red de computadora y sus componentes principales.",
      "actitudinal": "Valoración de un lenguaje técnico, que sea preciso al describir conceptos de redes de computadoras.\nResponsabilidad al usar las redes de computadoras de manera ética.",
      "indicadores": "Identifica que es una red de computadoras, su clasificación y aplicación en el ámbito real.",
      "actividades": "Investiga en Internet, los conceptos de una red de computadora para debatir en el aula.\nElabora un mapa conceptual en CANVA (IA), sobre los conceptos de redes de computadoras, que reflejen sus componentes, características y su importancia.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Clasificación de las redes de computadoras (según su alcance geográfico)",
      "conceptual": "Clasificación de las redes de computadoras (según su alcance geográfico).",
      "procedimental": "Distinción de redes según su alcance geográfico.\nLAN.\nWAN.\nMAN.\nComparación de las principales características de cada una de las redes LAN, MAN, WAN (velocidad, costo, tecnología).\nDar ejemplos de las características de cada tipo de red en contexto real.",
      "actitudinal": "Fomentar la actitud de evaluar objetivamente las características de cada tipo de red, considerando el contexto y las necesidades específicas de los usuarios.\nAutorreflexión sobre el impacto en la funcionalidad y el rendimiento al clasificar redes de computadoras según sus características.",
      "indicadores": "Distingue las características de redes de las computadoras de forma clara.\nDiseña en un proyecto de clase que muestre las características de las redes de computadoras utilizando una herramienta en su computadora, con exactitud tomando en cuenta lo aprendido.",
      "actividades": "Crea un cuadro comparativo (MS WORD, IA) sobre las diversas características de las redes de computadoras.\nCrea una simulación en CISCO PACKET TRACER mostrando las diversas características de cada tipo de red de computadora.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Importancia de las redes de computadoras",
      "conceptual": "Importancia de las redes de computadoras.",
      "procedimental": "Explicación sobre la importancia de las redes de computadoras para comunicar y transferir datos.\nDebate sobre el impacto de la importancia de las redes de computadoras en la sociedad moderna.",
      "actitudinal": "Aprecio por la importancia en que las redes de computadoras son usadas en el intercambio de la información.\nReflexión acerca de las implicaciones éticas y de seguridad asociadas al uso de las redes.",
      "indicadores": "Resolver situaciones de conectividad y comunicación en un entorno simulado o real siendo capaz de reconocer la importancia de una red.",
      "actividades": "Analiza casos reales o hipotéticos de situaciones que muestren la importancia del uso de una red de computadora en la transmisión de datos.\nDiseña una presentación en GAMMA (IA) de manera correcta e intuitiva que refleje controles de seguridad y los cumplimientos normativos al utilizar redes de computadoras.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Topologías de las redes de computadoras",
      "conceptual": "Anillo.\nBus.\nEstrella.\nJerárquica.\nHíbrida.",
      "procedimental": "Identificación y diseño de las principales topologías (anillo, bus, estrella, jerárquica, hibrida).\nElaboración de un esquema o una simulación de cómo los datos se transmiten en cada una de las topologías.",
      "actitudinal": "Valoración de las diferentes topologías para determinar cuál se ajusta a una necesidad específica.\nResponsabilidad en decidir cuál es la topología adecuada para brindar soluciones a diferentes escenarios hipotéticos y/o reales.\nRespeto por las ideas de los compañeros al debatir sobre las diferentes topologías de redes de computadoras.",
      "indicadores": "Diagnostica los diversos problemas de conectividad de acuerdo con la topología de red de computadora simulada o real.",
      "actividades": "Simula en CISCO PACKET TRACER diferentes topologías de red observando las funcionalidades y posibles fallas que se pueden presentar en distintos escenarios.\nComprende de forma práctica a través de un Proyecto de Clase, los conceptos de redes de computadora, topología de red, que permita desarrollar habilidades de investigación, pensamiento crítico y trabajo colaborativo.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Tecnologías de transmisión de datos",
    "objetivos": "Define el concepto de transmisión de datos, demostrando la importancia que tiene en el intercambio de información, en las tareas diarias de una red de computadoras.\nIdentifica los diversos tipos de conexión de red, reconociendo su importancia, seleccionando la alternativa más apropiada para la red de computadoras.\nAnaliza las características, similitudes y diferencias de cada tipo de tecnología de transmisión de datos, de forma correcta, valorando sus bondades, para permitir administrar una red de computadoras.",
    "temas": [
     {
      "tema": "Transmisión de datos",
      "conceptual": "Definición del concepto de transmisión de datos.\nTecnologías y conexiones de red.\nDefinición y clasificación de diferentes tipos de conexiones de red:\nCableadas.\nInalámbrica.\nFibra óptica.\nRed satelital.\nMicroondas.\nCelular.",
      "procedimental": "Reconocimiento de situaciones de la vida diaria donde se producen transmisiones de datos.\nDistinción de componentes claves en la transmisión de datos como: emisor, receptor, medio de transmisión, dato (mensaje).\nDiseño de esquemas que ilustren la transmisión de datos mostrando el recorrido de un dato (origen hasta su destino).\nIdentificación de los diferentes tipos de conexiones de red y describir sus principales características, comprendiendo su funcionamiento básico dentro de la comunicación digital.\nClasificación de las tecnologías de conexión de red (cableadas, inalámbricas, fibra óptica, satelital, microondas y celular), distinguiendo sus usos, ventajas y limitaciones en distintos escenarios.",
      "actitudinal": "Demuestra interés en comprender como se trasmiten los datos en los diferentes entornos (internet, llamadas entre otros).\nMostrar interés por las diferentes formas y métodos de transmisión de datos.\nInterés por conceptos técnicos de transmisión de datos que le permitan comprender la seguridad y privacidad de los datos al ser trasmitidos.\nValora la importancia de utilizar adecuadamente las diferentes tecnologías de conexión de red, demostrando responsabilidad en su selección y uso.\nMuestra disposición para aprender nuevas tecnologías de conectividad, manteniendo una actitud abierta, respetuosa y colaborativa durante las prácticas.",
      "indicadores": "Expresa en forma verbal y clara lo que comprende por transmisión de datos, en una red de computadora.\nCapaz de reconocer el recorrido de la transmisión de datos (desde el origen hasta el destino) de un mensaje mediante los elementos claves de comunicación haciendo uso de diferentes medios en una simulación.\nClasifica correctamente los diferentes tipos de conexiones de red, reconociendo sus características, funcionamiento y aplicaciones.\nExplica las ventajas y limitaciones de las distintas tecnologías de conexión de red, demostrando comprensión de su utilidad en diversos contextos.",
      "actividades": "Investiga en Internet (IA) sobre la transmisión de los datos en una red y realiza una síntesis en Microsoft Word, para debatir en el aula.\nAnaliza casos reales o hipotéticos de los medios de transmisión, para conocer el recorrido de la información.\nSimula en CISCO PACKET TRACER la transmisión de datos con el envío de datos en una red virtual.\nDe una lista de tarjetas con diferentes tipos de tecnología (cableadas, inalámbricas, fibra óptica, satelital, microondas, celular) clasificará por categorías y justificará brevemente cada ubicación.\nElaborará un cuadro comparativo donde describirá para cada tipo de conexión de red su velocidad aproximada, alcance, ventajas, limitaciones y el uso para el que es más recomendable.\nTambién presentará la información de forma clara y organizada.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Redes cableadas",
      "conceptual": "Redes cableadas.",
      "procedimental": "Identificación y descripción de los tipos de redes cableadas, explicando sus características, componentes y usos dentro de una infraestructura de comunicación.\nComparación de los distintos tipos de cables y conectores utilizados en redes cableadas, analizando sus funciones, ventajas y limitaciones.",
      "actitudinal": "Valoración de la importancia del orden, la precisión y el manejo responsable de los materiales utilizados en redes cableadas.\nDisposición para trabajar de forma colaborativa y cuidadosa en actividades de análisis o montaje de infraestructura de red.\nActitud crítica y reflexiva frente a la selección adecuada de cables y conectores según las necesidades técnicas.",
      "indicadores": "Identifica correctamente tipos de redes cableadas, describiendo sus elementos y aplicaciones dentro de un sistema de comunicación.\nCompara cables y conectores utilizados en redes cableadas, explicando sus diferencias y seleccionando los adecuados según el caso.\nAplica criterios básicos para reconocer la función y utilidad de cada componente dentro de una red cableada.",
      "actividades": "Cuadro comparativo:\nEl estudiante elabora un cuadro donde compare tipos de cables (UTP, STP, coaxial, fibra óptica) y sus conectores (RJ45, BNC, LC, SC).\nIdentificación práctica:\nManipula o analiza imágenes de componentes de red cableada y los clasifica según su función y uso.\nMapa conceptual:\nConstruye un mapa conceptual sobre tipos de redes cableadas y sus características principales.\nCaso práctico:\nSelecciona el tipo de cable y conector adecuado para un escenario dado (escuela, empresa, hogar), justificando su elección.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Redes de conexión inalámbricas",
      "conceptual": "Redes de conexión inalámbricas.",
      "procedimental": "Reconocimiento de las tecnologías más utilizadas en redes inalámbricas, explicando su funcionamiento general dentro de los sistemas de comunicación.\nDiferenciación de los tipos de conexiones inalámbricas según su alcance, velocidad y aplicaciones en diversos entornos.",
      "actitudinal": "Interés por conocer y explorar tecnologías inalámbricas aplicadas al entorno educativo, doméstico o empresarial.\nResponsabilidad en el uso adecuado y seguro de redes inalámbricas, considerando la seguridad digital y el acceso ético.\nDisposición para analizar y comparar tecnologías antes de seleccionar la más adecuada para una necesidad específica.",
      "indicadores": "Identifica tecnologías comunes en redes inalámbricas (Wi-Fi, Bluetooth, NFC, LTE, etc.) y explica su funcionamiento básico.\nDistingue los tipos de conexiones inalámbricas analizando su alcance, velocidad, usos y limitaciones.\nSelecciona la tecnología inalámbrica adecuada para un escenario dado, justificando su elección según criterios técnicos.",
      "actividades": "Clasificación de tecnologías:\nOrganiza una tabla comparativa con las tecnologías inalámbricas y sus características (alcance, velocidad, uso típico).\nAnálisis de escenarios:\nSe presentan distintos casos (hogar, empresa, aula, smartphone), y el estudiante elige la conexión inalámbrica más adecuada.\nMapa de redes inalámbricas:\nElabora un mapa conceptual o infografía sobre los tipos de redes inalámbricas y sus aplicaciones.\nDebate o reflexión guiada:\nDiscute en clase la importancia del uso responsable y seguro de las redes inalámbricas en la vida diaria.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Fibra óptica",
      "conceptual": "Fibra óptica.",
      "procedimental": "Reconocimiento de la fibra óptica como medio de transmisión de datos, identificando sus componentes básicos (núcleo, revestimiento, conectores).",
      "actitudinal": "Valoración del uso de tecnologías avanzadas como la fibra óptica y la conexión satelital para mejorar la comunicación y el acceso a la información.",
      "indicadores": "Describe las características principales de la fibra óptica y la distingue de otros medios de transmisión.",
      "actividades": "Cuadro comparativo:\nElabora un cuadro donde compare fibra óptica, cable de cobre y conexión satelital (medio, velocidad, distancia, uso típico).\nInfografía o mapa visual:\nDiseña una infografía sencilla explicando qué es la fibra óptica y qué es la conexión satelital, con ejemplos de uso.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Satelital",
      "conceptual": "Satelital.",
      "procedimental": "Identificación de la conexión satelital como tecnología de comunicación a larga distancia.",
      "actitudinal": "Conciencia sobre la importancia de una infraestructura de red adecuada para el desarrollo social, educativo y económico.",
      "indicadores": "Explica el funcionamiento básico de la conexión satelital y los contextos en los que se utiliza con mayor frecuencia.",
      "actividades": "Análisis de casos:\nSe presentan diferentes escenarios (escuela urbana, comunidad rural, barco en alta mar, avión, zonas sin cableado), y el estudiante indica qué tipo de conexión sería más conveniente (fibra, inalámbrica, satelital) y por qué.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Microondas",
      "conceptual": "Microondas.",
      "procedimental": "Reconocimiento de la comunicación por microondas como medio de transmisión inalámbrica, identificando su funcionamiento básico y características principales.",
      "actitudinal": "Interés por comprender cómo funcionan las tecnologías de comunicación que se usan en la vida diaria, como microondas y redes celulares.",
      "indicadores": "Describe el funcionamiento básico de la comunicación por microondas y sus aplicaciones más comunes.",
      "actividades": "Cuadro comparativo:\nCompara microondas y red celular según alcance, velocidad, aplicaciones y limitaciones.\nMapa de funcionamiento:\nRealiza un esquema donde represente cómo se transmite una señal en microondas y cómo funciona una celda en una red móvil.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Celular",
      "conceptual": "Celular.",
      "procedimental": "Identificación de la comunicación celular como sistema de transmisión móvil, explicando sus componentes básicos (torres, celdas, frecuencias).",
      "actitudinal": "Valoración del uso responsable y eficiente de los dispositivos móviles y sistemas de comunicación.\nDisposición para comparar tecnologías considerando criterios técnicos y éticos.",
      "indicadores": "Explica cómo opera la red celular, identificando sus elementos principales y su importancia en la comunicación móvil.\nCompara tecnologías de microondas y celular, destacando diferencias en velocidad, cobertura y uso.",
      "actividades": "Análisis de caso real:\nSe presenta un escenario (zona rural, centro urbano, escuela, carretera) y el estudiante selecciona qué tipo de comunicación (microondas, celular, satelital, Wi-Fi) sería más adecuada y por qué.\nPequeña investigación guiada:\nAverigua cómo se usa la tecnología celular en Panamá (4G, 5G) e identifica sus beneficios.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Proceso de transmisión de datos",
      "conceptual": "Conceptos generales.\nPor dirección de transmisión simplex.\nHalf-duplex (semidúplex).\nFull duplex (dúplex completo).\nPor modo de transmisión.\nTransmisión serie.\nTransmisión paralela.\nPor sincronización.\nTransmisión síncrona.\nTransmisión Asíncrona.\nPor método de señalización.\nTransmisión analógica.\nTransmisión digital.\nPor tipo de conexión.\nTransmisión punto a punto.\nTransmisión multipunto.\nTransmisión broadcast (difusión).\nTransmisión multicast.\nTransmisión unicast.\nPor medio de Transmisión o Transmisión por cable.\nTransmisión inalámbrica.",
      "procedimental": "Descripción de conceptos generales, así como sus componentes principales en la transmisión de datos (transmisión, sincronización, señalización, conexión).\nComparación de las principales características (velocidad, costo y tecnología) de acuerdo con los procesos de transmisión de datos.\nEjemplificación de cada tipo (transmisión, sincronización, señalización y conexión) en contextos reales.\nRealización de simulación con cada uno de los procesos de transmisión de datos antes mencionados.",
      "actitudinal": "Compromiso en obtener un aprendizaje continuo para mantenerse seguro con las nuevas tecnologías de transmisión de datos.\nActitud de cooperación en la resolución de problemas en los diferentes métodos de transmisión de datos.",
      "indicadores": "Expone las diferencias de las tecnologías de transmisión de datos (dirección de transmisión simple, modo de transmisión, síncrona, asíncrona, en serie, paralela, analógica, digital, por cable, inalámbrico, punto a punto, multipunto dentro del diseño de una red para una mejor comprensión al manejar paquetes de datos.",
      "actividades": "Investiga en Internet los procesos de transmisión de datos (por sincronización, transmisión simplex, por señalización entre otros) y lo expone en un debate para discusión en el aula de clases.\nDiseña una simulación con CISCO PACKET TRACER asignando una topología por grupo en donde explique los procesos de transmisión de datos.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Ancho de banda",
      "conceptual": "Concepto.\nClasificación según su conexión.\nPor velocidad de transmisión.\nBanda estrecha (narrowband).\nBanda ancha (broadband).\nBanda ultra ancha (ultra-broadband).\nPor tipo de conexión.\nConexiones fijas.\nConexiones móviles.\nConexiones satelitales.\nPor simetría.\nSimétrico.\nAsimétrico.",
      "procedimental": "Identificación del concepto de ancho de banda y su importancia en la transmisión de datos.\nClasificación de los tipos de ancho de banda según velocidad, conexión y simetría.\nComparación de distintas tecnologías según su rendimiento, velocidad y contexto de uso.\nAnálisis de ejemplos reales para determinar el tipo de banda o conexión adecuada.",
      "actitudinal": "Valoración de la importancia de elegir una conexión adecuada para garantizar buena comunicación digital.\nInterés en explorar tecnologías de comunicación modernas y sus beneficios en el entorno educativo y personal.\nResponsabilidad en el uso eficiente del ancho de banda para evitar saturación o mal uso de la red.",
      "indicadores": "Explica el concepto de ancho de banda y su relación con la velocidad de transmisión.\nClasifica tipos de ancho de banda (estrecha, ancha, ultra ancha) según características y aplicaciones.\nDistingue entre conexiones fijas, móviles y satelitales, describiendo sus usos.\nIdentifica si una conexión es simétrica o asimétrica a partir de sus velocidades de subida y bajada.",
      "actividades": "Cuadro comparativo:\nComparación entre banda estrecha, ancha y ultra ancha con ejemplos de uso.\nAnálisis de casos:\nSe presentan situaciones (escuela, empresa, hogar rural, streaming) y el estudiante elige el tipo de conexión más adecuado.\nIdentificación práctica:\nA partir de capturas o mediciones de velocidad, el estudiante determina si la conexión es simétrica o asimétrica.\nMapa conceptual:\nOrganiza los tipos de ancho de banda según velocidad, tipo de conexión y simetría.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Configuración de medios de comunicación",
    "objetivos": "Identifica los tipos de cables de red, valorando su importancia, para la construcción de una red.\nConfecciona cables de red par trenzado (directo, cruzado), que cumplan con las normas y sean funcionales para armar una red.\nInvestiga las normas utilizadas para la confección de cables de red, valorando la importancia de estas para la buena construcción de un cable de red.",
    "temas": [
     {
      "tema": "Descripción de cables de red",
      "conceptual": "Tipos de medios:\nCoaxiales.\nPar trenzado.\nFibra óptica.",
      "procedimental": "Identificación de los distintos cables de red (coaxial, par trenzado y fibra óptica), sus características físicas (color, longitud, diámetro), especificaciones técnicas y tipos de conectores.",
      "actitudinal": "Interés por identificar y diferenciar los distintos tipos de cables.\nValoración de la importancia de realizar conexiones correctas.",
      "indicadores": "Distingue los diferentes tipos de cables de red según su estructura interna y componente.\nCompara ventajas y desventajas de cada tipo de cable (velocidad, distancia de transmisión y costo) dentro del diseño y construcción de una red.\nRelaciona cada tipo de cable con la aplicación de red más adecuada para su uso en la construcción de la red.",
      "actividades": "Analiza a través de materiales presentes en el laboratorio, los tipos de cable de red mediante observación para identificar las características físicas de cada uno.\nPrepara un cable de red de acuerdo con el tipo de medio (coaxial, par trenzado, fibra óptica).\nVerifica la conexión y el tipo de cable usando herramientas de prueba (como tester de cables de red, pinzas crimpadoras, pela cables entre otros).\nCrea un mapa conceptual (en Mindomo, CmapTools, CANVA) donde el estudiante debe listar las principales características de los distintos cables de red en donde demuestre la diferencia entre cada uno de ellos.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Normas y Estándares",
      "conceptual": "ANSI/TIA-568 (serie TIA-568-C/D).\nANSI/TIA-569 (serie TIA-569-C/D): espacios y rutas de telecomunicaciones.\nANSI/TIA-606 (serie TIA-606-C): administración de la infraestructura de telecomunicaciones.\nANSI/TIA-607 (serie TIA-607-C): requisitos de puesta a tierra y enlace equipotencial de telecomunicaciones.",
      "procedimental": "Explicación de conceptos fundamentales como: norma, estándar, procedimiento, utilizados para cables de red.\nDescripción de pasos a seguir para aplicar normas y estándares en áreas correspondientes.",
      "actitudinal": "Conciencia sobre la importancia de normas y eestándares para actuar con iniciativa y responsabilidad.\nAyudar a los compañeros a entender y aplicar las normas y los estándares para crear un ambiente colaborativo.",
      "indicadores": "Reconocer la importancia de los estándares en el manejo y mantenimiento de una red.\nDistinguir entre cada uno de los estándares y sus respectivas configuraciones de cableado.\nAnalizar los conceptos incluidos en los estándares (codificación de colores, tipos de cableados, con sus respectivos esquemas).",
      "actividades": "Elaborar un cuadro comparativo con características técnicas y los diferentes tipos de cables y estándares (normas principales, categorías, velocidad, distancia, ventajas y desventajas, utilizando Microsoft Excel).\nEvalúa la importancia de aplicar los estándares y normas a situaciones prácticas que le permitan resolver problemas en la construcción de una red.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Medios guiados",
      "conceptual": "Cable de cobre.\nPar trenzado.\nCategorías de par trenzado.\nPar trenzado sin blindaje (UTP).\nPar trenzado con blindaje (STP).\nPar trenzado con pantalla (ScTP).\nPar trenzado con blindaje individual (FTP).\nFibra óptica.\nPor modo de propagación.\nFibra multimodo (MMF).\nFibra monomodo (SMF).",
      "procedimental": "Definición de concepto de medios guiados, proporcionando razones que validan su importancia como material físico para transmitir señales de datos (par trenzado, cable coaxial y fibra óptica).\nClasificación de herramientas del cableado estructurado (cables, tomas de usuario, conectores, placas de pared, canaletas, bandejas porta cables, regletas de conexión, abrazaderas, bridas y amarres, ductos, patch panel, rack de telecomunicaciones, etiqueta de identificación, conduits, patch cords, organizadores de cables).\nDefinir el concepto de fibra óptica y describir sus características y las ventajas sobre el cable de cobre.",
      "actitudinal": "Valoración de la importancia de los medios guiados para lograr una comunicación de datos segura y estable.\nResponsabilidad y cuidado al manipular los cables, conectores y herramientas del cableado estructurado.\nInterés por comparar el cable de cobre y la fibra óptica antes de seleccionar el medio más adecuado.",
      "indicadores": "Define con sus palabras el concepto de medios guiados y explica su importancia en la transmisión de datos.\nDistingue las categorías y los tipos de par trenzado (UTP, STP, ScTP, FTP) según su blindaje y uso.\nCompara la fibra multimodo y monomodo, y señala sus ventajas sobre el cable de cobre.\nClasifica correctamente las herramientas y los materiales del cableado estructurado según su función.",
      "actividades": "Elabora un cuadro comparativo entre el par trenzado, el cable coaxial y la fibra óptica (velocidad, distancia, costo y uso).\nObserva muestras o imágenes de cables y conectores, y los clasifica según su tipo y blindaje.\nPrepara un catálogo ilustrado de las herramientas y los materiales del cableado estructurado con su función.\nResuelve casos prácticos (hogar, escuela, empresa) y justifica el medio guiado más adecuado.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Confección de cables siguiendo normas",
      "conceptual": "Cableado directo (straight-through).\nCableado cruzado (crossover).\nCableado rollover/console.",
      "procedimental": "Elaboración de cables de red directo (straight-through), cruzado (crossover) y rollover/console, aplicando las normas de cableado estructurado y el estándar correspondiente.\nAplicación de técnicas correctas de pelado, ordenamiento, crimpado y verificación de cables de red, utilizando adecuadamente las herramientas y materiales.",
      "actitudinal": "Responsabilidad en el uso de herramientas y materiales durante la confección de cables de red, garantizando la seguridad personal y la calidad del trabajo.\nDisposición para seguir normas y estándares de cableado, demostrando orden, precisión y atención al detalle en la elaboración de los cables.\nValoración de la importancia del cableado correcto para el funcionamiento eficiente y seguro de las redes de comunicación.",
      "indicadores": "Confecciona correctamente cables de red directo, cruzado y rollover, respetando el orden de colores y el estándar correspondiente.\nUtiliza de forma adecuada las herramientas de cableado (ponchadora, pelacables, probador), evidenciando dominio del procedimiento.\nVerifica el funcionamiento de los cables confeccionados mediante pruebas de continuidad y conexión.",
      "actividades": "Práctica de laboratorio.\nElaboración de al menos un cable directo, uno cruzado y uno rollover, aplicando las normas de cableado y registrando el proceso.\nInforme técnico.\nPresentación de un informe que incluya:\nTipo de cable confeccionado.\nNorma utilizada.\nMateriales y herramientas empleadas.\nResultados de las pruebas realizadas o conclusiones sobre la importancia del cableado correcto.\nEvaluación práctica con lista de cotejo Observación del desempeño durante la confección de cables, considerando orden, precisión, cumplimiento de normas y funcionalidad del cable.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Componentes del cableado estructurado",
      "conceptual": "Subsistema de área de trabajo.\nTomas de usuario.\nPlacas de pared (face plates).\nConectores RJ-45.\nPatch cords de usuario.\nSubsistema de cableado horizontal.\nCables UTP/STP.\nCanaletas.\nBandejas portacables.\nDuctos.\nConduits.\nSubsistema de armario de telecomunicaciones.\nRack de telecomunicaciones.\nPatch panels.\nOrganizadores de cables.\nRegletas de conexión.\nSubsistema de cableado vertical.\nCables de backbone.\nCables de fibra óptica.\nComponentes auxiliares.\nEtiquetas de identificación.\nBridas y amarres.\nAbrazaderas.",
      "procedimental": "Identificación de los componentes que conforman los subsistemas del cableado estructurado (área de trabajo, cableado horizontal, armario de telecomunicaciones y cableado vertical), reconociendo su función dentro de la red.\nClasificación de los distintos tipos de cables, dispositivos y accesorios utilizados en cada subsistema del cableado estructurado, según su uso y ubicación.",
      "actitudinal": "Valoración de la importancia del cableado estructurado como base para la organización, eficiencia y mantenimiento de las redes de comunicación.\nResponsabilidad en la manipulación y reconocimiento de los componentes del cableado estructurado, demostrando cuidado y respeto por los recursos tecnológicos.\nDisposición para mantener el orden y la correcta identificación de los componentes del cableado, promoviendo buenas prácticas en instalaciones de red.",
      "indicadores": "Reconoce los componentes del subsistema de área de trabajo, cableado horizontal, armario de telecomunicaciones y cableado vertical, describiendo su función básica.\nDiferencia los tipos de cables y elementos de soporte utilizados en el cableado estructurado, según su aplicación en la red.\nRelaciona cada componente del cableado estructurado con el subsistema al que pertenece, demostrando comprensión de su organización.",
      "actividades": "Cuadro comparativo.\nElaboración de un cuadro donde el estudiante clasifique los componentes del cableado estructurado según cada subsistema y su función.\nActividad práctica guiada.\nIdentificación de componentes reales o imágenes de instalaciones de cableado estructurado, señalando su nombre y uso correspondiente.\nInforme corto o ficha técnica.\nDesarrollo de fichas técnicas de algunos componentes del cableado estructurado, indicando características, función y ubicación dentro de la red.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 4. Configuración de red",
    "objetivos": "Identifica los componentes que inciden en la configuración de una red doméstica, tomando conciencia de la importancia de estos para el buen funcionamiento de la red.\nInvestiga los pasos que se necesitan para configurar una red doméstica, valorando la importancia de éstos para lograr una buena configuración lógica de la red.",
    "temas": [
     {
      "tema": "Componentes y accesorios de las redes de computadoras domésticas",
      "conceptual": "Funcionamiento de redes de casa.",
      "procedimental": "Identificación de los componentes y accesorios que conforman una red doméstica, reconociendo su función dentro del sistema de comunicación.",
      "actitudinal": "Valoración de la importancia de las redes domésticas para la comunicación, el acceso a la información y el uso responsable de la tecnología en el hogar.",
      "indicadores": "Reconoce los componentes y accesorios de una red doméstica, describiendo su función básica.",
      "actividades": "Esquema o diagrama de red doméstica.\nElaboración de un diagrama donde se representen los componentes y la distribución de una red doméstica.\nPráctica guiada.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Configuración de red doméstica",
      "conceptual": "Definición de red doméstica.\nDiseño de una red doméstica.\nConfiguración de la red.\nNuevas tecnologías en la configuración.",
      "procedimental": "Diseño y configuración de una red doméstica básica, considerando la distribución de los equipos, el tipo de conexión y las tecnologías disponibles.",
      "actitudinal": "Responsabilidad en la configuración y uso de redes domésticas, promoviendo prácticas seguras y eficientes.\nDisposición para adaptarse al uso de nuevas tecnologías aplicadas a la configuración de redes domésticas.",
      "indicadores": "Diseña un esquema simple de red doméstica, identificando los dispositivos y tipo de conexión.\nConfigura una red doméstica básica aplicando parámetros esenciales de conexión y seguridad.",
      "actividades": "Simulación o configuración real de una red doméstica básica (cableada o inalámbrica), siguiendo instrucciones establecidas.\nActividad de investigación corta.\nInvestigación sobre nuevas tecnologías aplicadas a redes domésticas (Wi-Fi 6/6E, routers inteligentes, IoT doméstico), con exposición breve.",
      "obj": [
       0,
       1
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "12°",
  "horas": "3",
  "bachiller": "Turismo",
  "programa": "Francés 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 6. Voyages, découverte et francophonie",
    "objetivos": "L’étudiant (e) raconte ses vacances pour partager ses souvenirs personnels.\nIl /elle valorise les activités de loisirs des Français et des Panaméens afin de comparer les cultures et favoriser le respect mutuel en classe.\nIl /elle explore la diversité francophone pour développer ouverture d’esprit et empathie culturelle.\nIl /elle apprécie les différences culturelles afin de favoriser la compréhension et la médiation lors d’échanges interculturels.",
    "temas": [
     {
      "tema": "Thème 19 : Rencontres – Lexicaux",
      "conceptual": "Réactiver ses connaissances.\nLa présentation, les expressions des goûts, les passions et les loisirs.\nLes salutations chez les jeunes à l’ère du numérique / sur les réseaux sociaux.\nLes émoticônes et les abréviations dans la communication numérique.\nLe lexique du tourisme, de l’accueil, les codes culturels (saluer selon les pays, le contexte, le registre « Tu », « Vous », les malentendus lexicaux, les stéréotypes et les clichés).\nLes salutations dans les pays francophones.",
      "procedimental": "La présentation orale et échanges personnels.\nL’adaptation de la manière de saluer en fonction du contexte de communication.\nL’utilisation consciente des formules de politesse dans un contexte touristique.\nL’expression de goûts personnels à l’oral et à l’écrit.\nLa diversité des salutations dans les pays francophones.\nL’identification des codes sociolinguistiques numériques.\nCaractérisation des salutations verbales et gestuelles.\nL’utilisation du registre de langue approprié.",
      "actitudinal": "Adopte une attitude ouverte et respectueuse face aux différences culturelles.\nDéveloppe de l’aisance et de la confiance dans les interactions sociales.\nFavorise l’entraide et la cohésion au sein de la classe.\nRespecte les goûts, les origines et les intérêts des autres.\nAdopte des attitudes polies et adaptées aux situations d’accueil touristique.\nAccepte la diversité des accents et des expressions sans préjugés.\nApprécie le français comme un instrument d’accès à l’information.",
      "indicadores": "Identifie et exprime ce qu’il/elle sait déjà faire en français.\nApplique les expressions de goûts pour se communiquer.\nMet en valeur ses connaissances à travers l’interaction avec un (e) camarade.\nIdentifie correctement le registre de langue.\nComplète une auto-évaluation simple de ses acquis en français.\nParticipe aux échanges avec respect.\nReformule l'idée principale d'un document.\nCommunique sans utiliser de stéréotypes sur la culture des autres.",
      "actividades": "Réalise une carte mentale pour se présenter ou présenter quelqu’un dans la classe.\nRédige une fiche d’identité.\nPrésente son profil devant la classe.\nJeux de rôle simulant des situations de communication.\nSimule une situation d’accueil dans l’office de tourisme / réception de l’hôtel.\nLit un document diversité du français dans l'espace francophone.\nRecherche sur Internet l'histoire d'une expression typique et la présente à l'oral.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Grammaticaux",
      "conceptual": "Le présent de l’indicatif (révision) verbes réguliers / irréguliers : (aimer, être, avoir, aller, faire, vouloir, finir, choisir, pouvoir, venir, partir, lire…).\nLes groupes nominaux.\nLes articles définis et indéfinis.\nLes adjectifs qualificatifs / possessifs.\nLes prépositions (à, de, en) + villes / pays.\nLa phrase affirmative, interrogative (intonation, est-ce que…), négative : ne…pas / ne…jamais / ne…plus / ne…rien.\nLes adverbes de fréquence (souvent, parfois, toujours…).\nIntroduction du passé composé (certains verbes avec l’auxiliaire être / avoir).",
      "procedimental": "La production des énoncés oraux et écrits en utilisant les verbes réguliers et irréguliers au présent.\nLe choix des adjectifs appropriés pour décrire des personnes, des objets ou des situations.\nL’intégration des adverbes de fréquence dans des énoncés exprimant des habitudes.\nLa construction de phrases affirmatives, interrogatives et négatives cohérentes.\nL’emploi des auxiliaires « être et avoir » au présent pour former le passé composé.",
      "actitudinal": "S’engage à appliquer les règles grammaticales dans ses productions orales et écrites.\nRespecte les règles de la langue pour faciliter la compréhension.\nMontre de l’intérêt pour améliorer sa prononciation.\nTransmet ses émotions liées à ses souvenirs de voyage.",
      "indicadores": "Maîtrise la conjugaison des verbes réguliers et irréguliers du présent.\nIdentifie les erreurs de conjugaison dans les phrases au présent et les corrige.\nApplique l’accord des adjectifs dans une description.\nReformule une phrase affirmative à la forme négative avec les structures correctes.\nMobilise le lexique des vacances pour construire ses phrases au passé.\nUtilise les verbes de base pour raconter des étapes de ses vacances.",
      "actividades": "Reconnaît dans un exercice les différentes formes de phrases dans des énoncés simples.\nComplète des phrases en respectant l’accord entre l’article et le nom.\nÉlabore un itinéraire de voyage en utilisant les prépositions correctes (à, de, en) devant les villes et pays de son choix.\nRédige un court texte sur ses vacances en utilisant des verbes de base au passé composé (avoir / être) et lit sa production devant la classe.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Phonétiques",
      "conceptual": "L’accentuation et le rythme du français.\nL’intonation montante / descendante.\nLes sons liés au présent de l’indicatif.\nLa différence entre -e / -es / -ent (même prononciation).\nLes terminaisons verbales muettes : je parle, tu parles, il parle (son final identique).\nLa liaison et l’enchaînement.\nLes liaisons fréquentes : les amis, un enfant, mon ami.\nL’enchaînement consonne / voyelle.\nLes voyelles nasales /ɑ̃/, /ɛ̃/, /ɔ̃/.\nLes sons vocaliques [i], [y] et [u].",
      "procedimental": "La discrimination des intonations interrogatives et énonciatives.\nLa correspondance graphie-phonème.\nLa prononciation correcte des voyelles nasales en évitant l’articulation de la consonne finale.\nL’association des différentes graphies à un même son.\nL’intonation pour les formules de salutation.",
      "actitudinal": "S’ouvre à la diversité linguistique, en acceptant la prononciation française.\nAccepte les différences sonores entre le français et sa langue maternelle.\nPrononce correctement les voyelles orales et nasales.",
      "indicadores": "Imite les intonations des enregistrements écoutés.\nUtilise l’intonation montante pour poser des questions simples.\nReproduit les sons cibles (voyelles, nasales, enchaînements) de façon compréhensible.\nApplique la prononciation correcte du présent de l’indicatif.\nRespecte le rythme et l’accentuation du français.",
      "actividades": "Participe à un jeu de virelangues.\nChante une comptine en variant le rythme (lent / rapide) pour travailler l’enchaînement, la liaison et les voyelles nasales.\nPratique des exercices de discrimination auditive et répétitions.",
      "obj": [
       1,
       3
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Socioculturels",
      "conceptual": "La découverte de l’espace francophone.\nLe sigle OIF, le logo, les cultures, la musique, quelques spécialités francophones, les symboles, les lieux emblématiques.\nLa Francophonie au Panama.\nLes régions et les sites à visiter.\nDes personnalités francophones.",
      "procedimental": "La localisation des pays ou des régions francophones sur une carte.\nL’identification des pays francophones à partir de cartes et de supports visuels.\nLa compréhension d’une vidéo ou affiche simple sur la Francophonie.\nLa découverte des cultures francophones à travers musique et fêtes.\nLa description orale et écrite d’éléments culturels francophones.",
      "actitudinal": "Valorise le dialogue interculturel.\nDémontre de la curiosité pour les langues et les peuples.\nRespecte les langues et des cultures francophones.\nManifeste une ouverture à la diversité culturelle.\nManifeste de l’intérêt et dans la lecture des textes sur les habitudes et coutumes des pays francophones.\nÉcoute les autres camarades pendant les activités orales.",
      "indicadores": "Présente son pays francophone préféré.\nDécrit un lieu, une fête ou une personnalité francophone en utilisant un vocabulaire culturel approprié.\nExprime oralement des éléments culturels francophones avec des phrases simples.\nAssocie correctement des images à des activités et des lieux touristiques.",
      "actividades": "Élabore un support visuel pour présenter un/e artiste francophone.\nPrésente la francophonie et la place du français dans le monde.\nFait des projets interculturels avec d’autres matières.\nInterprète les expressions francophones, et fait un affiche.\nOrganise une fête des talents de la francophonie.\nRédige un court journal de voyage racontant une journée de vacances en utilisant les articulateurs chronologiques.",
      "obj": [
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Lexicaux",
      "conceptual": "Les activités des vacances, les lieux visités.\nLexique de la nature, les destinations, décrire un lieu touristique (paysages, monuments, sites emblématiques…).\nL’hébergement et transport.\nLes activités et aventures.\nLes restaurants, les repas typiques.\nLe journal de voyage : raconter une journée de vacances.\nLes différents formes de tourisme.\nLes expressions idiomatiques sur la nature.",
      "procedimental": "La description des lieux visités pendant les vacances en utilisant le passé composé et des expressions de temps.\nLa planification d’un itinéraire de voyage incluant les transports, les hébergements et la gastronomie.\nLa production d'un récit de voyage.\nLa caractérisation d'un site touristique.\nL’intégration d'expressions idiomatiques.\nLa comparaison de modes de voyage.",
      "actitudinal": "Participe activement aux activités orales et écrites liées aux vacances, avec de l’enthousiasme et respect vers les autres.\nValorise le français pour raconter des expériences personnelles.\nRespecte les habitudes alimentaires et les horaires de repas différents des siens dans les pays visités.",
      "indicadores": "Nomme des activités de vacances et des lieux visités en utilisant le lexique approprié.\nReconnaît le vocabulaire lié à l’hébergement et aux moyens de transport.\nExprime ses préférences concernant les activités de vacances.\nOrganise son récit avec des connecteurs simples (d’abord, ensuite, puis).\nReconnaît le sens de quelques expressions idiomatiques simples liées à la nature.",
      "actividades": "Classe des images de destinations selon les formes de tourisme.\nPrésente à l’oral un lieu visité pendant les vacances.\nRecherche sur Internet des expressions idiomatiques courantes liées à la nature.\nCrée un journal numérique racontant un week-end passé.\nRédige un texte court pour raconter une expérience passée.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Grammaticaux",
      "conceptual": "Le passé composé : formes, emplois et usages.\nFormation, le choix des auxiliaires, l’accord sujet / participe passé avec l’auxiliaire « être » « avoir ».\nQuelques participes passés des verbes réguliers et irréguliers.\nLes verbes pronominaux au passé composé.\nLa forme négative.\nLes articulateurs chronologiques et temps du passé (d’abord, ensuite, après, finalement, etc.).\nL’imparfait : formation, emploie verbes.\nLes verbes réguliers et irréguliers à l’imparfait.\nL’opposition imparfait / passé composé.\nLes marqueurs temporels du passé.\nLes indicateurs de temps.",
      "procedimental": "L’identification des verbes et phrases conjugués au passé composé dans un texte.\nConjugaison correcte des verbes réguliers et irréguliers / des verbes pronominaux et ceux de mouvement au passé composé.\nL’utilisation du passé composé pour raconter des événements passés dans un récit ou une conversation.\nL’emploi de l’imparfait pour décrire des souvenirs ou des habitudes passées.\nL’identification et conjugaison des verbes dans un texte narratif.\nLa révision et correction des productions écrites en portant attention à l’usage correct des connecteurs.\nL’utilisation appropriée des marqueurs temporels du passé.",
      "actitudinal": "Collabore pour reformuler un récit au passé.\nAccepte et analyse les erreurs au passé composé.\nRespecte et valorise les récits des autres.\nPrête attention aux repères temporels du récit.\nS’implique dans l’organisation de son récit.\nFait preuve de patience face aux erreurs.",
      "indicadores": "Conjugue les verbes au passé composé avec l’auxiliaire approprié.\nConstruit une phrase simple en racontant une action passée.\nIntègre des repères temporels appropriés dans la phrase.\nUtilise correctement les marqueurs temporels du passé.\nConjugue correctement les verbes à l’imparfait.\nEmploie l’imparfait pour décrire des situations passées.\nSélectionne les connecteurs logiques selon le contexte.",
      "actividades": "Partage avec la classe sa destination idéale.\nComplète un quiz en ligne au passé composé.\nPublie un court récit passé sur un outil numérique.\nConjugue les verbes à l’imparfait dans un contexte simple.\nÉcrit ou raconte oralement un souvenir d’enfance en utilisant plusieurs verbes à l’imparfait.\nComplète les phrases avec les connecteurs.\nRédige un petit dialogue en binôme au passé.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Phonétiques",
      "conceptual": "La prononciation et le rythme du récit au passé (imparfait).\nL’accentuation et le rythme du groupe verbal.\nLes voyelles orales [e] et [ɛ] dans les formes verbales.\nL’usage du « e » muet en contexte.\nLiaisons, enchaînements et consonnes finales.\nSemi-voyelles dans les verbes courants (étudier, jouer, essayer).",
      "procedimental": "L’identification des sons et accentuations du français (é/è, e muet, o fermé/ouvert, semi-voyelles) dans des mots et phrases simples.\nLa description d’un souvenir de vacances en alternant le passé composé et l’imparfait.\nProduction correcte des sons dans des phrases orales.\nPrononciation correcte des formes verbales à l’imparfait.",
      "actitudinal": "Écoute attentivement et respecte les productions orales des camarades.\nParticipe de manière activement et positivement aux activités de prononciation et de rythme.\nAccepte les corrections phonétiques avec ouverture.",
      "indicadores": "Distingue correctement les sons dans les mots entendus.\nPrononce des phrases simples au présent, passé composé ou à l’imparfait avec une accentuation et des sons compréhensibles.\nArticule distinctement les sons caractéristiques de l’imparfait.",
      "actividades": "Prononce un mini-virelangue ciblé avec précision phonétique.\nCrée une courte phrase au passé avec des mots contenant le son travaillé.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Socioculturels",
      "conceptual": "Le potentiel touristique du Panama et l’esprit d’entreprendre.\nLes atouts touristiques (1).\nLes villes, les types de tourisme et biodiversité, les montagnes, la nature et l’écotourisme.\nLes plages, loisirs, le patrimoine culturel.\nLes traditions, l’histoire et identité culturelle des peuples.\nLa nature, aventure et découvertes.\nLes activités sportives, familiales, culturelles.\nLes expressions utiles pour raconter une impression (c’était amusant, intéressant, fatigant, incroyable, drôle, magnifique…).\nLes adjectifs descriptifs (animée, moderne, historique, ensoleillée, tranquille, populaire …).",
      "procedimental": "L’identification et la description des villes touristiques du Panama.\nLa présentation des impressions, émotions et préférences liées au voyage.\nLa reconnaissance des types de tourisme et de la biodiversité du pays.\nUtilisation du lexique de la nature et de l’écotourisme.\nLa présentation des traditions, l’histoire et l’identité panaméenne avec un vocabulaire simple.\nLa présentation d’activités sportives, familiales et culturelles.",
      "actitudinal": "Apprécie la diversité culturelle des destinations touristiques.\nCollabore avec ses pairs pour produire un récit ou une présentation.\nPartage ses expériences de manière respectueuse et attentive aux autres.\nDémontre un esprit d’entreprise à travers des propositions créatives.\nCollabore de manière responsable dans des projets de groupe.",
      "indicadores": "Présente des atouts touristiques du Panama avec un vocabulaire simple et approprié.\nDécrit un lieu touristique à l’aide des adjectifs descriptifs.\nPropose une idée simple de projet touristique ou entrepreneurial.\nValorise l’image du Panama comme pays touristique et culturel.\nRespecte les consignes et les rôles attribués dans un projet de classe.\nParticipe activement aux travaux collaboratifs.",
      "actividades": "Enregistre un court récit oral à l’imparfait.\nIdentifie la prononciation du « e » muet lors de la lecture rythmée d’un poème.\nCrée une carte postale (version papier ou numérique avec Canva / PowerPoint).\nPrésente une affiche promotionnelle présentant une destination touristique du Panama avec images et adjectifs descriptifs.\nRédige un court texte promotionnel en valorisant un lieu touristique panaméen.\nJoue un rôle simulé de guide touristique ou d’entrepreneur présentant son offre à des visiteurs.\nPrésente oralement une idée simple de projet touristique (agence, circuit, activité) en groupe.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Lexicaux",
      "conceptual": "Le lexique de la technologie et réseaux sociaux.\nLes supports de communication.\nLa presse et les sujets d’actualité, le fait divers, la télé, l’Internet.\nLes médias francophones accessibles : (TV5 monde, 1jour1actu, RFI, le journal en français facile etc…).\nLe fake news, les rubriques, les applications, les émissions, les cartoons.\nLe comportement responsable en ligne.\nL’expression d’intérêt / d’opinion (je pense que, à mon avis, je trouve que, ça m’intéresse, ça m’ennuie, ça ne m’intéresse pas beaucoup…).",
      "procedimental": "L’utilisation du vocabulaire des réseaux sociaux.\nLa rédaction des messages adaptés aux codes numériques.\nL’interaction à l’oral et à l’écrit numériquement.\nL’adaptation du registre de langue en ligne.\nLa description d’un objet : la consistance/ la forme / la couleur.\nLa lecture et interprétation d’un message sur un portable.\nLa proposition de faire quelque chose, accepter et refuser.",
      "actitudinal": "Adopte une attitude responsable dans l’usage du numérique.\nRespecte les opinions lors d’échanges numériques.\nParticipe activement aux discussions sur réseaux sociaux.",
      "indicadores": "Formule son point sur l’impact des réseaux sociaux dans la vie quotidienne.\nExprime une opinion personnelle en employant des structures simples d’opinion.\nMaîtrise du vocabulaire de base : smartphone, publier, partager, vie privée, etc.\nDécrit l’usage qu’il fait de la technologie au quotidien avec les appareils utilisés (ordinateur, tablette, téléphone, etc.).\nExplique clairement les usages courants des outils numériques.",
      "actividades": "Associe chaque objet à sa fonction.\nÉcrit un petit texte pour donner son avis sur les réseaux sociaux.\nCrée une carte mentale numérique sur les outils digitaux.\nLit des articles de presse ou des magazines sur la technologie.\nExplique une règle simple de comportement responsable en ligne.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Grammaticaux",
      "conceptual": "Le futur simple : prévision, projet plus lointain (rappel).\nLes verbes de communication et d’interaction liés aux usages numériques.\nLes verbes pronominaux dans le contexte technologique.\nLes marqueurs temporels du passé (pendant, à l’époque, au siècle, dans, aujourd’hui…).\nL’expression de but et de la conséquence (afin, pour, à cause de, grâce à…).\nLes adverbes de fréquence, (tout le temps, la plupart de temps, généralement…).\nL’habitude et la négation (ne… plus, ne… rien, ne… jamais).",
      "procedimental": "La reconnaissance et distinction du futur simple en contexte.\nL’identification du temps verbal approprié selon la situation de communication.\nL’utilisation de verbes d’action, de communication et d’interaction liés aux usages numériques.\nL’emploi des verbes pronominaux dans un contexte technologique.\nL’expression de la cause et de la conséquence à l’aide de structures simples (à cause de, grâce à).",
      "actitudinal": "Montre de l’intérêt pour mieux connaître les nouvelles technologies.\nManifeste de la curiosité pour découvrir les médias francophones.",
      "indicadores": "Communique un message simple en utilisant des verbes liés au numérique.\nExprime une expérience numérique passée à l’oral ou à l’écrit.\nUtilise le téléphone et les moyens de communication immédiate de manière responsable.\nSitue correctement des événements à l’aide de marqueurs temporels.\nConstruit correctement des phrases négatives.",
      "actividades": "Associe des situations numériques à des phrases exprimant la cause ou la conséquence.\nRédige phrases cohérentes au passé composé et imparfait.\nÉlabore une ligne de temps pour décrire l’évolution d’un objet.",
      "obj": [
       0,
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Phonétiques",
      "conceptual": "Les sons fréquents dans le lexique numérique.\n/y/ – publier, musique.\n/u/ – bouton, outil.\n/w/ – wifi, web.\n/e/ – /ɛ/ → réseau / message.\nLiaisons et enchaînements.\nRythme du passé composé (j’ai publié, j’ai partagé).\nLe lexique du numérique en chansons.",
      "procedimental": "L’identification des sons phonétiques liés au numérique.\nL’articulation correcte des sons.\nL’analyse des contrastes phonétiques.\nLa compréhension du rythme et de l’intonation des phrases numériques.\nLe repérage des mots numériques dans une chanson.\nLa reproduction du rythme et de l’intonation.\nLa reconnaissance du thème principal de la chanson.",
      "actitudinal": "S’engage de façon responsable dans les échanges technologiques.\nUtilise les outils numériques avec bon sens et mesure.\nPrends de conscience des danger des dépendances dans le domaine des nouvelles technologies.\nFait preuve de responsabilité dans l’utilisation du téléphone et des outils de communication.",
      "indicadores": "Identifie les sons appris dans des mots entendus.\nPrononce des mots numériques de façon compréhensible.\nDiscrimine auditivement les sons à travers des exercices de répétition.\nUtilise correctement le vocabulaire appris.\nIdentifie le thème principal de la chanson.",
      "actividades": "Lit un petit texte sur le fake news et répond aux questions.\nPrésente oralement une chronologie à l’aide d’un support numérique.\nLit à haute voix et de manière expressive un texte bref après répétition (un petit poème, court extrait de conte...).\nAssocie des mots à leur son et répète des phrases courtes en contexte.\nÉcoute un extrait de chanson et repère les sons ciblés.\nObserve les paroles d’une chanson et surligne les mots liés au numérique.",
      "obj": [
       0,
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Socioculturels",
      "conceptual": "L’histoire de France.\nLa fête du 14 juillet.\nL’hymne nationale français.\nLes symboles de la France.\nLes goûts musicaux.\nLa chanson dans les pays francophones.\nLes personnages et évènements culturels.",
      "procedimental": "L’identification des symboles et événements historiques français.\nLa connaissance des repères historiques de la France.\nLa compréhension du sens culturel du 14 juillet et de l’hymne national.\nL’utilisation du lexique culturel et musical en contexte.",
      "actitudinal": "Manifeste de la curiosité pour l’histoire et la musique francophones.\nMontre de la confiance dans l’expression orale.\nParticipe aux activités orales.\nRespecte la parole des autres.\nCollabore dans les activités de groupe.\nRespecte les symboles et les traditions culturelles.\nMontre de l’intérêt pour la diversité musicale francophone.\nParticipe activement aux échanges interculturels.",
      "indicadores": "Reconnaît et nomme les symboles de la France.\nCompare un événement culturel français et panaméen.\nExprime une opinion simple sur une chanson francophone.\nPrésente un produit culturel de manière claire et cohérente.",
      "actividades": "Rédige un court texte sur un symbole français.\nPrésente un mini-projet de promotion culturelle (stand, affiche ou vidéo) valorisant la fête du 14 juillet.\nÉcoute et chante un extrait de la Marseillaise.\nPrésente oralement un symbole ou un personnage culturel.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Scénario 7. La planète en question : agir pour demain",
    "objetivos": "L'étudiant(e) décrit et valorise les atouts naturels, culturels et touristiques du Panama en utilisant le lexique de l’environnement, de la ville, du tourisme et les repères temporels.\nIl / elle produit des phrases et discours simples, oraux et écrits, cohérents en employant correctement l’impératif, les pronoms, la cause - conséquence et la négation.\nIl / elle améliore la prononciation et la compréhension orale du vocabulaire étudié en distinguant les sons nasals et en communiquant clairement en contexte.",
    "temas": [
     {
      "tema": "Thème 22 : Nature et environnement – Lexicaux",
      "conceptual": "La météo et les phénomènes climatiques, les saisons.\nLes catastrophes naturelles.\nLe changement climatique.\nProblèmes environnementaux actuels.\nLa pollution de l’air, de l’eau et des villes.\nLes déchets et le plastique.\nLes espèces menacées et la biodiversité.\nÉcologie et actions.\nLes gestes écologiques au quotidien.\nLe tri des déchets et le recyclage.\nLes actions écologiques : à l’école et dans la communauté réduire, réutiliser, recycler, réparer.\nLes expressions idiomatiques liés à la météo.\nLa gestion des déchets et le recyclage.\nLa protection de la biodiversité.",
      "procedimental": "L’identification de différents types de pollution et des catastrophes naturelles.\nL’application de gestes écologiques quotidiens.\nAnalyse de projets environnementaux.\nLa production des messages de sensibilisation écologique.\nL’identification et utilisation des actions dans des situations scolaires et communautaires.\nLa compréhension et emploi d’expressions idiomatiques simples liées à la météo.\nLa lecture des articles de magazines sur l’environnement.",
      "actitudinal": "Développe d’un comportement responsable et solidaire face aux enjeux écologiques.\nSe sensibilise à la biodiversité.\nRéfléchit à ses habitudes de consommation et ses gestes quotidiens.\nCollabore, respecte et prend des décisions en groupe.\nEffectue des gestes écologiques simples dans son quotidien.\nEmploie une expression liée à la météo dans une production orale ou écrite sur l’environnement.",
      "indicadores": "Nomme les catastrophes naturelles et les formes simples de pollution.\nAssocie une activité humaine à un problème environnemental.\nDécrit des gestes écologiques avec un lexique de base.\nIdentifie les principaux problèmes de déchets au Panama.\nClasse correctement les déchets selon leur type.\nAssocie une expression idiomatique à une situation écologique réelle.\nExplique avec des phrases simples l’importance du recyclage.\nReformule et transmet un message clair.",
      "actividades": "Crée une affiche numérique avec des gestes écologiques simples.\nJoue un dialogue météo avec un conseil écologique.\nPrésente la météo dans un dialogue.\nEnregistre une courte story écologique simulée (audio ou vidéo).\nExplique oralement un mini-projet écologique pour l’école ou la maison.\nÉcoute d’un court audio parlant d’un problème environnemental local.\nRépond à un quiz sur les déchets et le recyclage.\nÉcoute une chanson sur l’environnement.\nCrée un court poème ou rap écologique à l’impératif, en groupes.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Grammaticaux",
      "conceptual": "L’impératif affirmatif et négatif.\nFormes.\nL’impératif avec pronoms.\nL’obligation avec les verbes falloir et devoir.\nIl faut + infinitif.\nOn doit + infinitif.\nIl est nécessaire de + infinitif.\nLa possibilité, la permission.\nExprimer la cause et la conséquence : parce que / à cause de / grâce à / donc / alors.\nLes pronoms relatifs qui / que / où.",
      "procedimental": "L’application de l’impératif affirmatif et négatif.\nFormulation de l’obligation et nécessité.\nL’identification de la relation cause-conséquence.\nLa construction de phrases avec pronoms relatifs.",
      "actitudinal": "Développe des stratégies personnelles pour réussir un contrôle écrit.\nAdopte une attitude responsable dans les réalisations des tâches en équipes.\nRespecte les consignes collectives écologiques.\nValorise le travail collaboratif et solidaire.",
      "indicadores": "Utilise correctement l’impératif avec pronoms.\nExprime une obligation avec structure adaptée.\nRelie une cause à une conséquence clairement.\nConstruit des phrases avec pronoms relatifs simples.\nMaîtrise l’usage de qui, que, où.",
      "actividades": "Rédige des consignes écologiques avec impératif.\nLit et identifie obligations écologiques dans un texte court.\nExplique oralement une action écologique et sa conséquence.\nReformule un message écologique pour un camarade (médiation).",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Phonétiques",
      "conceptual": "[ə] – e muet : recycler, jeter, réparer.\n[e] / [ɛ] : déchets / nécessaire.\n[o] / [ɔ] : eau / pollution.\nLes graphies du son [s] et du son [z].\nGraphies possibles : s, ss, c, ç.\nLiaisons obligatoires dans consignes.",
      "procedimental": "Articulation correcte des formes impératives en respectant les sons.\nDiscrimination des sons.\nArticulation correcte des consignes à l’impératif.",
      "actitudinal": "Fait preuve de persévérance dans la correction de la production orale.\nAccepte la correction phonétique avec attitude positive.",
      "indicadores": "Articule correctement les sons ciblés en contexte.\nMaintient un rythme oral adapté.\nÉnonce des consignes orales compréhensibles.",
      "actividades": "Écoute et classe des mots du lexique écologique selon le son.\nRépète et reformule des consignes écologiques simples.\nLit et prononce un court texte intégrant les sons ciblés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Socioculturels",
      "conceptual": "Les jeunes d’aujourd’hui : relations, droits et solidarité.\nLe lexique d’amitié, émotions, respect, environnement, lutte contre le harcèlement et les discriminations, le bien-être à l’école, l’entraide, les gestes pour une vie saine.",
      "procedimental": "L’identification de situations sociales vécues par les jeunes.\nL’expression simple d’opinions, d’émotions et de besoins.\nTransmission d’un message solidaire simple.\nLa comparaison entre la vie des jeunes francophones et panaméens.\nLe partage d’une expérience personnelle ou collective liée thème social.",
      "actitudinal": "Respecte les différences et les opinions des autres.\nManifeste de l’empathie dans les échanges en classe.\nAdopte une attitude solidaire et responsable.\nMontre de l’intérêt pour réaliser des échanges authentiques avec des jeunes francophones.",
      "indicadores": "Identifie une situation sociale avec un vocabulaire simple.\nS’exprime avec confiance et respect.\nPartage un message citoyen clair et compréhensible.\nExplique ce qu’il a compris à l’aide de phrases courtes.",
      "actividades": "Repère les idées principales d’un document authentique.\nPrésente à l’oral / par écrit un thème social à partir d’un document authentique.\nMène une interview simulée simple.\nCrée une campagne numérique sur un outil technologique.\nOrganise une collecte solidaire à l’école.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Lexicaux",
      "conceptual": "Le lexique de la ville, du village, les endroits du quartier (révision).\nL’orientation et les déplacement.\nL’heure, la date et l’itinéraire.\nLes symboles et les abréviations sur les plans, les points cardinaux.\nLes transports, le code de la route, les panneaux (danger, interdiction, indication) et sécurité routière.\nLecture d’un plan et du bulletin météorologique.\nDes expressions pour diriger, orienter, inviter, accepter et refuser.",
      "procedimental": "L’utilisation du vocabulaire de la ville et de la mobilité.\nRepérage et identification de symboles sur un plan.\nLa compréhension d’instructions orales de déplacement.\nIdentification et interprétation des informations spatiales et symboliques.\nLa lecture des informations spécifiques dans un bulletin météorologique.\nL’emploie des expressions appropriées pour diriger et orienter.",
      "actitudinal": "Adopte une attitude responsable lors des déplacements.\nManifeste de la courtoisie dans l’espace public.\nParticipe à la recherche en ligne sur les significations du code de la route et des panneaux routiers et de la sécurité.\nRespecte le code de la route et les panneaux routiers et de la sécurité.\nAdopte une attitude attentive face aux consignes et indications.\nManifeste une disposition respectueuse dans les interactions sociales.",
      "indicadores": "Utilise des supports visuels simples (affiche, image, diapositive).\nSitue correctement un lieu sur un plan simple.\nDécrit oralement ou par écrit les différences entre la ville et le village.\nIndique un itinéraire avec des expressions appropriées.\nComprend des consignes liées aux transports et à la sécurité.\nExplique l’importance du code de la route et des panneaux de sécurité.\nIdentifie et interprète les symboles et abréviations sur un plan simple.",
      "actividades": "Décrit un déplacement simple à partir d’un plan illustré.\nLit et interprète un plan de quartier.\nPrésente un bulletin météo simple.\nRéalise une affiche numérique sur la sécurité routière.\nAnalyse un plan simple et localise des lieux à l’aide des symboles et des points cardinaux.\nJoue un dialogue simulé pour orienter un camarade et accepter ou refuser une invitation.\nPrésente son quartier.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Grammaticaux",
      "conceptual": "Certains verbes de déplacement au présent : (aller, venir, partir, arriver…).\nLe futur proche : projet immédiat aller + infinitif (révision).\nLe futur simple (révision).\nLes prépositions de lieu et de destination (à / au / aux / en / chez / dans / sur…).\nL’impératif (révision).\nAffirmatif et négatif pour guider ou prévenir.\nLes expressions de temps (aujourd’hui, demain, ce matin, le soir…), les adverbes de lieu (ici, là-bas, devant, derrière, près de…), les questions simples pour s’orienter.\nLe conditionnel présent.\nRègle de conjugaison.\nLa politesse, suggestion, invitation.\nLe pronom y : localisation, déplacement (révision).",
      "procedimental": "Réemploi fonctionnel du futur proche et du futur simple pour exprimer projets et prévisions.\nProduction d’énoncés fonctionnels pour indiquer un itinéraire simple.\nLa formulation de consignes et d’instructions simples à l’impératif.\nL’emploi des prépositions de lieu, de destination du pronom « y » pour localiser et se déplacer.\nL’utilisation du conditionnel présent pour formuler une demande de direction polie.",
      "actitudinal": "Manifeste de l’autonomie lors du réemploi des structures connues.\nAdopte une attitude attentive face à la correction grammaticale.\nAccepte l’erreur comme étape d’apprentissage.\nCoopère pour clarifier le sens des messages grammaticaux.\nAdopte une attitude respectueuse dans les demandes d’information.\nFait preuve de courtoisie dans les interactions orales.",
      "indicadores": "Formule, accepte ou refuse une invitation de manière adéquate.\nUtilise correctement le futur proche et le futur simple en contexte.\nUtilise les prépositions et le pronom y de manière appropriée.\nIndique un chemin en utilisant des expressions de politesse.\nFormule des suggestions simples au conditionnel présent.\nEmploie les prépositions et le pronom y de manière appropriée.",
      "actividades": "Lit un programme de sortie et identifie les structures grammaticales.\nRédige un court texte décrivant un trajet ou un projet de sortie.\nReformule les consignes grammaticales pour aider un camarade à s’orienter.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Phonétiques",
      "conceptual": "Les voyelles [a], [o], [u], [i], [y].\nLes consonnes [s], [z], [ʃ], [ʒ].\nLa lettre « s » prononcée [z] entre deux consonnes.",
      "procedimental": "La discrimination auditive des voyelles et consonnes.\nLa production phonétique contrôlée des sons dans des phrases simples.\nL’articulation des sons.",
      "actitudinal": "Développe de la confiance dans la prise de parole en français malgré les erreurs de prononciation.",
      "indicadores": "Prononce correctement [ʒ] et [j] dans un dialogue.\nÉvite les confusions lexicales et améliore la communication orale.\nDistingue correctement les sons à l’écoute de mots et de phrases simples.",
      "actividades": "Écoute des mots et phrases modèles et classe les sons entendus.\nRépète et lit à voix haute des phrases courtes en appliquant la bonne prononciation.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Socioculturels",
      "conceptual": "Découvrons le Panama autrement ! (Tourisme, culture et identités locales).\nSites naturels et patrimoniaux : le Canal de Panama, musées, parcs…\nCommunautés locales (modes de vie, traditions et identités régionales, danses, musique).\nEspaces géographiques (endroits, montagne, forêt).\nLe tourisme durable.\nPanama comme destination touristique.",
      "procedimental": "La découverte touristique des villes et villages du Panama.\nL’identification des éléments culturels et touristiques d’un lieu panaméen.\nInterprétation d’un plan ou d’une carte de la ville pour orienter un touriste.\nLocalisation précise des sites emblématiques du Panama et orientation dans l’espace urbain et géographique.\nLa recherche ressources touristiques à l’aide d’outils numériques simples.\nLa valorisation de la gastronomie et des traditions du pays.\nLa présentation d’un itinéraire ou d’un lieu pour les touristes.",
      "actitudinal": "Manifeste une ouverture à la diversité culturelle et régionale du Panama.\nRespecte les communautés locales et leur patrimoine.\nValorise la culture panaméenne.\nAdopte un engagement responsable face au tourisme et à l’environnement.\nDémontre de la curiosité pour la diversité culturelle panaméenne.\nS’implique de manière collaborative dans des projets culturels.",
      "indicadores": "Présente un site touristique avec un vocabulaire approprié.\nSitue et nomme quelques sites patrimoniaux au Panama.\nDécrit les attraits touristiques d’une région panaméenne en utilisant le vocabulaire appris.\nJustifie le choix d’un plat traditionnel en expliquant son importance culturelle et régionale.\nSuit un itinéraire simple en ville en utilisant les verbes d’orientation.\nExplique une tradition ou une pratique locale.",
      "actividades": "Choisit un site emblématique et crée un dépliant informatif.\nPrépare une recette panaméenne et la présente sur un stand simulé.\nGuide oralement un camarade jouant le touriste dans un lieu de sa ville.\nPrésente un lieu touristique après une recherche guidée simple.\nExplique un itinéraire d’une semaine dans une région.\nSimule un dialogue touristique avec un camarade.\nCrée une affiche touristique.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style",
      "conceptual": "La musique et l’identité des jeunes.\nLa mode (looks, styles, influence dans les réseaux sociaux).\nLes repas.\nLe lexique des aliments, les vêtements (révision).\nLe shopping, les soldes (avantages, risques, comparaisons).\nLes magasins.\nLes commerces en ligne.\nL’argent de poche.\nLes habitudes alimentaires des jeunes (fast-food, menus équilibrés, tendances, les restaurants).\nLes influenceurs, la publicité et les choix des jeunes.\nDes personnalités françaises de l’entrepreneuriat.\nEn gastronomie, mode, beauté / marques / culture / médias / musique / innovation scientifique.\nFaire un achat, (prix, matière, qualités d’un objet).",
      "procedimental": "L’identification et description des styles musicaux et vestimentaires des jeunes.\nLa description des habitudes de consommation.\nLa comparaison de produits, styles ou marques.\nLa formulation de souhaits et préférences liés à la mode et au shopping.\nL’expression de préférences, souhaits et choix personnels.\nAnalyse des textes des documents authentiques sur consommation chez les jeunes.\nLa présentation orale et écrite d’un produit.\nLa découverte de personnalités françaises inspirantes de l’entrepreneuriat.",
      "actitudinal": "Montre de l’intérêt pour découvrir les vêtements et les styles qui plaisent aux jeunes Français.\nManifeste une ouverture à la diversité des goûts et des styles.\nDéveloppe un esprit critique face à la publicité et aux marques.\nAdopte une attitude responsable dans ses choix de consommation.\nRespecte les opinions et les préférences des autres.\nFait preuve de curiosité envers les tendances culturelles francophones.",
      "indicadores": "Décrit ses goûts musicaux et vestimentaires.\nExprime un souhait ou une préférence.\nJustifie un choix de consommation simple et fait une comparaison des produits.\nParticipe activement à un échange sur la mode ou le shopping.\nExprime une opinion personnelle sur une personnalité inspirante de l’entrepreneuriat.",
      "actividades": "Présente oralement ses goûts musicaux et explique son choix.\nAnalyse une publicité et reformule son message.\nRédige une courte description d’un produit.\nJoue un rôle vendeur / client en classe.\nPrésente une personnalité française à l’oral et explique pourquoi cette personne l’inspire.\nAssocie une personnalité à son domaine.\nParticipe à un débat guidé sur les habitudes des jeunes.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style – Grammaticaux",
      "conceptual": "Les pronoms compléments.\nCOD / COI (le, la, les, lui, leur).\nLes adjectifs de comparaison et les superlatifs.\nComparatif : plus … que / moins … que / aussi … que.\nSuperlatif : le plus / la plus / les moins …\nLes quantités et de consommation.\nLes articles partitifs (du, de la, des).\nLe pronom “en”.\nPour montrer ou désigner.\nArticles démonstratifs (ce, cette, ces).\nLes temps verbaux.\nLe présent de l’indicatif (actions habituelles).\nLe passé composé (actions passées terminées).",
      "procedimental": "L’identification du COD et du COI dans des phrases simples.\nL’utilisation des pronoms compléments pour remplacer un nom.\nLa comparaison de produits, lieux ou habitudes à l’aide des comparatifs et superlatifs.\nLe choix approprié des articles partitifs et démonstratifs selon la situation.\nL’utilisation du pronom en pour remplacer un complément introduit par de dans des phrases simples.",
      "actitudinal": "Fait preuve de soin et d’attention dans la construction des phrases.\nManifeste une volonté de s’exprimer clairement, même avec des erreurs.\nAdopte une attitude réfléchie face aux choix grammaticaux.\nMontre de la confiance progressive dans l’utilisation des structures.\nAccepte la correction comme outil d’amélioration.\nMontre de la persévérance dans l’apprentissage de la grammaire.",
      "indicadores": "Repère correctement le COD et le COI dans des phrases simples.\nEmploie les pronoms compléments sans modifier le sens.\nFormule des comparaisons compréhensibles à l’oral et à l’écrit.\nUtilise les articles (partitifs, démonstratifs) de manière appropriée.\nUtilise en dans des phrases courtes.\nRemplace correctement un groupe nominal introduit par de et par le pronom en.",
      "actividades": "Décrit ses habitudes alimentaires en utilisant les articles partitifs.\nCompare deux objets ou styles à l’aide de comparatifs et superlatifs.\nReformule un texte court en remplaçant COD et COI par des pronoms.\nRaconte une expérience récente (sortie, achat, activité) au passé composé.\nParticipe à une interaction guidée, en mobilisant plusieurs structures grammaticales.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style – Phonétiques",
      "conceptual": "Sons & graphies travaillés :\nVoyelles nasales : /ɑ̃/ (chanson, influenceur), /ɔ̃/ (son, opinion).\nSons /ʃ/ et /ʒ/: chanson, jeune, image.\nSons /p/ – /b/ – /t/ dans plus, pub, tendance.\nVoyelles arrondies : /y/ (budget, publicité), /u/ (look, boutique).\nConsonnes finales muettes : prix, achats, vêtements.\nGroupes consonantiques : /tr/, /kr/, /pl/ (créateur, produit).",
      "procedimental": "Discrimination et production de sons liés au lexique.\nFluidité orale dans la description des habitudes alimentaires.\nMédiation orale de messages simples liés aux choix et préférences personnelles.",
      "actitudinal": "Manifeste une ouverture à la diversité des goûts et des styles de vie.\nDéveloppe progressivement sa confiance dans l’expression orale en français.\nRespecte les opinions et les choix linguistiques des autres.",
      "indicadores": "Prononce de manière intelligible les mots clés étudiés.\nReformule un message simple pour aider un camarade à comprendre.\nParticipe activement aux échanges oraux en classe.",
      "actividades": "Lit à voix haute un court texte et s’auto-corrige avec le groupe.\nExplique à un camarade le sens et la prononciation d’un mot ou d’une expression à partir d’images.\nPartage ses préférences et écoute celles des autres.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 8. Accueillir et informer le touriste",
    "objetivos": "L’étudiant (e) interagit oralement avec un touriste en utilisant un langage professionnel et des formules de politesse, dans des situations d’accueil à l’hôtel et au restaurant.\nIl / elle informe un client en mobilisant le lexique du transport, de l’hébergement et des horaires, lors d’une simulation de service touristique.\nIl / elle compare des pratiques culturelles françaises et panaméennes afin d’adapter sa communication professionnelle, à travers une situation interculturelle guidée.",
    "temas": [
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Lexicaux",
      "conceptual": "L’accueil à l’hôtel : réservation / client / réception.\nLe lexique de la communication téléphonique et numérique.\nLes expressions utiles pour voyager.\nLes nombres au-delà de 10 000.\nLes professions touristiques : réceptionniste, serveur, guide, directeur.",
      "procedimental": "L’identification des formules d’accueil utilisées à l’hôtel et au restaurant.\nL’utilisation des expressions de politesse pour accueillir un client.\nLa compréhension d’une conversation téléphonique simple.\nL’interaction fonctionnelle dans une situation d’accueil ou de commande au restaurant.\nLa production guidée d’un message court (courriel, texto ou message téléphonique simple).\nL’identification des types de transports en commun.",
      "actitudinal": "Respecte les normes et les codes du milieu touristique.\nMontre de la responsabilité dans la transmission des messages.\nValorise le travail en équipe.\nDémontre de l’empathie face aux besoins et aux demandes des clients.\nAdopte une attitude respectueuse dans les interactions formelles.\nRespecte les règles de politesse téléphonique.",
      "indicadores": "Accueille un client avec un vocabulaire adapté au contexte.\nUtilise les formules : Bonjour, Je voudrais…, Merci, Au revoir.\nPose des questions simples pour compléter une réservation.\nNomme correctement les moyens de transport.\nDistingue les types d’hébergement.\nPrésente oralement un métier du tourisme.",
      "actividades": "Joue le rôle d’accueil à la réception d’un hôtel.\nSimule une prise de commande au restaurant.\nÉcoute un message téléphonique et répond à des questions.\nÉcoute un dialogue entre un client et un réceptionniste et complète un tableau (nom, date, chambre).\nRédige un courriel de confirmation de réservation.\nPrésente un métier à l’oral.\nLit un menu court et identifie les plats et les prix.\nClasse les types d’hébergement.\nLit un courriel simple de confirmation et repère les informations principales.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Grammaticaux",
      "conceptual": "L’expression du futur (futur proche / futur simple / indicateurs de temps).\nLa politesse et demande (conditionnel présent : aimer, pouvoir, devoir).\nL’hypothèse et justification (si + présent / sensibilisation à si + imparfait / parce que).\nLes pronoms te / vous – préposition à.\nL’interrogation avec est-ce que.\nLes verbes en -DRE et -IR.",
      "procedimental": "Différenciation du futur proche et du futur simple selon la situation.\nLa formulation polie d’une demande en utilisant le conditionnel présent (je voudrais, je pourrais).\nL’expression de conditions réelles et irréelles avec « si ».\nLa justification d’actions professionnelles à l’aide de « parce que ».\nConstruction de questions fermées avec « est-ce que » / « qu’ ».",
      "actitudinal": "Ajuste son registre (tu / vous) selon la situation communicative.\nMontre de la persévérance dans l’utilisation de nouvelles structures grammaticales.\nPrend conscience de l’importance de la politesse dans la communication professionnelle.",
      "indicadores": "Situe une activité dans le temps.\nPose des questions simples pour vérifier une réservation.\nUtilise correctement le futur proche et le futur simple dans l’oral et par écrit.\nEmploie des indicateurs de temps adaptés.\nUtilise le conditionnel pour la politesse.\nJustifie une action avec parce que.",
      "actividades": "Complète des phrases avec le futur approprié.\nExplique une situation problématique.\nAssocie une cause à une conséquence.\nPose des questions à un client.\nJoue un rôle de service client.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Phonétiques",
      "conceptual": "Intonation montante / descendante des questions /des phrases affirmatives.\nRythme des phrases polies.\nLiaisons obligatoires : vous‿avez, des‿horaires.\nEnchaînements consonne-voyelle.",
      "procedimental": "Production de l’intonation correcte dans les demandes polies.\nMaîtrise de l’intonation des affirmations et des questions.\nArticulation correcte des formules de politesse.",
      "actitudinal": "Adopte un ton respectueux dans la communication orale.\nManifeste de la courtoisie par l’intonation.\nRespecte les codes oraux de la relation client.\nAccepte la correction phonétique.\nS’efforce à parler de manière compréhensible.",
      "indicadores": "Utilise une intonation appropriée aux demandes polies.\nPose des questions clairement compréhensibles.\nEffectue les liaisons appropriées.\nAméliore la fluidité du discours.",
      "actividades": "Repère les liaisons dans un texte.\nEnregistre une simulation d’accueil.\nClasse des phrases selon leur intonation.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Socioculturels",
      "conceptual": "Les pratiques culturelles et sociales : entre la France et le Panama.\nTéléphoner : usages et codes.\nLes transports en commun.\nLes types d’hébergement.\nLes horaires de travail.\nLes repas d’affaires et les pratiques professionnelles.",
      "procedimental": "L’identification des formules téléphoniques utilisées.\nReconnaissance des différences entre appels formels et informels.\nCompréhension des règles d’utilisation des transports.\nExplication du trajet simple et informe sur les transports disponibles.\nDistinction des différents types d’hébergement.\nConseil sur le choix du type d’hébergement selon les besoins.\nComparaison des offres d’hébergement et des horaires.\nInformation sur les jours de congé.",
      "actitudinal": "Respecte les règles de politesse téléphonique.\nAdopte un comportement responsable.\nFait preuve de patience dans les déplacements.\nMontre un sens de l’orientation et de l’aide.",
      "indicadores": "Sait répondre un appel téléphonique.\nNomme les différents moyens de transports.\nExplique un trajet de manière claire.\nRespecte les règles de savoir-vivre.\nUtilise un vocabulaire adapté au tourisme.\nIdentifie correctement les types d’hébergement.\nAdapte ses conseils au client.\nExplique clairement les horaires.\nComprend l’importance de la ponctualité au niveau professionnel.",
      "actividades": "Analyse un plan de métro ou de bus et explique un itinéraire à un touriste.\nClasse des types d’hébergement.\nCrée des brochures touristiques.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "DELF BLANC A2 – GROUPE PILOTE (Tourisme et Lettres)",
      "conceptual": "Préparation à une certification internationale.\nValorisation des meilleurs étudiants.",
      "procedimental": "L’identification des informations essentielles dans des documents oraux et écrits.\nLa production des messages oraux et écrits simples.",
      "actitudinal": "Manifeste une attitude de confiance et de persévérance lors de la réalisation des épreuves.\nRespecte les consignes, le temps imparti et les règles de communication pendant les simulations d’examen.",
      "indicadores": "S’exprime de manière claire et compréhensible en utilisant des structures linguistiques appropriées.",
      "actividades": "Fait des simulations régulières des épreuves de compréhension orale, écrite et de production, selon le format officiel du DELF.\nParticipe à des entraînements guidés de production orale et écrite à partir de situations communicatives authentiques.",
      "obj": [
       0
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "12°",
  "horas": "4",
  "bachiller": "Humanidades",
  "programa": "Francés 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 6. Voyages, découverte et francophonie",
    "objetivos": "L’étudiant (e) raconte ses vacances pour partager ses souvenirs personnels.\nIl /elle valorise les activités de loisirs des Français et des Panaméens afin de comparer les cultures et favoriser le respect mutuel en classe.\nIl /elle explore la diversité francophone pour développer ouverture d’esprit et empathie culturelle.\nIl /elle apprécie les différences culturelles afin de favoriser la compréhension et la médiation lors d’échanges interculturels.",
    "temas": [
     {
      "tema": "Thème 19 : Rencontres – Lexicaux",
      "conceptual": "Réactiver ses connaissances.\nLa présentation, les expressions des goûts, les passions et les loisirs.\nLes salutations chez les jeunes à l’ère du numérique / sur les réseaux sociaux.\nLes émoticônes et les abréviations dans la communication numérique.\nLe lexique du tourisme, de l’accueil, les codes culturels (saluer selon les pays, le contexte, le registre « Tu », « Vous », les malentendus lexicaux, les stéréotypes et les clichés).\nLes salutations dans les pays francophones.",
      "procedimental": "La présentation orale et échanges personnels.\nL’adaptation de la manière de saluer en fonction du contexte de communication.\nL’utilisation consciente des formules de politesse dans un contexte touristique.\nL’expression de goûts personnels à l’oral et à l’écrit.\nLa diversité des salutations dans les pays francophones.\nL’identification des codes sociolinguistiques numériques.\nCaractérisation des salutations verbales et gestuelles.\nL’utilisation du registre de langue approprié.",
      "actitudinal": "Adopte une attitude ouverte et respectueuse face aux différences culturelles.\nDéveloppe de l’aisance et de la confiance dans les interactions sociales.\nFavorise l’entraide et la cohésion au sein de la classe.\nRespecte les goûts, les origines et les intérêts des autres.\nAdopte des attitudes polies et adaptées aux situations d’accueil touristique.\nAccepte la diversité des accents et des expressions sans préjugés.\nApprécie le français comme un instrument d’accès à l’information.",
      "indicadores": "Identifie et exprime ce qu’il/elle sait déjà faire en français.\nApplique les expressions de goûts pour se communiquer.\nMet en valeur ses connaissances à travers l’interaction avec un (e) camarade.\nIdentifie correctement le registre de langue.\nComplète une auto-évaluation simple de ses acquis en français.\nParticipe aux échanges avec respect.\nReformule l'idée principale d'un document.\nCommunique sans utiliser de stéréotypes sur la culture des autres.",
      "actividades": "Réalise une carte mentale pour se présenter ou présenter quelqu’un dans la classe.\nRédige une fiche d’identité.\nPrésente son profil devant la classe.\nJeux de rôle simulant des situations de communication.\nSimule une situation d’accueil dans l’office de tourisme / réception de l’hôtel.\nLit un document diversité du français dans l'espace francophone.\nRecherche sur Internet l'histoire d'une expression typique et la présente à l'oral.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Grammaticaux",
      "conceptual": "Le présent de l’indicatif (révision) verbes réguliers / irréguliers : (aimer, être, avoir, aller, faire, vouloir, finir, choisir, pouvoir, venir, partir, lire…).\nLes groupes nominaux.\nLes articles définis et indéfinis.\nLes adjectifs qualificatifs / possessifs.\nLes prépositions (à, de, en) + villes / pays.\nLa phrase affirmative, interrogative (intonation, est-ce que…), négative : ne…pas / ne…jamais / ne…plus / ne…rien.\nLes adverbes de fréquence (souvent, parfois, toujours…).\nIntroduction du passé composé (certains verbes avec l’auxiliaire être / avoir).",
      "procedimental": "La production des énoncés oraux et écrits en utilisant les verbes réguliers et irréguliers au présent.\nLe choix des adjectifs appropriés pour décrire des personnes, des objets ou des situations.\nL’intégration des adverbes de fréquence dans des énoncés exprimant des habitudes.\nLa construction de phrases affirmatives, interrogatives et négatives cohérentes.\nL’emploi des auxiliaires « être et avoir » au présent pour former le passé composé.",
      "actitudinal": "S’engage à appliquer les règles grammaticales dans ses productions orales et écrites.\nRespecte les règles de la langue pour faciliter la compréhension.\nMontre de l’intérêt pour améliorer sa prononciation.\nTransmet ses émotions liées à ses souvenirs de voyage.",
      "indicadores": "Maîtrise la conjugaison des verbes réguliers et irréguliers du présent.\nIdentifie les erreurs de conjugaison dans les phrases au présent et les corrige.\nApplique l’accord des adjectifs dans une description.\nReformule une phrase affirmative à la forme négative avec les structures correctes.\nMobilise le lexique des vacances pour construire ses phrases au passé.\nUtilise les verbes de base pour raconter des étapes de ses vacances.",
      "actividades": "Reconnaît dans un exercice les différentes formes de phrases dans des énoncés simples.\nComplète des phrases en respectant l’accord entre l’article et le nom.\nÉlabore un itinéraire de voyage en utilisant les prépositions correctes (à, de, en) devant les villes et pays de son choix.\nRédige un court texte sur ses vacances en utilisant des verbes de base au passé composé (avoir / être) et lit sa production devant la classe.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Phonétiques",
      "conceptual": "L’accentuation et le rythme du français.\nL’intonation montante / descendante.\nLes sons liés au présent de l’indicatif.\nLa différence entre -e / -es / -ent (même prononciation).\nLes terminaisons verbales muettes : je parle, tu parles, il parle (son final identique).\nLa liaison et l’enchaînement.\nLes liaisons fréquentes : les amis, un enfant, mon ami.\nL’enchaînement consonne / voyelle.\nLes voyelles nasales /ɑ̃/, /ɛ̃/, /ɔ̃/.\nLes sons vocaliques [i], [y] et [u].",
      "procedimental": "La discrimination des intonations interrogatives et énonciatives.\nLa correspondance graphie-phonème.\nLa prononciation correcte des voyelles nasales en évitant l’articulation de la consonne finale.\nL’association des différentes graphies à un même son.\nL’intonation pour les formules de salutation.",
      "actitudinal": "S’ouvre à la diversité linguistique, en acceptant la prononciation française.\nAccepte les différences sonores entre le français et sa langue maternelle.\nPrononce correctement les voyelles orales et nasales.",
      "indicadores": "Imite les intonations des enregistrements écoutés.\nUtilise l’intonation montante pour poser des questions simples.\nReproduit les sons cibles (voyelles, nasales, enchaînements) de façon compréhensible.\nApplique la prononciation correcte du présent de l’indicatif.\nRespecte le rythme et l’accentuation du français.",
      "actividades": "Participe à un jeu de virelangues.\nChante une comptine en variant le rythme (lent / rapide) pour travailler l’enchaînement, la liaison et les voyelles nasales.\nPratique des exercices de discrimination auditive et répétitions.",
      "obj": [
       1,
       3
      ]
     },
     {
      "tema": "Thème 19 : Rencontres – Socioculturels",
      "conceptual": "La découverte de l’espace francophone.\nLe sigle OIF, le logo, les cultures, la musique, quelques spécialités francophones, les symboles, les lieux emblématiques.\nLa Francophonie au Panama.\nLes régions et les sites à visiter.\nDes personnalités francophones.",
      "procedimental": "La localisation des pays ou des régions francophones sur une carte.\nL’identification des pays francophones à partir de cartes et de supports visuels.\nLa compréhension d’une vidéo ou affiche simple sur la Francophonie.\nLa découverte des cultures francophones à travers musique et fêtes.\nLa description orale et écrite d’éléments culturels francophones.",
      "actitudinal": "Valorise le dialogue interculturel.\nDémontre de la curiosité pour les langues et les peuples.\nRespecte les langues et des cultures francophones.\nManifeste une ouverture à la diversité culturelle.\nManifeste de l’intérêt et dans la lecture des textes sur les habitudes et coutumes des pays francophones.\nÉcoute les autres camarades pendant les activités orales.",
      "indicadores": "Présente son pays francophone préféré.\nDécrit un lieu, une fête ou une personnalité francophone en utilisant un vocabulaire culturel approprié.\nExprime oralement des éléments culturels francophones avec des phrases simples.\nAssocie correctement des images à des activités et des lieux touristiques.",
      "actividades": "Élabore un support visuel pour présenter un/e artiste francophone.\nPrésente la francophonie et la place du français dans le monde.\nFait des projets interculturels avec d’autres matières.\nInterprète les expressions francophones, et fait un affiche.\nOrganise une fête des talents de la francophonie.\nRédige un court journal de voyage racontant une journée de vacances en utilisant les articulateurs chronologiques.",
      "obj": [
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Lexicaux",
      "conceptual": "Les activités des vacances, les lieux visités.\nLexique de la nature, les destinations, décrire un lieu touristique (paysages, monuments, sites emblématiques…).\nL’hébergement et transport.\nLes activités et aventures.\nLes restaurants, les repas typiques.\nLe journal de voyage : raconter une journée de vacances.\nLes différents formes de tourisme.\nLes expressions idiomatiques sur la nature.",
      "procedimental": "La description des lieux visités pendant les vacances en utilisant le passé composé et des expressions de temps.\nLa planification d’un itinéraire de voyage incluant les transports, les hébergements et la gastronomie.\nLa production d'un récit de voyage.\nLa caractérisation d'un site touristique.\nL’intégration d'expressions idiomatiques.\nLa comparaison de modes de voyage.",
      "actitudinal": "Participe activement aux activités orales et écrites liées aux vacances, avec de l’enthousiasme et respect vers les autres.\nValorise le français pour raconter des expériences personnelles.\nRespecte les habitudes alimentaires et les horaires de repas différents des siens dans les pays visités.",
      "indicadores": "Nomme des activités de vacances et des lieux visités en utilisant le lexique approprié.\nReconnaît le vocabulaire lié à l’hébergement et aux moyens de transport.\nExprime ses préférences concernant les activités de vacances.\nOrganise son récit avec des connecteurs simples (d’abord, ensuite, puis).\nReconnaît le sens de quelques expressions idiomatiques simples liées à la nature.",
      "actividades": "Classe des images de destinations selon les formes de tourisme.\nPrésente à l’oral un lieu visité pendant les vacances.\nRecherche sur Internet des expressions idiomatiques courantes liées à la nature.\nCrée un journal numérique racontant un week-end passé.\nRédige un texte court pour raconter une expérience passée.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Grammaticaux",
      "conceptual": "Le passé composé : formes, emplois et usages.\nFormation, le choix des auxiliaires, l’accord sujet / participe passé avec l’auxiliaire « être » « avoir ».\nQuelques participes passés des verbes réguliers et irréguliers.\nLes verbes pronominaux au passé composé.\nLa forme négative.\nLes articulateurs chronologiques et temps du passé (d’abord, ensuite, après, finalement, etc.).\nL’imparfait : formation, emploie verbes.\nLes verbes réguliers et irréguliers à l’imparfait.\nL’opposition imparfait / passé composé.\nLes marqueurs temporels du passé.\nLes indicateurs de temps.",
      "procedimental": "L’identification des verbes et phrases conjugués au passé composé dans un texte.\nConjugaison correcte des verbes réguliers et irréguliers / des verbes pronominaux et ceux de mouvement au passé composé.\nL’utilisation du passé composé pour raconter des événements passés dans un récit ou une conversation.\nL’emploi de l’imparfait pour décrire des souvenirs ou des habitudes passées.\nL’identification et conjugaison des verbes dans un texte narratif.\nLa révision et correction des productions écrites en portant attention à l’usage correct des connecteurs.\nL’utilisation appropriée des marqueurs temporels du passé.",
      "actitudinal": "Collabore pour reformuler un récit au passé.\nAccepte et analyse les erreurs au passé composé.\nRespecte et valorise les récits des autres.\nPrête attention aux repères temporels du récit.\nS’implique dans l’organisation de son récit.\nFait preuve de patience face aux erreurs.",
      "indicadores": "Conjugue les verbes au passé composé avec l’auxiliaire approprié.\nConstruit une phrase simple en racontant une action passée.\nIntègre des repères temporels appropriés dans la phrase.\nUtilise correctement les marqueurs temporels du passé.\nConjugue correctement les verbes à l’imparfait.\nEmploie l’imparfait pour décrire des situations passées.\nSélectionne les connecteurs logiques selon le contexte.",
      "actividades": "Partage avec la classe sa destination idéale.\nComplète un quiz en ligne au passé composé.\nPublie un court récit passé sur un outil numérique.\nConjugue les verbes à l’imparfait dans un contexte simple.\nÉcrit ou raconte oralement un souvenir d’enfance en utilisant plusieurs verbes à l’imparfait.\nComplète les phrases avec les connecteurs.\nRédige un petit dialogue en binôme au passé.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Phonétiques",
      "conceptual": "La prononciation et le rythme du récit au passé (imparfait).\nL’accentuation et le rythme du groupe verbal.\nLes voyelles orales [e] et [ɛ] dans les formes verbales.\nL’usage du « e » muet en contexte.\nLiaisons, enchaînements et consonnes finales.\nSemi-voyelles dans les verbes courants (étudier, jouer, essayer).",
      "procedimental": "L’identification des sons et accentuations du français (é/è, e muet, o fermé/ouvert, semi-voyelles) dans des mots et phrases simples.\nLa description d’un souvenir de vacances en alternant le passé composé et l’imparfait.\nProduction correcte des sons dans des phrases orales.\nPrononciation correcte des formes verbales à l’imparfait.",
      "actitudinal": "Écoute attentivement et respecte les productions orales des camarades.\nParticipe de manière activement et positivement aux activités de prononciation et de rythme.\nAccepte les corrections phonétiques avec ouverture.",
      "indicadores": "Distingue correctement les sons dans les mots entendus.\nPrononce des phrases simples au présent, passé composé ou à l’imparfait avec une accentuation et des sons compréhensibles.\nArticule distinctement les sons caractéristiques de l’imparfait.",
      "actividades": "Prononce un mini-virelangue ciblé avec précision phonétique.\nCrée une courte phrase au passé avec des mots contenant le son travaillé.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 20 : Souvenirs de vacances – Socioculturels",
      "conceptual": "Le potentiel touristique du Panama et l’esprit d’entreprendre.\nLes atouts touristiques (1).\nLes villes, les types de tourisme et biodiversité, les montagnes, la nature et l’écotourisme.\nLes plages, loisirs, le patrimoine culturel.\nLes traditions, l’histoire et identité culturelle des peuples.\nLa nature, aventure et découvertes.\nLes activités sportives, familiales, culturelles.\nLes expressions utiles pour raconter une impression (c’était amusant, intéressant, fatigant, incroyable, drôle, magnifique…).\nLes adjectifs descriptifs (animée, moderne, historique, ensoleillée, tranquille, populaire …).",
      "procedimental": "L’identification et la description des villes touristiques du Panama.\nLa présentation des impressions, émotions et préférences liées au voyage.\nLa reconnaissance des types de tourisme et de la biodiversité du pays.\nUtilisation du lexique de la nature et de l’écotourisme.\nLa présentation des traditions, l’histoire et l’identité panaméenne avec un vocabulaire simple.\nLa présentation d’activités sportives, familiales et culturelles.",
      "actitudinal": "Apprécie la diversité culturelle des destinations touristiques.\nCollabore avec ses pairs pour produire un récit ou une présentation.\nPartage ses expériences de manière respectueuse et attentive aux autres.\nDémontre un esprit d’entreprise à travers des propositions créatives.\nCollabore de manière responsable dans des projets de groupe.",
      "indicadores": "Présente des atouts touristiques du Panama avec un vocabulaire simple et approprié.\nDécrit un lieu touristique à l’aide des adjectifs descriptifs.\nPropose une idée simple de projet touristique ou entrepreneurial.\nValorise l’image du Panama comme pays touristique et culturel.\nRespecte les consignes et les rôles attribués dans un projet de classe.\nParticipe activement aux travaux collaboratifs.",
      "actividades": "Enregistre un court récit oral à l’imparfait.\nIdentifie la prononciation du « e » muet lors de la lecture rythmée d’un poème.\nCrée une carte postale (version papier ou numérique avec Canva / PowerPoint).\nPrésente une affiche promotionnelle présentant une destination touristique du Panama avec images et adjectifs descriptifs.\nRédige un court texte promotionnel en valorisant un lieu touristique panaméen.\nJoue un rôle simulé de guide touristique ou d’entrepreneur présentant son offre à des visiteurs.\nPrésente oralement une idée simple de projet touristique (agence, circuit, activité) en groupe.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Lexicaux",
      "conceptual": "Le lexique de la technologie et réseaux sociaux.\nLes supports de communication.\nLa presse et les sujets d’actualité, le fait divers, la télé, l’Internet.\nLes médias francophones accessibles : (TV5 monde, 1jour1actu, RFI, le journal en français facile etc…).\nLe fake news, les rubriques, les applications, les émissions, les cartoons.\nLe comportement responsable en ligne.\nL’expression d’intérêt / d’opinion (je pense que, à mon avis, je trouve que, ça m’intéresse, ça m’ennuie, ça ne m’intéresse pas beaucoup…).",
      "procedimental": "L’utilisation du vocabulaire des réseaux sociaux.\nLa rédaction des messages adaptés aux codes numériques.\nL’interaction à l’oral et à l’écrit numériquement.\nL’adaptation du registre de langue en ligne.\nLa description d’un objet : la consistance/ la forme / la couleur.\nLa lecture et interprétation d’un message sur un portable.\nLa proposition de faire quelque chose, accepter et refuser.",
      "actitudinal": "Adopte une attitude responsable dans l’usage du numérique.\nRespecte les opinions lors d’échanges numériques.\nParticipe activement aux discussions sur réseaux sociaux.",
      "indicadores": "Formule son point sur l’impact des réseaux sociaux dans la vie quotidienne.\nExprime une opinion personnelle en employant des structures simples d’opinion.\nMaîtrise du vocabulaire de base : smartphone, publier, partager, vie privée, etc.\nDécrit l’usage qu’il fait de la technologie au quotidien avec les appareils utilisés (ordinateur, tablette, téléphone, etc.).\nExplique clairement les usages courants des outils numériques.",
      "actividades": "Associe chaque objet à sa fonction.\nÉcrit un petit texte pour donner son avis sur les réseaux sociaux.\nCrée une carte mentale numérique sur les outils digitaux.\nLit des articles de presse ou des magazines sur la technologie.\nExplique une règle simple de comportement responsable en ligne.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Grammaticaux",
      "conceptual": "Le futur simple : prévision, projet plus lointain (rappel).\nLes verbes de communication et d’interaction liés aux usages numériques.\nLes verbes pronominaux dans le contexte technologique.\nLes marqueurs temporels du passé (pendant, à l’époque, au siècle, dans, aujourd’hui…).\nL’expression de but et de la conséquence (afin, pour, à cause de, grâce à…).\nLes adverbes de fréquence, (tout le temps, la plupart de temps, généralement…).\nL’habitude et la négation (ne… plus, ne… rien, ne… jamais).",
      "procedimental": "La reconnaissance et distinction du futur simple en contexte.\nL’identification du temps verbal approprié selon la situation de communication.\nL’utilisation de verbes d’action, de communication et d’interaction liés aux usages numériques.\nL’emploi des verbes pronominaux dans un contexte technologique.\nL’expression de la cause et de la conséquence à l’aide de structures simples (à cause de, grâce à).",
      "actitudinal": "Montre de l’intérêt pour mieux connaître les nouvelles technologies.\nManifeste de la curiosité pour découvrir les médias francophones.",
      "indicadores": "Communique un message simple en utilisant des verbes liés au numérique.\nExprime une expérience numérique passée à l’oral ou à l’écrit.\nUtilise le téléphone et les moyens de communication immédiate de manière responsable.\nSitue correctement des événements à l’aide de marqueurs temporels.\nConstruit correctement des phrases négatives.",
      "actividades": "Associe des situations numériques à des phrases exprimant la cause ou la conséquence.\nRédige phrases cohérentes au passé composé et imparfait.\nÉlabore une ligne de temps pour décrire l’évolution d’un objet.",
      "obj": [
       0,
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Phonétiques",
      "conceptual": "Les sons fréquents dans le lexique numérique.\n/y/ – publier, musique.\n/u/ – bouton, outil.\n/w/ – wifi, web.\n/e/ – /ɛ/ → réseau / message.\nLiaisons et enchaînements.\nRythme du passé composé (j’ai publié, j’ai partagé).\nLe lexique du numérique en chansons.",
      "procedimental": "L’identification des sons phonétiques liés au numérique.\nL’articulation correcte des sons.\nL’analyse des contrastes phonétiques.\nLa compréhension du rythme et de l’intonation des phrases numériques.\nLe repérage des mots numériques dans une chanson.\nLa reproduction du rythme et de l’intonation.\nLa reconnaissance du thème principal de la chanson.",
      "actitudinal": "S’engage de façon responsable dans les échanges technologiques.\nUtilise les outils numériques avec bon sens et mesure.\nPrends de conscience des danger des dépendances dans le domaine des nouvelles technologies.\nFait preuve de responsabilité dans l’utilisation du téléphone et des outils de communication.",
      "indicadores": "Identifie les sons appris dans des mots entendus.\nPrononce des mots numériques de façon compréhensible.\nDiscrimine auditivement les sons à travers des exercices de répétition.\nUtilise correctement le vocabulaire appris.\nIdentifie le thème principal de la chanson.",
      "actividades": "Lit un petit texte sur le fake news et répond aux questions.\nPrésente oralement une chronologie à l’aide d’un support numérique.\nLit à haute voix et de manière expressive un texte bref après répétition (un petit poème, court extrait de conte...).\nAssocie des mots à leur son et répète des phrases courtes en contexte.\nÉcoute un extrait de chanson et repère les sons ciblés.\nObserve les paroles d’une chanson et surligne les mots liés au numérique.",
      "obj": [
       0,
       1,
       2,
       3
      ]
     },
     {
      "tema": "Thème 21 : La technologie et les réseaux sociaux : vivre ensemble à l’univers numérique – Socioculturels",
      "conceptual": "L’histoire de France.\nLa fête du 14 juillet.\nL’hymne nationale français.\nLes symboles de la France.\nLes goûts musicaux.\nLa chanson dans les pays francophones.\nLes personnages et évènements culturels.",
      "procedimental": "L’identification des symboles et événements historiques français.\nLa connaissance des repères historiques de la France.\nLa compréhension du sens culturel du 14 juillet et de l’hymne national.\nL’utilisation du lexique culturel et musical en contexte.",
      "actitudinal": "Manifeste de la curiosité pour l’histoire et la musique francophones.\nMontre de la confiance dans l’expression orale.\nParticipe aux activités orales.\nRespecte la parole des autres.\nCollabore dans les activités de groupe.\nRespecte les symboles et les traditions culturelles.\nMontre de l’intérêt pour la diversité musicale francophone.\nParticipe activement aux échanges interculturels.",
      "indicadores": "Reconnaît et nomme les symboles de la France.\nCompare un événement culturel français et panaméen.\nExprime une opinion simple sur une chanson francophone.\nPrésente un produit culturel de manière claire et cohérente.",
      "actividades": "Rédige un court texte sur un symbole français.\nPrésente un mini-projet de promotion culturelle (stand, affiche ou vidéo) valorisant la fête du 14 juillet.\nÉcoute et chante un extrait de la Marseillaise.\nPrésente oralement un symbole ou un personnage culturel.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Scénario 7. La planète en question : agir pour demain",
    "objetivos": "L'étudiant(e) décrit et valorise les atouts naturels, culturels et touristiques du Panama en utilisant le lexique de l’environnement, de la ville, du tourisme et les repères temporels.\nIl / elle produit des phrases et discours simples, oraux et écrits, cohérents en employant correctement l’impératif, les pronoms, la cause - conséquence et la négation.\nIl / elle améliore la prononciation et la compréhension orale du vocabulaire étudié en distinguant les sons nasals et en communiquant clairement en contexte.",
    "temas": [
     {
      "tema": "Thème 22 : Nature et environnement – Lexicaux",
      "conceptual": "La météo et les phénomènes climatiques, les saisons.\nLes catastrophes naturelles.\nLe changement climatique.\nProblèmes environnementaux actuels.\nLa pollution de l’air, de l’eau et des villes.\nLes déchets et le plastique.\nLes espèces menacées et la biodiversité.\nÉcologie et actions.\nLes gestes écologiques au quotidien.\nLe tri des déchets et le recyclage.\nLes actions écologiques : à l’école et dans la communauté réduire, réutiliser, recycler, réparer.\nLes expressions idiomatiques liés à la météo.\nLa gestion des déchets et le recyclage.\nLa protection de la biodiversité.",
      "procedimental": "L’identification de différents types de pollution et des catastrophes naturelles.\nL’application de gestes écologiques quotidiens.\nAnalyse de projets environnementaux.\nLa production des messages de sensibilisation écologique.\nL’identification et utilisation des actions dans des situations scolaires et communautaires.\nLa compréhension et emploi d’expressions idiomatiques simples liées à la météo.\nLa lecture des articles de magazines sur l’environnement.",
      "actitudinal": "Développe d’un comportement responsable et solidaire face aux enjeux écologiques.\nSe sensibilise à la biodiversité.\nRéfléchit à ses habitudes de consommation et ses gestes quotidiens.\nCollabore, respecte et prend des décisions en groupe.\nEffectue des gestes écologiques simples dans son quotidien.\nEmploie une expression liée à la météo dans une production orale ou écrite sur l’environnement.",
      "indicadores": "Nomme les catastrophes naturelles et les formes simples de pollution.\nAssocie une activité humaine à un problème environnemental.\nDécrit des gestes écologiques avec un lexique de base.\nIdentifie les principaux problèmes de déchets au Panama.\nClasse correctement les déchets selon leur type.\nAssocie une expression idiomatique à une situation écologique réelle.\nExplique avec des phrases simples l’importance du recyclage.\nReformule et transmet un message clair.",
      "actividades": "Crée une affiche numérique avec des gestes écologiques simples.\nJoue un dialogue météo avec un conseil écologique.\nPrésente la météo dans un dialogue.\nEnregistre une courte story écologique simulée (audio ou vidéo).\nExplique oralement un mini-projet écologique pour l’école ou la maison.\nÉcoute d’un court audio parlant d’un problème environnemental local.\nRépond à un quiz sur les déchets et le recyclage.\nÉcoute une chanson sur l’environnement.\nCrée un court poème ou rap écologique à l’impératif, en groupes.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Grammaticaux",
      "conceptual": "L’impératif affirmatif et négatif.\nFormes.\nL’impératif avec pronoms.\nL’obligation avec les verbes falloir et devoir.\nIl faut + infinitif.\nOn doit + infinitif.\nIl est nécessaire de + infinitif.\nLa possibilité, la permission.\nExprimer la cause et la conséquence : parce que / à cause de / grâce à / donc / alors.\nLes pronoms relatifs qui / que / où.",
      "procedimental": "L’application de l’impératif affirmatif et négatif.\nFormulation de l’obligation et nécessité.\nL’identification de la relation cause-conséquence.\nLa construction de phrases avec pronoms relatifs.",
      "actitudinal": "Développe des stratégies personnelles pour réussir un contrôle écrit.\nAdopte une attitude responsable dans les réalisations des tâches en équipes.\nRespecte les consignes collectives écologiques.\nValorise le travail collaboratif et solidaire.",
      "indicadores": "Utilise correctement l’impératif avec pronoms.\nExprime une obligation avec structure adaptée.\nRelie une cause à une conséquence clairement.\nConstruit des phrases avec pronoms relatifs simples.\nMaîtrise l’usage de qui, que, où.",
      "actividades": "Rédige des consignes écologiques avec impératif.\nLit et identifie obligations écologiques dans un texte court.\nExplique oralement une action écologique et sa conséquence.\nReformule un message écologique pour un camarade (médiation).",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Phonétiques",
      "conceptual": "[ə] – e muet : recycler, jeter, réparer.\n[e] / [ɛ] : déchets / nécessaire.\n[o] / [ɔ] : eau / pollution.\nLes graphies du son [s] et du son [z].\nGraphies possibles : s, ss, c, ç.\nLiaisons obligatoires dans consignes.",
      "procedimental": "Articulation correcte des formes impératives en respectant les sons.\nDiscrimination des sons.\nArticulation correcte des consignes à l’impératif.",
      "actitudinal": "Fait preuve de persévérance dans la correction de la production orale.\nAccepte la correction phonétique avec attitude positive.",
      "indicadores": "Articule correctement les sons ciblés en contexte.\nMaintient un rythme oral adapté.\nÉnonce des consignes orales compréhensibles.",
      "actividades": "Écoute et classe des mots du lexique écologique selon le son.\nRépète et reformule des consignes écologiques simples.\nLit et prononce un court texte intégrant les sons ciblés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 22 : Nature et environnement – Socioculturels",
      "conceptual": "Les jeunes d’aujourd’hui : relations, droits et solidarité.\nLe lexique d’amitié, émotions, respect, environnement, lutte contre le harcèlement et les discriminations, le bien-être à l’école, l’entraide, les gestes pour une vie saine.",
      "procedimental": "L’identification de situations sociales vécues par les jeunes.\nL’expression simple d’opinions, d’émotions et de besoins.\nTransmission d’un message solidaire simple.\nLa comparaison entre la vie des jeunes francophones et panaméens.\nLe partage d’une expérience personnelle ou collective liée thème social.",
      "actitudinal": "Respecte les différences et les opinions des autres.\nManifeste de l’empathie dans les échanges en classe.\nAdopte une attitude solidaire et responsable.\nMontre de l’intérêt pour réaliser des échanges authentiques avec des jeunes francophones.",
      "indicadores": "Identifie une situation sociale avec un vocabulaire simple.\nS’exprime avec confiance et respect.\nPartage un message citoyen clair et compréhensible.\nExplique ce qu’il a compris à l’aide de phrases courtes.",
      "actividades": "Repère les idées principales d’un document authentique.\nPrésente à l’oral / par écrit un thème social à partir d’un document authentique.\nMène une interview simulée simple.\nCrée une campagne numérique sur un outil technologique.\nOrganise une collecte solidaire à l’école.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Lexicaux",
      "conceptual": "Le lexique de la ville, du village, les endroits du quartier (révision).\nL’orientation et les déplacement.\nL’heure, la date et l’itinéraire.\nLes symboles et les abréviations sur les plans, les points cardinaux.\nLes transports, le code de la route, les panneaux (danger, interdiction, indication) et sécurité routière.\nLecture d’un plan et du bulletin météorologique.\nDes expressions pour diriger, orienter, inviter, accepter et refuser.",
      "procedimental": "L’utilisation du vocabulaire de la ville et de la mobilité.\nRepérage et identification de symboles sur un plan.\nLa compréhension d’instructions orales de déplacement.\nIdentification et interprétation des informations spatiales et symboliques.\nLa lecture des informations spécifiques dans un bulletin météorologique.\nL’emploie des expressions appropriées pour diriger et orienter.",
      "actitudinal": "Adopte une attitude responsable lors des déplacements.\nManifeste de la courtoisie dans l’espace public.\nParticipe à la recherche en ligne sur les significations du code de la route et des panneaux routiers et de la sécurité.\nRespecte le code de la route et les panneaux routiers et de la sécurité.\nAdopte une attitude attentive face aux consignes et indications.\nManifeste une disposition respectueuse dans les interactions sociales.",
      "indicadores": "Utilise des supports visuels simples (affiche, image, diapositive).\nSitue correctement un lieu sur un plan simple.\nDécrit oralement ou par écrit les différences entre la ville et le village.\nIndique un itinéraire avec des expressions appropriées.\nComprend des consignes liées aux transports et à la sécurité.\nExplique l’importance du code de la route et des panneaux de sécurité.\nIdentifie et interprète les symboles et abréviations sur un plan simple.",
      "actividades": "Décrit un déplacement simple à partir d’un plan illustré.\nLit et interprète un plan de quartier.\nPrésente un bulletin météo simple.\nRéalise une affiche numérique sur la sécurité routière.\nAnalyse un plan simple et localise des lieux à l’aide des symboles et des points cardinaux.\nJoue un dialogue simulé pour orienter un camarade et accepter ou refuser une invitation.\nPrésente son quartier.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Grammaticaux",
      "conceptual": "Certains verbes de déplacement au présent : (aller, venir, partir, arriver…).\nLe futur proche : projet immédiat aller + infinitif (révision).\nLe futur simple (révision).\nLes prépositions de lieu et de destination (à / au / aux / en / chez / dans / sur…).\nL’impératif (révision).\nAffirmatif et négatif pour guider ou prévenir.\nLes expressions de temps (aujourd’hui, demain, ce matin, le soir…), les adverbes de lieu (ici, là-bas, devant, derrière, près de…), les questions simples pour s’orienter.\nLe conditionnel présent.\nRègle de conjugaison.\nLa politesse, suggestion, invitation.\nLe pronom y : localisation, déplacement (révision).",
      "procedimental": "Réemploi fonctionnel du futur proche et du futur simple pour exprimer projets et prévisions.\nProduction d’énoncés fonctionnels pour indiquer un itinéraire simple.\nLa formulation de consignes et d’instructions simples à l’impératif.\nL’emploi des prépositions de lieu, de destination du pronom « y » pour localiser et se déplacer.\nL’utilisation du conditionnel présent pour formuler une demande de direction polie.",
      "actitudinal": "Manifeste de l’autonomie lors du réemploi des structures connues.\nAdopte une attitude attentive face à la correction grammaticale.\nAccepte l’erreur comme étape d’apprentissage.\nCoopère pour clarifier le sens des messages grammaticaux.\nAdopte une attitude respectueuse dans les demandes d’information.\nFait preuve de courtoisie dans les interactions orales.",
      "indicadores": "Formule, accepte ou refuse une invitation de manière adéquate.\nUtilise correctement le futur proche et le futur simple en contexte.\nUtilise les prépositions et le pronom y de manière appropriée.\nIndique un chemin en utilisant des expressions de politesse.\nFormule des suggestions simples au conditionnel présent.\nEmploie les prépositions et le pronom y de manière appropriée.",
      "actividades": "Lit un programme de sortie et identifie les structures grammaticales.\nRédige un court texte décrivant un trajet ou un projet de sortie.\nReformule les consignes grammaticales pour aider un camarade à s’orienter.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Phonétiques",
      "conceptual": "Les voyelles [a], [o], [u], [i], [y].\nLes consonnes [s], [z], [ʃ], [ʒ].\nLa lettre « s » prononcée [z] entre deux consonnes.",
      "procedimental": "La discrimination auditive des voyelles et consonnes.\nLa production phonétique contrôlée des sons dans des phrases simples.\nL’articulation des sons.",
      "actitudinal": "Développe de la confiance dans la prise de parole en français malgré les erreurs de prononciation.",
      "indicadores": "Prononce correctement [ʒ] et [j] dans un dialogue.\nÉvite les confusions lexicales et améliore la communication orale.\nDistingue correctement les sons à l’écoute de mots et de phrases simples.",
      "actividades": "Écoute des mots et phrases modèles et classe les sons entendus.\nRépète et lit à voix haute des phrases courtes en appliquant la bonne prononciation.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 23 : Sortons en ville ! – Socioculturels",
      "conceptual": "Découvrons le Panama autrement ! (Tourisme, culture et identités locales).\nSites naturels et patrimoniaux : le Canal de Panama, musées, parcs…\nCommunautés locales (modes de vie, traditions et identités régionales, danses, musique).\nEspaces géographiques (endroits, montagne, forêt).\nLe tourisme durable.\nPanama comme destination touristique.",
      "procedimental": "La découverte touristique des villes et villages du Panama.\nL’identification des éléments culturels et touristiques d’un lieu panaméen.\nInterprétation d’un plan ou d’une carte de la ville pour orienter un touriste.\nLocalisation précise des sites emblématiques du Panama et orientation dans l’espace urbain et géographique.\nLa recherche ressources touristiques à l’aide d’outils numériques simples.\nLa valorisation de la gastronomie et des traditions du pays.\nLa présentation d’un itinéraire ou d’un lieu pour les touristes.",
      "actitudinal": "Manifeste une ouverture à la diversité culturelle et régionale du Panama.\nRespecte les communautés locales et leur patrimoine.\nValorise la culture panaméenne.\nAdopte un engagement responsable face au tourisme et à l’environnement.\nDémontre de la curiosité pour la diversité culturelle panaméenne.\nS’implique de manière collaborative dans des projets culturels.",
      "indicadores": "Présente un site touristique avec un vocabulaire approprié.\nSitue et nomme quelques sites patrimoniaux au Panama.\nDécrit les attraits touristiques d’une région panaméenne en utilisant le vocabulaire appris.\nJustifie le choix d’un plat traditionnel en expliquant son importance culturelle et régionale.\nSuit un itinéraire simple en ville en utilisant les verbes d’orientation.\nExplique une tradition ou une pratique locale.",
      "actividades": "Choisit un site emblématique et crée un dépliant informatif.\nPrépare une recette panaméenne et la présente sur un stand simulé.\nGuide oralement un camarade jouant le touriste dans un lieu de sa ville.\nPrésente un lieu touristique après une recherche guidée simple.\nExplique un itinéraire d’une semaine dans une région.\nSimule un dialogue touristique avec un camarade.\nCrée une affiche touristique.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style",
      "conceptual": "La musique et l’identité des jeunes.\nLa mode (looks, styles, influence dans les réseaux sociaux).\nLes repas.\nLe lexique des aliments, les vêtements (révision).\nLe shopping, les soldes (avantages, risques, comparaisons).\nLes magasins.\nLes commerces en ligne.\nL’argent de poche.\nLes habitudes alimentaires des jeunes (fast-food, menus équilibrés, tendances, les restaurants).\nLes influenceurs, la publicité et les choix des jeunes.\nDes personnalités françaises de l’entrepreneuriat.\nEn gastronomie, mode, beauté / marques / culture / médias / musique / innovation scientifique.\nFaire un achat, (prix, matière, qualités d’un objet).",
      "procedimental": "L’identification et description des styles musicaux et vestimentaires des jeunes.\nLa description des habitudes de consommation.\nLa comparaison de produits, styles ou marques.\nLa formulation de souhaits et préférences liés à la mode et au shopping.\nL’expression de préférences, souhaits et choix personnels.\nAnalyse des textes des documents authentiques sur consommation chez les jeunes.\nLa présentation orale et écrite d’un produit.\nLa découverte de personnalités françaises inspirantes de l’entrepreneuriat.",
      "actitudinal": "Montre de l’intérêt pour découvrir les vêtements et les styles qui plaisent aux jeunes Français.\nManifeste une ouverture à la diversité des goûts et des styles.\nDéveloppe un esprit critique face à la publicité et aux marques.\nAdopte une attitude responsable dans ses choix de consommation.\nRespecte les opinions et les préférences des autres.\nFait preuve de curiosité envers les tendances culturelles francophones.",
      "indicadores": "Décrit ses goûts musicaux et vestimentaires.\nExprime un souhait ou une préférence.\nJustifie un choix de consommation simple et fait une comparaison des produits.\nParticipe activement à un échange sur la mode ou le shopping.\nExprime une opinion personnelle sur une personnalité inspirante de l’entrepreneuriat.",
      "actividades": "Présente oralement ses goûts musicaux et explique son choix.\nAnalyse une publicité et reformule son message.\nRédige une courte description d’un produit.\nJoue un rôle vendeur / client en classe.\nPrésente une personnalité française à l’oral et explique pourquoi cette personne l’inspire.\nAssocie une personnalité à son domaine.\nParticipe à un débat guidé sur les habitudes des jeunes.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style – Grammaticaux",
      "conceptual": "Les pronoms compléments.\nCOD / COI (le, la, les, lui, leur).\nLes adjectifs de comparaison et les superlatifs.\nComparatif : plus … que / moins … que / aussi … que.\nSuperlatif : le plus / la plus / les moins …\nLes quantités et de consommation.\nLes articles partitifs (du, de la, des).\nLe pronom “en”.\nPour montrer ou désigner.\nArticles démonstratifs (ce, cette, ces).\nLes temps verbaux.\nLe présent de l’indicatif (actions habituelles).\nLe passé composé (actions passées terminées).",
      "procedimental": "L’identification du COD et du COI dans des phrases simples.\nL’utilisation des pronoms compléments pour remplacer un nom.\nLa comparaison de produits, lieux ou habitudes à l’aide des comparatifs et superlatifs.\nLe choix approprié des articles partitifs et démonstratifs selon la situation.\nL’utilisation du pronom en pour remplacer un complément introduit par de dans des phrases simples.",
      "actitudinal": "Fait preuve de soin et d’attention dans la construction des phrases.\nManifeste une volonté de s’exprimer clairement, même avec des erreurs.\nAdopte une attitude réfléchie face aux choix grammaticaux.\nMontre de la confiance progressive dans l’utilisation des structures.\nAccepte la correction comme outil d’amélioration.\nMontre de la persévérance dans l’apprentissage de la grammaire.",
      "indicadores": "Repère correctement le COD et le COI dans des phrases simples.\nEmploie les pronoms compléments sans modifier le sens.\nFormule des comparaisons compréhensibles à l’oral et à l’écrit.\nUtilise les articles (partitifs, démonstratifs) de manière appropriée.\nUtilise en dans des phrases courtes.\nRemplace correctement un groupe nominal introduit par de et par le pronom en.",
      "actividades": "Décrit ses habitudes alimentaires en utilisant les articles partitifs.\nCompare deux objets ou styles à l’aide de comparatifs et superlatifs.\nReformule un texte court en remplaçant COD et COI par des pronoms.\nRaconte une expérience récente (sortie, achat, activité) au passé composé.\nParticipe à une interaction guidée, en mobilisant plusieurs structures grammaticales.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 24 : Moi, mes choix, mon style – Phonétiques",
      "conceptual": "Sons & graphies travaillés :\nVoyelles nasales : /ɑ̃/ (chanson, influenceur), /ɔ̃/ (son, opinion).\nSons /ʃ/ et /ʒ/: chanson, jeune, image.\nSons /p/ – /b/ – /t/ dans plus, pub, tendance.\nVoyelles arrondies : /y/ (budget, publicité), /u/ (look, boutique).\nConsonnes finales muettes : prix, achats, vêtements.\nGroupes consonantiques : /tr/, /kr/, /pl/ (créateur, produit).",
      "procedimental": "Discrimination et production de sons liés au lexique.\nFluidité orale dans la description des habitudes alimentaires.\nMédiation orale de messages simples liés aux choix et préférences personnelles.",
      "actitudinal": "Manifeste une ouverture à la diversité des goûts et des styles de vie.\nDéveloppe progressivement sa confiance dans l’expression orale en français.\nRespecte les opinions et les choix linguistiques des autres.",
      "indicadores": "Prononce de manière intelligible les mots clés étudiés.\nReformule un message simple pour aider un camarade à comprendre.\nParticipe activement aux échanges oraux en classe.",
      "actividades": "Lit à voix haute un court texte et s’auto-corrige avec le groupe.\nExplique à un camarade le sens et la prononciation d’un mot ou d’une expression à partir d’images.\nPartage ses préférences et écoute celles des autres.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 8. Accueillir et informer le touriste",
    "objetivos": "L’étudiant (e) interagit oralement avec un touriste en utilisant un langage professionnel et des formules de politesse, dans des situations d’accueil à l’hôtel et au restaurant.\nIl / elle informe un client en mobilisant le lexique du transport, de l’hébergement et des horaires, lors d’une simulation de service touristique.\nIl / elle compare des pratiques culturelles françaises et panaméennes afin d’adapter sa communication professionnelle, à travers une situation interculturelle guidée.",
    "temas": [
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Lexicaux",
      "conceptual": "L’accueil à l’hôtel : réservation / client / réception.\nLe lexique de la communication téléphonique et numérique.\nLes expressions utiles pour voyager.\nLes nombres au-delà de 10 000.\nLes professions touristiques : réceptionniste, serveur, guide, directeur.",
      "procedimental": "L’identification des formules d’accueil utilisées à l’hôtel et au restaurant.\nL’utilisation des expressions de politesse pour accueillir un client.\nLa compréhension d’une conversation téléphonique simple.\nL’interaction fonctionnelle dans une situation d’accueil ou de commande au restaurant.\nLa production guidée d’un message court (courriel, texto ou message téléphonique simple).\nL’identification des types de transports en commun.",
      "actitudinal": "Respecte les normes et les codes du milieu touristique.\nMontre de la responsabilité dans la transmission des messages.\nValorise le travail en équipe.\nDémontre de l’empathie face aux besoins et aux demandes des clients.\nAdopte une attitude respectueuse dans les interactions formelles.\nRespecte les règles de politesse téléphonique.",
      "indicadores": "Accueille un client avec un vocabulaire adapté au contexte.\nUtilise les formules : Bonjour, Je voudrais…, Merci, Au revoir.\nPose des questions simples pour compléter une réservation.\nNomme correctement les moyens de transport.\nDistingue les types d’hébergement.\nPrésente oralement un métier du tourisme.",
      "actividades": "Joue le rôle d’accueil à la réception d’un hôtel.\nSimule une prise de commande au restaurant.\nÉcoute un message téléphonique et répond à des questions.\nÉcoute un dialogue entre un client et un réceptionniste et complète un tableau (nom, date, chambre).\nRédige un courriel de confirmation de réservation.\nPrésente un métier à l’oral.\nLit un menu court et identifie les plats et les prix.\nClasse les types d’hébergement.\nLit un courriel simple de confirmation et repère les informations principales.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Grammaticaux",
      "conceptual": "L’expression du futur (futur proche / futur simple / indicateurs de temps).\nLa politesse et demande (conditionnel présent : aimer, pouvoir, devoir).\nL’hypothèse et justification (si + présent / sensibilisation à si + imparfait / parce que).\nLes pronoms te / vous – préposition à.\nL’interrogation avec est-ce que.\nLes verbes en -DRE et -IR.",
      "procedimental": "Différenciation du futur proche et du futur simple selon la situation.\nLa formulation polie d’une demande en utilisant le conditionnel présent (je voudrais, je pourrais).\nL’expression de conditions réelles et irréelles avec « si ».\nLa justification d’actions professionnelles à l’aide de « parce que ».\nConstruction de questions fermées avec « est-ce que » / « qu’ ».",
      "actitudinal": "Ajuste son registre (tu / vous) selon la situation communicative.\nMontre de la persévérance dans l’utilisation de nouvelles structures grammaticales.\nPrend conscience de l’importance de la politesse dans la communication professionnelle.",
      "indicadores": "Situe une activité dans le temps.\nPose des questions simples pour vérifier une réservation.\nUtilise correctement le futur proche et le futur simple dans l’oral et par écrit.\nEmploie des indicateurs de temps adaptés.\nUtilise le conditionnel pour la politesse.\nJustifie une action avec parce que.",
      "actividades": "Complète des phrases avec le futur approprié.\nExplique une situation problématique.\nAssocie une cause à une conséquence.\nPose des questions à un client.\nJoue un rôle de service client.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Phonétiques",
      "conceptual": "Intonation montante / descendante des questions /des phrases affirmatives.\nRythme des phrases polies.\nLiaisons obligatoires : vous‿avez, des‿horaires.\nEnchaînements consonne-voyelle.",
      "procedimental": "Production de l’intonation correcte dans les demandes polies.\nMaîtrise de l’intonation des affirmations et des questions.\nArticulation correcte des formules de politesse.",
      "actitudinal": "Adopte un ton respectueux dans la communication orale.\nManifeste de la courtoisie par l’intonation.\nRespecte les codes oraux de la relation client.\nAccepte la correction phonétique.\nS’efforce à parler de manière compréhensible.",
      "indicadores": "Utilise une intonation appropriée aux demandes polies.\nPose des questions clairement compréhensibles.\nEffectue les liaisons appropriées.\nAméliore la fluidité du discours.",
      "actividades": "Repère les liaisons dans un texte.\nEnregistre une simulation d’accueil.\nClasse des phrases selon leur intonation.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 25 : L’art d’accueillir en français – Socioculturels",
      "conceptual": "Les pratiques culturelles et sociales : entre la France et le Panama.\nTéléphoner : usages et codes.\nLes transports en commun.\nLes types d’hébergement.\nLes horaires de travail.\nLes repas d’affaires et les pratiques professionnelles.",
      "procedimental": "L’identification des formules téléphoniques utilisées.\nReconnaissance des différences entre appels formels et informels.\nCompréhension des règles d’utilisation des transports.\nExplication du trajet simple et informe sur les transports disponibles.\nDistinction des différents types d’hébergement.\nConseil sur le choix du type d’hébergement selon les besoins.\nComparaison des offres d’hébergement et des horaires.\nInformation sur les jours de congé.",
      "actitudinal": "Respecte les règles de politesse téléphonique.\nAdopte un comportement responsable.\nFait preuve de patience dans les déplacements.\nMontre un sens de l’orientation et de l’aide.",
      "indicadores": "Sait répondre un appel téléphonique.\nNomme les différents moyens de transports.\nExplique un trajet de manière claire.\nRespecte les règles de savoir-vivre.\nUtilise un vocabulaire adapté au tourisme.\nIdentifie correctement les types d’hébergement.\nAdapte ses conseils au client.\nExplique clairement les horaires.\nComprend l’importance de la ponctualité au niveau professionnel.",
      "actividades": "Analyse un plan de métro ou de bus et explique un itinéraire à un touriste.\nClasse des types d’hébergement.\nCrée des brochures touristiques.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "DELF BLANC A2 – GROUPE PILOTE (Tourisme et Lettres)",
      "conceptual": "Préparation à une certification internationale.\nValorisation des meilleurs étudiants.",
      "procedimental": "L’identification des informations essentielles dans des documents oraux et écrits.\nLa production des messages oraux et écrits simples.",
      "actitudinal": "Manifeste une attitude de confiance et de persévérance lors de la réalisation des épreuves.\nRespecte les consignes, le temps imparti et les règles de communication pendant les simulations d’examen.",
      "indicadores": "S’exprime de manière claire et compréhensible en utilisant des structures linguistiques appropriées.",
      "actividades": "Fait des simulations régulières des épreuves de compréhension orale, écrite et de production, selon le format officiel du DELF.\nParticipe à des entraînements guidés de production orale et écrite à partir de situations communicatives authentiques.",
      "obj": [
       0
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "10°",
  "horas": "3",
  "bachiller": "Turismo",
  "programa": "Francés 10° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 0. « Mon premier contact : rythme, sons et culture »",
    "objetivos": "L’apprenant (e) acquiert un lexique fondamental en langue française lui permettant de comprendre et participer à des échanges simples, dans diverses situations de communication.\nIl / elle utilise des structures grammaticales élémentaires pour la production de phrases simples et cohérentes, à partir de modèles linguistiques et de supports visuels.\nIl / elle discrimine, les sons de base du français afin de développer une prononciation compréhensible, par l’écoute, l’imitation et la répétition d’enregistrements authentiques.\nIl / elle découvre des éléments culturels fondamentaux de l’espace francophone afin de démontrer une attitude respectueuse face à faits culturels.",
    "temas": [
     {
      "tema": "Thème 1 : Faisons connaissance ! – Lexicaux",
      "conceptual": "L’alphabet / les accents.\nLa présentation (se présenter / présenter quelqu’un / dire l’âge).\nLes salutations (saluer et prendre congé).\nLa communication en classe.\nL’identité personnelle.\nLa politesse.\nLe matériel scolaire et quelques objets électroniques.\nLes consignes.\nLes nombres de 0 à 69.\nL’âge, l’adresse, la date.\nLes jours de la semaine et les mois de l’année.\nQuelques pays / nationalités / métiers / langues.",
      "procedimental": "L’utilisation appropriée des expressions dans des dialogues simples.\nLa production de messages courts à l’oral sur les données personnelles.\nLa prononciation de l’alphabet pour épeler son nom.\nLa communication et la compréhension des consignes.\nLa découverte et mémorisation des nombres.\nL’identification des objets de la classe.\nLa découverte de différents formules pour demander la date.\nL’emploi des chiffres et des mois pour indiquer la date de son anniversaire.\nL’identification des pronoms personnels et la conjugaison de s’appeler.",
      "actitudinal": "Participe à la salutation en français.\nS’intéresse aux mœurs françaises dans la salutation.\nDit la date correctement dans des situations scolaires ou quotidiennes.\nFait preuve de concentration des nombres à l’oral.\nDéveloppe la confiance en soi-même devant la classe en se présentant lui-même ou un(e) camarade.\nMontre l’intérêt au thème.\nRespecte les règles des verbes.\nManifeste une attitude de respect envers ses camarades et l’enseignant(e).\nFait preuve de confiance en soi.",
      "indicadores": "Se présente et introduit quelqu’un en utilisant des structures simples.\nIdentifie les objets de la classe de manière satisfaisante.\nPrononce les nombres et les dates de manière appropriée.\nComprend les consignes et les expressions vues à l’oral et à l’écrit.\nS’exprime avec ses camarades en utilisant ses premiers mots appris en français.\nMet les éléments d’une phrase dans le bon ordre : le verbe, l’adjectif, l’article et le pronom personnel.\nÉcrit un mail pour se présenter.\nEmploie dans ses communications spontanées le vocabulaire de base appris en classe.",
      "actividades": "Participe à (l’écoute) des mini-dialogues enregistrés (audio ou vidéo) pour pratiquer les salutations et la présentation.\nSe présente à l’aide d’un support numérique simple.\nFabrique une affiche pour se présenter ou présenter ses copains.\nFormule à l’oral la date du jour ou une date donnée pour le professeur(e).\nExplique en langue maternelle, puis en français simple, une salutation ou une expression de politesse.\nClassifie à l’écrit les objets selon le genre et le nombre.\nSe présente et présente un camarade (à l’oral).\nPrésente ce qu’il / elle aime à l’aide d’images et d’émoticônes.\nÉlabore une carte mentale illustrée (photos/images) sur ses goûts et l’explique devant la classe.\nCrée une courte affiche numérique présentant une personne fictive avec c’est / ce sont, les nationalités et les préférences.\nRemplit une fiche d’identité scolaire avec des informations simples.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Grammaticaux",
      "conceptual": "Les pronoms personnels sujets.\nL’emploi de tu / vous.\nLe pronom on = nous.\nLes verbes : être / avoir / s’appeler / habiter.\nLes prépositions : en / au / aux, à + nom de ville.\nL’accord des adjectifs de nationalité / qualificatifs.\nLes questions simples (Qu’est-ce que c’est, Qui est-ce ? Est-ce que / qu’).\nLes déterminants : définis et indéfinis.\nLe genre et nombre des adjectifs.\nCaractériser un objet avec « C’est… /Ce sont / Voilà… Voici + nom ».\nQuelques verbes réguliers au présent de l’indicatif (parler, aimer, adorer, détester, préférer).\nLa forme « il y a / il n’y a pas ».\nL’adjectif interrogatif – quel / quels/ quelle / quelles.\nLa négation avec : être / avoir.",
      "procedimental": "L’utilisation appropriée des verbes être, avoir, et habiter au présent de l’indicatif.\nL’emploi du verbe habiter avec les prépositions en, au, à, aux.\nL’association du verbe être avec les adjectifs de nationalité selon le genre et le nombre.\nLa formulation de questions simples.\nL’identification des déterminants définis et indéfinis.\nLa distinction du singulier et du pluriel dans les groupes nominaux.\nLa reconnaissance du genre des noms (masculin / féminin).\nL’emploi des expressions « C’est… / Ce sont… » comme réponse à la question « Qu’est-ce que c’est ? ».\nL’utilisation de quelques verbes fréquents du présent de l’indicatif dans des phrases simples.",
      "actitudinal": "Adopte une attitude d’ouverture face aux pratiques culturelles françaises.\nCoopère avec ses camarades dans les activités de groupe à l’oral.\nAccepte l’erreur comme partie intégrante de l’apprentissage d’une langue.\nRespecte les productions linguistiques de ses pairs.\nS’entraîne au singulier et au pluriel.\nÉcoute la prononciation du vocabulaire.\nMontre l’intérêt au thème.",
      "indicadores": "Conjugue correctement les verbes à l’écrit.\nClasse les objets en genre et en nombre.\nParticipe au jeu d’identification des objets de la classe à l’aide des articles.\nConjugue correctement les verbes selon le sujet.\nEmploie les verbes dans des phrases simples et compréhensibles.\nSe présente et présente quelqu’un en utilisant correctement les verbes étudiés.\nPose et comprend des questions simples.\nUtilise les expressions « C’est / Ce sont » pour identifier des personnes ou des objets.\nEmploie correctement les déterminants et le genre des noms dans des phrases simples.",
      "actividades": "Complète des exercices sur une plateforme numérique (Quizizz, Liveworksheets, word wall games) pour pratiquer les déterminants et le genre.\nTransforme des phrases / textes avec les noms et les adjectifs au féminin / masculin / pluriel.\nClasse des mots selon le déterminant correct.\nConjugue les verbes dans une phrase.\nLit un texte simple et répond aux questions.\nRemet des phrases dans l’ordre.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Phonétiques",
      "conceptual": "Épeler des mots (nom / prénom etc…).\nLe rythme et l'intonation du français.\nLes sons [y] et [u].\nLes consonnes muettes en fin de verbe.\nLa liaison avec les articles.\nLa liaison entre le sujet et le verbe.\nLes consonnes finales muettes.\nLe son [wa].\nLes voyelles nasales [ɑ̃], [ɛ̃], [ɔ̃].",
      "procedimental": "La discrimination à l’oral des sons dans des mots simples.\nL’épellation correcte de mots (nom, prénom, mots familiers).\nLa perception et la reproduction du rythme et de l’intonation français.\nLa discrimination et la prononciation des sons [u] et [y], [ɑ̃], [ɛ̃], [ɔ̃].\nL’identification des consonnes finales muettes, notamment en fin de verbe.\nLa réalisation de la liaison entre le sujet et le verbe dans un contexte proposé.",
      "actitudinal": "Démontre une attitude attentive lors des activités phonétiques.\nS’exprime à l’oral sans crainte de l’erreur.\nRespecte le rythme d’apprentissage de ses camarades.\nFait preuve de persévérance dans l’amélioration de sa prononciation.\nAccepte les différences culturelles et valorise la diversité de la classe.\nDémontre une attitude d’ouverture et de respect envers les cultures francophones.\nValorise la diversité linguistique et culturelle.\nDéveloppe un sentiment de curiosité et d’intérêt pour l’apprentissage du français.\nFait preuve d’empathie et de tolérance face aux différences culturelles.",
      "indicadores": "Associe correctement la graphie au son entendu.\nDiscrimine le son [le] et le son [lə].\nÉpelle correctement son nom et des mots simples.\nDistingue et prononce correctement les sons [u] et [y].\nReproduit le rythme et l’intonation de phrases courtes.\nPrononce les liaisons étudiées dans des expressions proposées.\nReconnaît les consonnes finales muettes.\nDistingue les formes verbales conjuguées du verbe être qui se prononcent de la même façon.\nUtilise le vouvoiement et le tutoiement dans les situations de communication de la vie quotidienne.",
      "actividades": "Entoure un mot quand il / elle entend les sons.\nParticipe activement aux jeux phonétiques et activités collectives.\nLit à voix haute des mots simples.\nRépète des mots et des phrases en chœur pour renforcer la confiance orale.\nImite le rythme, l’intonation et les liaisons à partir de courtes vidéos ou enregistrements.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Socioculturels",
      "conceptual": "La Francophonie.\nLogo, définition, importance.\nLecture des textes.\nQuelques pays et régions francophones dans le monde.\nL’importance du français.\nComme langue internationale et du tourisme / langue de communication.\nLes valeurs, vivre-ensemble.\nLe respect des cultures et des différences.\nLa politesse dans les pays francophones.\nLes personnalités du monde francophone.\nLes drapeaux de quelques pays francophones.",
      "procedimental": "La reconnaissance de la diversité linguistique et culturelle de la Francophonie.\nL’identification de la France sur une carte et de ses régions.\nLa compréhension du rôle et de l’importance du français comme langue de communication internationale.\nLa comparaison simple entre des éléments culturels francophones et ceux de son propre pays (médiation culturelle).\nLa découverte de quelques éléments de la culture francophone.",
      "actitudinal": "Participe avec engagement aux échanges culturels proposés en classe.\nDéveloppe la confiance en soi pour décrire et s’exprimer à l’oral.\nManifeste de l’empathie face à l’état physique ou émotionnel des autres.\nS’entraîne à décrire quelqu’un.\nRespecte la diversité physique et les différences individuelles.\nCoopère avec ses copains dans des tâches descriptives et créatives.\nAdopte une attitude proactive et créative face aux activités proposées.\nManifeste de la confiance en se présentant et en saluant poliment dans divers contextes.",
      "indicadores": "Identifie la France et quelques pays francophones sur une carte mondiale.\nNomme quelques monuments français à partir d’images.\nExplique avec des mots convenables l’utilité du français dans le monde.\nÉtablit des liens simples entre sa culture et une culture francophone.\nSalue en français à l’enseignant(e) et ses camarades en entrant et en sortant de la classe.\nSe décrit / décrit une personne / camarade à l’aide d’adjectifs simples.\nS’exprime en organisant l’information en phrases simples.\nCompare une salutation en français et dans sa langue maternelle (médiation).",
      "actividades": "Repère des pays francophones à l’aide d’une carte numérique.\nPrésente en classe un monument français.\nAssocie des images de monuments à leur nom.\nCrée une affiche numérique simple sur “Pourquoi apprendre le français ?”.\nAssocie des pictogrammes aux règles de respect de la classe (affiche ou diaporama).\nJoue un court dialogue en utilisant les règles de politesse avec un camarade.\nCrée un avatar (Canva/Genially) et le décrit.\nPrésente et décrit sa famille.\nExplique en français simple, une expression d’état ou de douleur.\nParticipe à un jeu numérique (Quizizz/Kahoot) sur le lexique et les nombres ordinaux.",
      "obj": [
       0,
       1,
       3
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Lexicaux",
      "conceptual": "Le lexique des expressions d’état (froid, chaud, soif etc…).\nLa concordance des adjectifs qualificatifs (2).\nLa description physique, la personnalité, le caractère.\nLes couleurs.\nLa famille, l’arbre généalogique personnel / des personnages célèbres.\nLes animaux de compagnie.\nLes chiffres de 70 à 100.\nLes ordinaux de 1 à 20.\nLes symboles mathématiques plus (+) / moins (-) / multiplié par (×) / divisé par (÷) / égal (=).\nD’autres symboles € / $ / % / °C / h (heure).",
      "procedimental": "L’utilisation des expressions d’état pour décrire des sensations simples.\nLa description de personnes à l’aide d’adjectifs physiques et de caractère.\nL’association des couleurs aux objets, vêtements et personnes.\nL’énumération des nombres cardinaux et ordinaux dans des contextes usuels.\nLa présentation de la famille, des animaux de compagnie et des matières scolaires.\nLa reconnaissance des opérations mathématiques simples à l’oral et à l’écrit.\nLa résolution de problèmes simples en français.",
      "actitudinal": "Fait preuve de confiance lors de la production de phrases simples.\nCoopère activement dans les activités de groupe.\nManifeste de l’initiative et de la créativité dans les tâches proposées.\nRespecte la diversité des accents et des rythmes de parole.\nMontre une attitude positive et confiante face à l’expression orale.\nMontre de l’intérêt, même s’il existe des erreurs de prononciation.",
      "indicadores": "Exprime ses sentiments, ses besoins et ses désirs.\nUtilise correctement les couleurs et le lexique de la description physique.\nCompte et utilise les nombres de 70 à 100 avec appui visuel.\nParticipe à une activité collaborative de description ou de présentation.\nRepère des informations sur une photo.\nIdentifie les informations principales dans la présentation et la description d’une personne.\nUtilise les nombres et les expressions mathématiques simples pour communiquer dans des situations quotidiennes.\nIdentifie les symboles mathématiques dans un document simple.\nRéalise un calcul simple en français.",
      "actividades": "Dessine un arbre généalogique des célébrités et prépare une présentation orale.\nRédige un texte court sur plusieurs personnages célèbres.\nMime une activité / une appréciation ex : j’ai froid / il est méchant.\nRépond aux devinettes / jeux à l’oral sur la famille / les animaux.\nAssocie des phrases aux images.\nÉcrit des nombres et complète des opérations simples en français.\nÉnonce une opération simple ou indique un prix.\nExplique à un camarade comment résoudre une opération simple en utilisant des mots de base.\nDécrit son animal de compagnie préféré.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Grammaticaux",
      "conceptual": "Les pronoms toniques.\nLes verbes du premier groupe (-er) au présent de l’indicatif :\nParticularités.\nLa négation simple (ne… pas).\nLa négation avec pas de / d’.\nLes adjectifs :\nPossessifs (mon, ma, mes…etc) (un seul possesseur).\nQuelques prépositions de lieu (devant, sur, derrière…).",
      "procedimental": "L’utilisation appropriée des pronoms toniques dans des phrases de base.\nLa construction des phrases avec C’est, / Ce sont Il / Elle est / Ils / Elles pour décrire des personnes ou des objets.\nLa formation des phrases (j’ai mal…) avec prépositions.\nL’application de la conjugaison régulière des verbes du premier groupe.\nLa transformation des phrases simples affirmatives en négatives avec \"ne/n’… pas\".",
      "actitudinal": "Respecte les différences corporelles.\nDéveloppe de l’empathie.\nAdopte une attitude bienveillante.\nValorise sa famille.\nExprime ses émotions respectueusement.\nReconnaît ses émotions.\nPersévère face aux difficultés.\nFait preuve de ponctualité et de responsabilité dans le respect des horaires.\nMontre de l’intérêt pour les activités scolaires et de loisirs des autres.",
      "indicadores": "Participe à des échanges simples en utilisant les pronoms étudiés.\nProduit des phrases simples de présentation personnelle.\nUtilise correctement les structures C’est / Il est pour identifier et décrire.\nMobilise toutes les compétences développées pour réaliser une tâche pratique.\nConjugue des verbes en – er au présent dans des phrases simples.\nPose et comprend des questions simples avec est-ce que ou qu’est-ce que.",
      "actividades": "Explique en langue maternelle, puis en français, l’usage de la négation.\nComplète des exercices numériques.\nS’entraîne à la conjugaison des verbes.\nRédige des phrases avec la bonne conjugaison proposée en classe.\nDécrit des influenceurs avec il/elle est, c’est et verbes réguliers -er.\nComplète des dialogues courts avec les pronoms toniques.\nRemplace le sujet par le bon pronom.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Phonétiques",
      "conceptual": "L’intonation.\nLa discrimination du masculin et du féminin des adjectifs de nationalité.\nLes sons vocaliques [a], [e], [i], [o], [u].\nL'accent.\nCaractéristiques phonétiques du français.",
      "procedimental": "La discrimination et l’identification des sons vocaliques et des intonations du français dans des phrases simples.\nL’intonation et de l’accentuation dans des phrases affirmatives et interrogatives.\nL’auto-correction de la prononciation du masculin et du féminin des adjectifs de nationalité.",
      "actitudinal": "Participe avec une attitude positive et coopérative aux échanges en classe.\nValorise les similitudes et accepte les différences entre les réalités scolaires française et panaméenne.\nManifeste de la motivation dans les activités orales et écrites.",
      "indicadores": "Associe les graphies et les phonèmes.\nDistingue à l’oral une phrase affirmative d’une phrase interrogative.\nPrononce correctement les voyelles [a], [e], [i], [o], [u] dans des mots et des phrases simples.\nDifférencie le masculin et le féminin des adjectifs de nationalité dans des échanges courts.",
      "actividades": "Participe à un jeu de rôles.\nPrononce des phrases affirmatives et interrogatives dans un exercice de production orale.\nÉcoute de courts dialogues authentiques.\nPrononce des virelangues.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Socioculturels",
      "conceptual": "Les habitudes chez les adolescents.\nLe bien-être.\nLes émotions (joie, stress, peur, fierté).\nLa famille panaméenne et ses valeurs.\nLe respect, la tolérance, l’effort, la coopération.\nLe tourisme, la visite d’une ville.\nLa convivialité : les relations parents / enfants – frères / sœurs –.\nInterculturel : quelques familles françaises célèbres.",
      "procedimental": "L’identification de pratiques de santé chez les ados.\nLa comparaison des jours fériés en France avec ceux du pays d’origine.\nLa présentation de sa famille.\nL’identification des émotions personnelles.\nL’expression simple de ses sentiments à l’école.\nLe respect des différences culturelles.",
      "actitudinal": "S’implique volontairement dans les tâches proposées et accepte de prendre la parole.\nAdopte une attitude positive et ouverte lors des activités collaboratives.\nRespecte le rythme d’apprentissage de ses camarades.\nFait preuve de persévérance dans l’amélioration de sa prononciation.\nValorise la diversité des sons et des langues.",
      "indicadores": "Mentionne les bonnes habitudes alimentaires.\nDécrit les pratiques favorisant la santé physique et émotionnelle.\nParle de son état physique.\nUtilise correctement « j’ai mal à… ».\nExplique brièvement une tradition familiale.\nRelie une émotion à une situation scolaire.",
      "actividades": "Crée une affiche numérique / physique sur les bons gestes santé au Panama (médiation + technologie).\nParticipe aux jeux de rôles.\nÉcrit un court dialogue en utilisant quelques formules de politesse.\nRéalise une affiche présentant la diversité culturelle du Panama et d’un pays francophone, en utilisant des images et des mots-clés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Lexicaux",
      "conceptual": "Les matières scolaires.\nL’emploi du temps.\nLes lieux, les espaces récréatifs et culturels.\nLa journée.\nFixer un rendez-vous.\nLes sorties et les voyages scolaires.\nL’heure : les aiguilles, et quart, et demie, moins le quart, à l’heure, en retard.\nL’heure officielle et l’heure courante.\nLes moments de la journée : matin, après-midi, soir.\nLa date (révision).\nLes nombres de 100, 1000 et plus.",
      "procedimental": "L’application des règles de politesse en contexte.\nL’expression des préférences concernant les matières et les loisirs.\nLa description d'un emploi du temps et les horaires.\nLa narration d'activités récentes en situant le moment de la journée.\nL’expression simple de la météo et des saisons à l’oral et à l’écrit à l’aide de formules courantes.\nL’identification des heures et des minutes.\nLa formulation, l’acceptation ou le refus d’une proposition.\nLa présentation d’un collège de rêve (en dessin, en vidéo ou sous forme d’affiche).",
      "actitudinal": "Participe activement à des activités et à des travaux de groupe.\nRespecte le droit à l’apprentissage des autres.\nParticipe activement aux activités de la classe.",
      "indicadores": "Participe sans peur de se tromper.\nNomme correctement ses matières scolaires et ses loisirs principaux.\nRemplit un formulaire simple d'inscription à une activité (ex : club de sport, atelier).\nÉcrit un court message pour inviter un ami à une activité, en indiquant l'heure et le lieu.\nPose et répond à des questions simples sur ses horaires et ses loisirs dans une conversation.\nSe met d’accord pour fixer un rendez-vous avec quelqu’un.\nPrésente un texte informatif sur la scolarité dans son pays.",
      "actividades": "Échange des opinions sur les matières.\nObserve et complète un emploi du temps simple, et le présente oralement en indiquant les matières et les horaires.\nParticipe à des jeux de rôle pour prendre des rendez-vous ou organiser des sorties à partir d’emploi du temps réels ou fictifs.\nAssocie des images de la journée à des horaires, puis répond oralement à des questions simples sur l’heure officielle et l’heure courante.\nÉcrit l’heure en toutes lettres, en respectant la forme correcte en français.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Grammaticaux",
      "conceptual": "Les mots interrogatifs.\nLes verbes pronominaux.\nLe présent des verbes irréguliers : (faire, prendre, vouloir, pouvoir, dormir…).\nLes adverbes de fréquence : (souvent, parfois, de temps en temps…).\nLes adverbes de temps : (aujourd’hui, hier, demain, avant-hier, etc…).\nLa structure : « Il y a, Il n’y a pas d’/ de » (révision).",
      "procedimental": "L’identification et l’utilisation des mots interrogatifs pour poser des questions simples.\nLa mobilisation des verbes courants et pronominaux au présent pour décrire des actions habituelles.\nLa formulation de phrases simples affirmatives, négatives et interrogatives pour communiquer des besoins ou des intentions.\nL’emploi des adverbes de fréquence pour décrire les habitudes quotidiennes.",
      "actitudinal": "Manifeste de l’attention au rôle des temps verbaux dans la compréhension du message.\nValorise l’amélioration continue de sa communication écrite et orale.\nS’engage à améliorer la qualité orthographique dans ses productions écrites.",
      "indicadores": "Utilise de manière appropriée les verbes courants et pronominaux au présent.\nPose et comprend des questions simples à l’aide de mots interrogatifs.\nDemande et donne oralement l’heure.\nÉcrit correctement l’heure en français.\nUtilise correctement des verbes fréquents au présent dans des phrases courtes.\nExprime une action quotidienne à l’oral avec une structure simple et compréhensible.",
      "actividades": "Participe à un jeu de questions-réponses, en utilisant des mots interrogatifs simples.\nDécrit oralement sa routine quotidienne, en utilisant des verbes pronominaux et des verbes courants au présent.\nExplique à un camarade, avec des mots simples comment réaliser une action quotidienne (se lever, se préparer).\nOrganise une journée scolaire idéale, en choisissant des activités, des horaires et en exprimant ses préférences à l’oral et par écrit.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Phonétiques",
      "conceptual": "Les sons [b] et [v].\nLes liaisons avec d, f et x.\nLes voyelles ouvertes [ɛ] et arrondies [œ].\nL’opposition [s] / [z].\nL’opposition phonétique entre [ʃ] et [ʒ].",
      "procedimental": "La discrimination et la production correcte de sons du français.\nL’identification et la réalisation des liaisons courantes.\nLa reproduction d’une prononciation intelligible à travers des phrases simples en respectant l’intonation de base.",
      "actitudinal": "S’intéresse à prononcer à voix haute les nouveaux sons du français, même s’il fait des erreurs.\nAccepte de répéter et de s’entraîner pour améliorer sa prononciation des sons [ʃ] et [ʒ].\nManifeste de la persévérance dans la production des voyelles difficiles comme [ɛ] et [œ].",
      "indicadores": "Distingue et prononce correctement les sons étudiés ([b]/[v], [ɛ]/[œ], [ʃ]/[ʒ]) dans des mots simples.\nRéalise les liaisons phonétiques de base dans des phrases courtes et familières.\nProduit des énoncés oraux compréhensibles, avec une intonation et un rythme appropriés au niveau A1.1.",
      "actividades": "Écoute des mots et expressions contenant les sons [b]/[v], [ɛ]/[œ], puis les répète à voix haute.\nÉcoute des mots prononcés par son camarade, identifie le son entendu et l’aide à corriger la prononciation.\nSimule une situation simple en faisant attention aux sons étudiés et aux liaisons.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Socioculturels",
      "conceptual": "Repères culturels.\nLes fêtes en France.\nLa fête nationale française (le 14 juillet).\nLes symboles de la République française.\nL’hymne national français.\nLa Révolution française.\nCulture, citoyenneté et vie scolaire.\nLe système scolaire français et panaméen (repères de base).\nLes valeurs de la vie scolaire.\nLe respect des règles et des personnes.\nLe sentiment d’appartenance à l’établissement.\nL’amitié et l’entraide à l’école.\nL’empathie et le respect de la diversité.",
      "procedimental": "L’identification de repères culturels et symboliques de la France.\nLa comparaison simple de pratiques scolaires entre le système éducatif français et panaméen.\nLa compréhension d’une vidéo montrant le système scolaire français.\nL’ouverture et l’empathie envers les autres, favorisant un climat scolaire positif.\nLe sentiment d’appartenance et de fierté à faire partie de son établissement scolaire.\nLa recherche en ligne sur l’importance de la Révolution Française dans l’histoire universelle.",
      "actitudinal": "Reconnaît l’importance des valeurs de liberté, d’égalité et de fraternité comme héritage de la Révolution française.\nAdopte une attitude respectueuse envers les droits et les devoirs de l’être humain.\nManifeste du respect pendant le chant des hymnes nationaux.\nValorise les événements historiques les plus importants de la France (le 14 juillet).",
      "indicadores": "Établit des comparaisons simples entre l’école en France et au Panama.\nReconnaît des fêtes et symboles importants de la culture française.\nIdentifie le sens général de la Révolution Française.\nParticipe au chant de La Marseillaise en respectant le rythme et l’intonation.\nIdentifie quelques mots-clés du chant liés aux valeurs de liberté et de citoyenneté.\nIdentifie des éléments visuels clés de la Révolution Française (drapeau, peuple, château, Bastille etc...).",
      "actividades": "Nomme la devise française et en reconnaît les trois valeurs principales.\nAssocie chaque valeur à une situation simple de la vie scolaire.\nPrésente en petit groupe un dossier / un panneau d’affichage sur la Révolution française.\nRegarde une vidéo courte et adaptée présentant la Révolution française avec images et narration lente.\nChante correctement en petit groupe la Marseillaise, sans l’aide des notes.\nLit un court texte simplifié présentant la Révolution française (date, idées principales, mots-clés : liberté, égalité, peuple).",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Scénario 1. Ambiance urbaine et dynamique",
    "objetivos": "L’étudiant (e) exprime ses goûts et ses préférences à travers les loisirs.\nIl / elle met en place des habilités communicatives pour interagir de façon compétente dans les différentes sphères de l’activité sociale.\nIl / elle valorise l’importance de l’influence de la culture française dans la vie actuelle.",
    "temas": [
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Lexicaux",
      "conceptual": "Les sports et les loisirs.\nLes jeux (de société, en ligne), les compétitions sportives.\nL’équipement sportif (ballon, chaussure etc…).\nLes activités numériques (jeux sportifs, vidéos, applications simples).\nLes styles de musique.\nLes instruments de musique.\nLe corps humain.\nLes maladies et la douleur.\nLes sensations physiques.",
      "procedimental": "L’identification du lexique des sports, des loisirs, du corps humain, maladies et des sensations physiques.\nL’utilisation d’expressions convenables pour décrire une activité physique, ludique ou musicale.\nLa description élémentaire d’une activité sportive ou numérique à l’oral ou à l’écrit à l’aide de supports visuels ou technologiques.",
      "actitudinal": "Coopère avec les autres dans les activités de groupe en valorisant l’entraide.\nDémontre un esprit sportif en acceptant les règles, le résultat et la participation des camarades.\nParticipe avec motivation et confiance aux activités physiques, culturelles ou ludiques proposées en classe.",
      "indicadores": "Nomme les sports, les loisirs et les parties du corps dans des activités guidées en classe.\nSaisit les consignes simples liées aux activités sportives ou ludiques ou autre.\nDéveloppe des stratégies de base pour acquérir le vocabulaire appris.\nUtilise des expressions simples pour parler d’une activité ou d’une douleur avec un lexique approprié.",
      "actividades": "Observe des images ou une vidéo courte sur différents sports.\nAssocie des parties du corps à des sports ou des mouvements à l’aide d’un document authentique.\nExprime une sensation simple (j’ai mal…, je suis fatigué).\nExplique une activité sportive réalisée, avec un vocabulaire de base ou à l’aide d’affiches.\nExprime ses préférences (j’aime / je n’aime pas).\nAssocie des images du corps à des phrases utilisant la structure « j’ai mal à… ».",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Grammaticaux",
      "conceptual": "Les verbes du 2ᵉ groupe (finir, grossir, réussir…).\nLe verbe : jouer à / faire de.\nLes articles contractés (du, de la, de l’) (au, à la, aux).\nLa structure « j’ai mal » avec les prépositions (à la, au, aux, à l’).\nL’interrogation avec Est-ce que… ? et Qu’est-ce que / qu’… ?\nLa négation (2) ne / n’… pas de / d’ (révision).",
      "procedimental": "L’utilisation du présent des verbes du 2ᵉ groupe et des structures verbales simples.\nLa formulation de phrases affirmatives, négatives et interrogatives simples pour décrire des activités ou poser des questions.\nL’application correcte des articles contractés et de l’accord des adjectifs dans des phrases liées au corps, au sport et au bien-être.",
      "actitudinal": "Montre de la confiance dans l’utilisation de structures grammaticales simples.\nCoopère avec ses camarades pour construire des phrases et résoudre des tâches linguistiques.\nRespecte le tour de parole et coopère avec un partenaire.",
      "indicadores": "Utilise correctement les structures jouer à / faire de pour parler de sports et de loisirs.\nEmploie des phrases simples au présent, à la forme affirmative, négative et interrogative.\nApplique les articles contractés et l’accord des adjectifs dans des phrases courtes.\nFormule des expressions simples pour indiquer une douleur ou une sensation physique.",
      "actividades": "Observe des images ou des vidéos courtes d’activités sportives.\nFormule des phrases simples à l’oral (j’aime / je ne pratique pas).\nRépond à des questions simples avec Est-ce qu’/ que / Qu’est-ce que / qu’.\nComplète des mots croisés.\nDictée des verbes appris en classe.\nSouligne le genre et le nombre dans des textes proposés.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Phonétiques",
      "conceptual": "Échauffement phonétique.\nLe corps en sons [e] / [ɛ] / [ai] [o] / [ɔ] et autres.\nDiscrimination auditive - liaison obligatoire, facultative et interdite.\nL’intonation montante et descendante dans la négation et affirmation de phrases.\nL’inversée / chronologique / Est-ce que...",
      "procedimental": "L’application de l’intonation appropriée dans des phrases affirmatives et interrogatives simples.\nLa prononciation intelligible de mots et d’expressions courantes.\nL’expression des émotions et sensations liées à l’activité physique et au bien-être.",
      "actitudinal": "Montre de l’attention et de l’engagement lors des activités de répétition et d’écoute.\nAccepte les différences de prononciation entre les langues et respecte les productions des autres.\nPersévère dans l’effort pour améliorer sa prononciation.\nMontre de l’intérêt à travailler de façon coopérative durant les activités en groupes.",
      "indicadores": "Articule correctement des sons ciblés ([ou], [ai], [o]) dans des mots liés aux sports / jeux / instruments de musique.\nRespecte le rythme et l’accentuation dans des groupes de mots courts.",
      "actividades": "Écoute des mots et expressions liés au sport et au corps.\nAssocie des images à des mots entendus contenant les sons ciblés.\nReformule le mot pour un camarade, avec l’aide de gestes.\nEnregistre une phrase courte (audio ou vidéo) pour présenter une activité sportive.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Socioculturels",
      "conceptual": "Les sports populaires au Panama (football, baseball etc...).\nActivités touristiques sportives : (plage, surf, randonnée etc…).\nMusique et danse locales.\nLa fête de la musique.\nLes compétitions sportives régionales et mondiales (Coupe du monde, jeux olympiques etc..).\nLes sports pratiqués dans les pays francophones.\nLa santé : bouger pour être en forme.\nComment gérer le stress.\nLes émotions et les sentiments.",
      "procedimental": "La comparaison simple des pratiques sportives et culturelles locales et internationales.\nLa découverte des chanteurs et les chansons les plus célèbres du monde francophone.",
      "actitudinal": "Manifeste son ouverture culturelle face aux sports, musiques et danses des pays francophones.\nReconnaît et régule ses émotions liées au stress, à l’effort physique et à la compétition.",
      "indicadores": "Participe activement aux activités orales de répétition et d’imitation.\nParticipe à des activités d’expression orale et à des travaux de groupe.\nNomme correctement des sports populaires du Panama et des pays francophones.\nAssocie une activité sportive à une émotion ou à un bénéfice pour la santé.\nComprend des informations simples sur des événements sportifs régionaux et mondiaux.",
      "actividades": "Crée une vidéo avec des conseils pour être en forme.\nCompare un sport ou un jeu populaire en France et au Panama.\nReformule l’information en français simple.\nSélectionne une activité sportive, explique ses bienfaits et partage l’information avec le groupe.\nPrésente une activité sportive touristique du Panama (surf, randonnée, plage).\nAssocie un sport à une musique ou une danse locale ou francophone (ex. fête de la musique).\nOrganise une journée spéciale avec des activités de sport, de lecture et de musique.\nFait un planning de la ville.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Lexicaux",
      "conceptual": "La météo.\nLes saisons.\nLa mode.\nLes vêtements et accessoires.\nLes achats, les commerces.\nL’argent de poche.\nLa forme, la matière.\nLes adjectifs qualificatifs pour décrire les vêtements.\nLes couleurs (révision).\nLes pièces de la maison.\nLes meubles et les objets de la chambre.\nLes logements.\nLes types de maisons.",
      "procedimental": "L’identification et nomination des vêtements / les parties de la maison / la météo.\nLa description de styles vestimentaires / d’un lieu.\nLa description de la météo / les saisons / d’un logement et de ses pièces.\nLa gestion de l’argent de poche.\nLe classement de pièces et billets d’euros.\nLa participation à une interaction d’achat.",
      "actitudinal": "Respecte les règles de la vie en ville et les lieux publics.\nParticipe aux échanges entre camarades lors des activités sur les achats et les prix.\nTient compte d’une attitude appropriée en classe.\nChoisit des vêtements adaptés aux sorties.",
      "indicadores": "Développe des stratégies de base pour organiser, acquérir, mémoriser et utiliser le vocabulaire d’un texte lu.\nDécrit son quartier / la ville et les activités quotidiennes.\nS'approprie d’une série d'informations culturelles typiques sur divers lieux touristiques français.",
      "actividades": "Écrit correctement le vocabulaire sur les lieux de la ville / les vêtements.\nLa description des vêtements dans un défilé de mode.\nConjugue correctement les verbes.\nDécrit son quartier / la ville et les activités quotidiennes.\nÉcrit des phrases simples en utilisant correctement les verbes irréguliers.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Grammaticaux",
      "conceptual": "Quelques verbes du 3ème groupe.\nLes adjectifs démonstratifs : ce, cette, cet, ces.\nLes prépositions (sur, sous, dans, à côté de, devant, derrière).\nPourquoi… ? / Parce que…\nLe genre et le nombre de quelques adjectifs.\nLes adjectifs possessifs (pluriels).\nLes exclamatifs quel, quelle, quels, quelles.\nLe conditionnel de politesse : je voudrais, j’aimerais.",
      "procedimental": "La mise en place des formes grammaticales adaptées à différentes intentions communicatives.\nL’utilisation contextualisée des verbes du 3ᵉ groupe pour décrire des actions simples.\nLa structuration correcte d’énoncés avec les adjectifs démonstratifs et possessifs pluriels.\nL’application fonctionnelle des prépositions de lieu pour situer objets et personnes et des articles contractés.\nL’emploi des structures Pourquoi… ? / Parce que… pour justifier une réponse et du conditionnel de politesse pour formuler une demande respectueuse.",
      "actitudinal": "Participe activement aux jeux grammaticaux en respectant les règles établies.\nS’implique dans les activités communicatives en acceptant de prendre la parole.\nManifeste de la confiance quand il / elle construit des phrases correctes malgré l’erreur.\nGère ses émotions quand il / elle rencontre une difficulté linguistique.",
      "indicadores": "Utilise correctement au moins deux verbes du 3ᵉ groupe dans une interaction guidée.\nFait des hypothèses sur l’emploi des adjectifs démonstratifs.\nMaîtrise l’orthographe grammaticale.\nIdentifie le verbe, son infinitif et son groupe.\nFormule une justification simple avec Pourquoi… ? / Parce que… dans une activité orale.\nAccorde correctement les adjectifs dans une production écrite courte.",
      "actividades": "Souligne dans le texte les verbes du 3ᵉ groupe.\nComplète un exercice avec la forme conjuguée adéquate.\nRelie la forme conjuguée au bon pronom personnel.\nRemplit un tableau de conjugaison du présent des verbes.\nAccorde correctement les adjectifs dans une production écrite courte.\nJoue une scène où il / elle demande un objet avec politesse ex : « Je voudrais ce sac ».\nExplique oralement où sont les objets.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Phonétiques",
      "conceptual": "Écriture et emploi des consonnes [z], [s] et [k].\nLes sons fermés : [y] (jupe) et [u] (manteau).\nL'intonation : descendante pour une demande polie.\nLes sons de la saison : distinguer [i] (hiver, gris) et [e] (été, ensoleillé).",
      "procedimental": "Discrimination auditive des consonnes [s] / [z] / [k].\nL’identification phonographique des sons dans des mots connus.\nLa production orale des voyelles fermées [y] et [u].\nLa différenciation auditive des voyelles [i] et [e].",
      "actitudinal": "Respecte le tour de parole et les règles de la communication oralee.\nMontre de la confiance dans la prise de parole, même avec un accent.\nManifeste de la persévérance dans la répétition et l’entraînement oral.",
      "indicadores": "Utilise divers moyens pour soutenir sa lecture, son écoute ou son visionnage.\nDiscrimine correctement les sons [s], [z] et [k] dans des mots familiers.\nDistingue à l’oral les voyelles [y] et [u] dans des phrases simples.",
      "actividades": "Coche le mot entendu [y] ou [u].\nFait une lecture à voix haute de mots ou des phrases très courtes.\nClasse des mots entendus selon [i] ou [e].\nRépète des mini-dialogues contenant les sons cibles.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Socioculturels",
      "conceptual": "Les types de voyage au Panama.\nVoyage naturel (plage, forêt, montagne).\nVoyage culturel (traditions, fêtes, patrimoine).\nVoyage d’aventure (randonnée, sports, exploration).\nLa mode et les vêtements chez les ados.\nLa tenue scolaire.\nLes sorties.\nLes boutiques et le commerce.\nMagasins de vêtements.\nCentres commerciaux.\nL’histoire de la mode.\nLa mode au Panama et dans les pays francophones.\nLes grands couturiers français.\nLe tourisme responsable et le respect de l’environnement.\nLa tendance à la consommation responsable « Ecologie ».",
      "procedimental": "L’identification des différents types de voyage présents dans son pays.\nLa sélection des objets nécessaires pour un voyage.\nLa classification des vêtements et accessoires en fonction du type de voyage.\nLa description d’un itinéraire ou d’une expérience de voyage locale.\nL’importance de la mode pour les jeunes.\nLa comparaison entre la mode panaméenne et francophone.\nLa découverte des célébrités mondialement connues.",
      "actitudinal": "Manifeste de la curiosité face aux différents types de voyage.\nDéveloppe son autonomie et sa capacité à mobiliser les équipes dans des environnements de service.\nDonne des simples renseignements sur l’établissement et ses services, ainsi que sur les attraits touristiques de la région.\nValorise les traditions culturelles en participant avec enthousiasme.\nAdopte une attitude prudente et solidaire lors des randonnées ou sports extrêmes, en suivant les guides.",
      "indicadores": "Reconnaît et nomme différents types de voyage pratiqués dans son pays.\nUtilise les nouvelles technologies pour obtenir des informations sur la mode.\nReconnaît des personnalités importantes de la culture française ainsi que quelques données sur la mode et les parfums.\nChoisit des vêtements et objets adaptés à un type de voyage.\nDécrit une destination locale à l’aide du vocabulaire appris en classe.",
      "actividades": "Complète un exercice de type vrai / faux ou associe des images aux mots-clés.\nCherche des informations touristiques sur un site Internet d'une ville française.\nChoisit un club de vacances en fonction des services offerts et explique son choix.\nÉcrit correctement le vocabulaire sur les lieux de la ville / les vêtements.\nDécrit les vêtements dans un défilé de mode.\nObserve des images de destinations panaméennes et présente le type de voyage correspondant.\nExplique à un camarade (jouant le rôle d’un touriste) ce qu’il / elle doit emporter pour visiter une région du pays.\nPrésente un mini-projet de voyage local (destination, type de voyage, valise), en valorisant le tourisme responsable.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Lexicaux",
      "conceptual": "La ville.\nLes endroits.\nLes commerces.\nLes moyens de transport.\nLes directions et les mots pour situer.\nLes nombres ordinaux de 20 à 50.",
      "procedimental": "La prononciation du lexique sur les lieux de la ville / les moyens de transport.\nLa description du quartier / de la ville et les activités quotidiennes.\nL’utilisation fonctionnelle du lexique des moyens de transport pour décrire des déplacements.\nL’emploi des nombres ordinaux (20 à 50) pour situer des adresses, des étages ou des arrêts.",
      "actitudinal": "Respecte les règles de la vie en ville et les lieux publics.\nParticipe aux échanges simples lors des activités sur les achats et les prix.\nManifeste du respect envers les espaces publics et les services de sa ville.\nDéveloppe une attitude responsable dans l’usage des moyens de transport.",
      "indicadores": "Décrit son quartier / la ville et les activités quotidiennes.\nS'approprie d’une série d'informations culturelles typiques sur divers lieux touristiques français.\nPropose / invite à quelque chose / accepte et manifeste son accord / désaccord.\nIdentifie correctement des lieux, commerces et services sur un plan simple de la ville.",
      "actividades": "Fait un planning de la ville.\nConjugue correctement les verbes.\nDécrit son quartier / la ville et les activités quotidiennes.\nÉcrit des phrases simples en utilisant correctement les verbes irréguliers.\nReformule un itinéraire simple pour aider un camarade à comprendre comment arriver à destination.\nIdentifie les commerces dans un plan de la ville.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Grammaticaux",
      "conceptual": "Le verbe être, aller, venir au présent (révision).\nExprimer une action en cours de réalisation.\nLe présent continu : être + en train de + infinitif.\nLe passé récent : venir + de + infinitif.\nLe futur proche : aller + infinitif.\nLes articles contractés : à l’, à la, au, aux / du, de la, de l’, des.\nL’impératif présent.",
      "procedimental": "La conjugaison des verbes réguliers et irréguliers au présent pour parler de ses activités quotidiennes.\nLa différenciation entre le présent continu, le passé récent et le futur proche dans des situations quotidiennes.\nL’identification des articles contractés pour situer une personne ou un objet dans un lieu.\nLa construction de phrases à l’impératif pour donner des consignes simples.",
      "actitudinal": "Montre de la curiosité envers la langue en posant des questions sur les verbes révisés.\nExprime de l'enthousiasme pour les projets futurs.\nCollabore en groupe pour planifier des activités.\nAccepte les feedbacks sur son expression orale.",
      "indicadores": "Se souvient de la structure être + en train de + infinitif.\nExpose oralement ses plans pour la fin de semaine.\nIdentifie et corrige des erreurs dans un exercice écrit.\nDistingue correctement le passé récent et présent continu dans une activité orale.\nProduit des mini-dialogues intégrant les temps étudiés.",
      "actividades": "Construit des phrases à l'écrit avec le présent continu.\nMime des actions (ex. : manger) et les décrit oralement (\"Je suis en train de manger.\") en binôme (interaction).\nRédige un message simple donnant des instructions à l’impératif.\nComplète des bulles de bandes dessinées avec des phrases au présent continu.\nPlanifie oralement une sortie avec un partenaire.\nRéalise un jeu de rôle où il explique ce qu’il est en train de faire, ce qu’il vient de faire et ce qu’il va faire.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Phonétiques",
      "conceptual": "Opposition [e] / [ɛ] (aller / est).\nOpposition [u] / [y] (venir / futur).\nLiaisons obligatoires (aux amis, des élèves) (révision).\nSons nasaux [ɑ̃] (en train), [ɛ̃] (vient).",
      "procedimental": "La discrimination auditive des oppositions vocaliques fréquentes.\nLa reproduction articulée des liaisons obligatoires.\nLa prononciation des formes verbales étudiées.",
      "actitudinal": "Écoute activement pour corriger sa prononciation des oppositions [e] / [ɛ].\nArticule clairement [u] / [y] dans « venir / futur » sans hésiter, manifestant de la persévérance.",
      "indicadores": "Prononce correctement les liaisons.\nPrononce correctement les sons nasaux dans une lecture guidée.\nRépète une phrase modèle avec une intonation compréhensible.",
      "actividades": "Écoute une série de mots contenant [e] / [ɛ] ou [u] / [y] et répète la prononciation.\nLit à voix haute des phrases simples contenant des articles contractés (aux amis, des élèves).",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Socioculturels",
      "conceptual": "Les quartiers et la ville.\nTypes de quartiers : historique / moderne / populaire / résidentiel / touristique / commerçant.\nLes bâtiments : musée, librairie, cathédrale, marché, centre commercial, immeuble, maison coloniale.\nLe patrimoine et l’architecture : ruelle, place, monument, façade, quartier ancien, zone rénovée.",
      "procedimental": "La description simple d’un quartier de sa ville.\nLa comparaison élémentaire entre un quartier en France et au Panama.\nLa localisation à l’aide des prépositions de lieu.",
      "actitudinal": "Respecte la diversité des modes de vie urbains et ruraux.\nÉcoute avec attention les prononciations de ses camarades.\nManifeste de la curiosité envers les réalités culturelles françaises et panaméennes.\nRespecte la diversité des environnements urbains.\nValorise son identité culturelle.\nValorise son identité locale en respectant une autre culture.\nS’exprime de manière à encourager les efforts des autres.",
      "indicadores": "Identifie les lieux emblématiques d’un quartier.\nFormule des phrases simples pour décrire un quartier.\nUtilise les prépositions de lieu dans une description.\nParticipe activement au travail de groupe et respecte les consignes.\nApprécie l'héritage panaméen comme la « pollera ou la mola » en les décrivant positivement sans stéréotypes.",
      "actividades": "Observe des images et une courte vidéo sur un quartier français et repère les lieux importants (musée, place, marché, cathédrale, commerces).\nLit un court texte descriptif d’un quartier parisien / panaméen.\nIdentifie les similitudes et les différences avec son propre quartier.\nImagine un quartier idéal avec des commerces, des transports et des espaces verts.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Scénario 2. « Allons-y, partons en voyage »",
    "objetivos": "Il / elle nomme les repas typiques de son pays et leur élaboration.\nIl / elle suit les consignes en divers contextes quotidiens.\nIl / elle identifie les informations principales d’un court témoignage de vacances afin de comprendre le contexte.",
    "temas": [
     {
      "tema": "Thème 7 : À table ! – Lexicaux",
      "conceptual": "Les aliments et les repas.\nRepas et boissons de la journée.\nLes ustensiles.\nLes courses.\nFruits et légumes, produits laitiers, les poissons et viandes...\nLes commerces (la boulangerie, la boucherie...).\nLes appréciations : bon/ sucré/ délicieux/ mauvais...\nLes expressions idiomatiques liées aux aliments.",
      "procedimental": "L’utilisation du lexique culinaire / des ustensiles dans une situation concrète.\nLa compréhension d’une recette pas à pas.\nL’expression de mesures et adverbes de quantité.\nLa connaissance de différents plats qui composent un plat.\nLa classification des produits alimentaires selon leur catégorie (fruits, légumes, viandes…).",
      "actitudinal": "Valorise l’importance de manger sain.\nRespecte les horaires d’alimentation des autres.\nAdopte une attitude responsable face à l’alimentation.\nAjoute des habitudes alimentaires saines.\nProcure de l’exercice pour se tenir en forme.",
      "indicadores": "Nomme les repas de la journée correctement.\nEmploie convenablement les articles partitifs avec les aliments.\nClassifie les aliments selon leur genre.\nJoue le rôle du client / e ou du vendeur / vendeuse.\nAssocie correctement un ustensile à son usage.\nRédige des phrases simples pour présenter un repas équilibré.\nCrée en groupe un petit stand (boulangerie, fruiterie…) / fixe des prix simples et présente ses produits à la classe.",
      "actividades": "Écoute un dialogue/ une conversation de quelqu’un et identifie les aliments et lieux.\nLit un texte court et identifie les informations sur le thème traité.\nDécrit ses habitudes alimentaires.\nRédige un menu simple pour le menu de la cantine de son école.\nDonne les ingrédients pour la préparation d’un plat.\nPrésente un jeu de rôle au marché en utilisant des expressions simples d’achat.\nAide son camarade à la création d’un régime alimentaire sain.\nClassifie les plats sucrés et salés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Grammaticaux",
      "conceptual": "Les articles partitifs : du, de la, de l’, des.\nL’article partitif vs l’article défini.\nLa formation : verbe adorer / aimer/ préférer / détester (Je mange de la salade - Je déteste la salade).\nLa négation : ne...pas (de/ d’).\nLe présent de l’indicatif verbes (manger, aimer, prendre, boire).\nLes expressions d’obligation/ d’interdiction : il faut/ il ne faut pas.\nL’expression de la quantité : beaucoup de / peu de / trop de...\nL’expression : aller chez...",
      "procedimental": "La mise en place des articles partitifs dans divers contextes.\nL’application des articles définis avec les verbes de préférence.\nLa formulation des phrases simples en employant il faut/ il ne faut pas.\nLa précision de la quantité dans la formulation de phrases.\nLa présentation orale ou écrite d’un plat de son pays.",
      "actitudinal": "Valorise l’importance de la vie en famille.\nMontre ses goûts par la maison de ses rêves.\nParticipe aux échanges simples en utilisant les formes verbales étudiées.\nS’organise en groupe.\nParticipe à l’entraînement écrit / oral sur les verbes.",
      "indicadores": "Pose des questions à son camarade sur son alimentation.\nExprime son opinion sur un plat présenté en classe.\nComprend l’idée générale d’un texte court sur l’alimentation.\nApplique la règle des articles partitifs.\nComplète des phrases avec l’article partitif/ la quantité.",
      "actividades": "Rédige une pancarte / affiche pour montrer ses goûts alimentaires.\nDresse une liste des ingrédients qui composent un plat.\nIllustre des expressions idiomatiques liées aux aliments.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Phonétiques",
      "conceptual": "Les graphies [k] et [g].\nLa double consonne [nn].\nRévision des sons nasaux [ɑ̃], [ɛ̃], [ɔ̃].",
      "procedimental": "La discrimination à l’oral des voyelles nasales [ɔ̃], [ɑ̃], [ɛ̃].\nLa prononciation correcte /ʃ/ et /ʒ/ dans des mots fréquents (chat, jour).\nLa différence des consonnes [v] et [b] à l’oral.",
      "actitudinal": "Répète et lit à voix haute des mots et de courtes phrases en respectant les sons étudiés.\nParticipe activement aux jeux de prononciation.",
      "indicadores": "Distingue l’usage des graphies à l’oral apprises en classe.\nReconnaît les sons nasaux dans la lecture d’un texte.",
      "actividades": "Souligne les graphies qui font des sons nasaux.\nEntraîne les organes articulatoires grâce à des pratiques en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Socioculturels",
      "conceptual": "Vie saine et en pleine forme.\nLes repas de pays francophones.\nPlats typiques panaméens.\nLes habitudes :\nLe petit déjeuner.\nLe déjeuner (entrée, plat principal, dessert et boisson).\nLe dîner.\nParité : (euro vs dollar).\nFaire des projets de vacances.\nExprimer un souhait / faire une demande polie.\nLes questions avec quel(le)(s).",
      "procedimental": "La justification simple d’un choix alimentaire en lien avec la vie saine.\nLa découverte des menus et des horaires en France.\nLa comparaison des repas typiques entre la France et ceux de notre pays.\nL’identification des repas et des aliments.\nLa description simple d’un repas équilibré.\nLa présentation d’un plat traditionnel de son pays.\nLa préparation d’une recette traditionnelle française : la bûche de Noël.\nLa dégustation du gâteau.\nLa chanson de Noël / les cartes de vœux.",
      "actitudinal": "Montre une attitude favorable à la vie saine.\nDéveloppe une attitude positive envers le patrimoine culinaire.\nAdopte des comportements responsables en matière de santé.\nValorise la découverte de plats typiques d’autres pays.\nS’intéresse aux activités vacancières de ses camarades.",
      "indicadores": "Présente un plat typique de son pays.\nParticipe à la dégustation du gâteau.\nChante les chansons de Noël ou en préparant des cartes de vœux.\nDécrit une destination à l’aide du présent de l’indicatif et des adjectifs descriptifs.\nComprend les prix affichés tant en dollars qu’en euros durant ses vacances.",
      "actividades": "Prépare une recette de Noël.\nPrésente à l’oral les ingrédients et la préparation d’un plat traditionnel du pays.\nSe sert d’enquêtes pour identifier les préférences de ses camarades sur les voyages et les repas en vacances.\nS’entraîne pour poser des questions à l’oral.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Lexicaux",
      "conceptual": "Le tri et le recyclage.\nLes matériaux : papier, carton, plastique, verre, métal.\nLes emballages et les contenants.\nLes déchets et la gestion des ordures.\nLa poubelle, le bac de tri.\nLes actions écologiques au quotidien.\nLe gaspillage alimentaire.\nRéduire, réutiliser, recycler.\nÉconomiser l’eau et l’électricité.\nLa publicité écologique et les campagnes de sensibilisation.",
      "procedimental": "Le traitement des déchets organiques et non organiques dans la communauté.\nLa sensibilisation à la conservation de l’environnement.\nLa classification des déchets par couleurs et toxicité.\nLa gestion des politiques publiques de ramassage des ordures.",
      "actitudinal": "S’engage aux bonnes causes par rapport à la récupération du papier et aux déchets.\nPropose des démarches favorables au tri.\nMontre une attitude positive aux avis des camarades en rapport à des initiatives pour le traitement des déchets.",
      "indicadores": "S’engage aux initiatives bénéfiques pour la société.\nÉtablit des propos quotidiens bénéfiques pour sa communauté.",
      "actividades": "Fabrique des canettes avec des matériaux recyclés.\nPrépare des mini-exposés pour renseigner sur les conséquences de la pollution.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Grammaticaux",
      "conceptual": "Il y a + articule indéfini.\nNégation.\nQuelques verbes réguliers (jeter, recycler, trier).\nAffirmation et négation.\nC’est/Ce sont + adjectifs simples/ en matériel.\nPartitifs (du/de l’/de la/des).\nJ’aime/ je n’aime pas de.\nImpératif (recycle/il faut ou il ne faut pas).",
      "procedimental": "La formulation des locutions impersonnelles pour nommer des déchets courants.\nLa rédaction des consignes à l’usage des partitifs.\nLa participation écrite à des jeux de rôles (faire les courses écologiques, tri des déchets).",
      "actitudinal": "Adopte une attitude responsable envers l’environnement.\nCollabore aux activités de pratiques environnementales.\nMontre de l’intérêt pour la protection de la planète.",
      "indicadores": "Met en pratique des règles écologiques envers l’environnement.\nDéveloppe une autonomie et une responsabilité au quotidien.",
      "actividades": "Crée une pancarte identifiant les bénéfices du tri et du recyclage.\nDécrit les affiches didactiques en tant que jeu ludique.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Phonétiques",
      "conceptual": "Rythme et accent du français.\nIntonation des questions : est-ce que je recycle / tu jettes les papiers ?\nLiaison : article défini ou indéfini + nom / pronom + nom : des emballages / nous utilisons.\nVoyelles ouvertes ou fermées [é] [è].",
      "procedimental": "La reconnaissance et la distinction des sons [é] [è].\nL’utilisation d’une intonation claire pour poser des questions.",
      "actitudinal": "A confiance en soi au moment de parler avec quelqu’un.\nS’intéresse à la communication orale avec ses camarades.",
      "indicadores": "Formule des questions en employant la structure apprise.\nRépète des mots clés avec une prononciation compréhensible.",
      "actividades": "Écoute des enregistrements pour améliorer sa prononciation.\nFait des répétitions en chaîne en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Socioculturels",
      "conceptual": "Les fêtes et les traditions du Panama.\nLes plats traditionnels de Noël (la bûche de Noël).\nInterculturel : les loisirs des ados français, les vacances, les classes de découverte.",
      "procedimental": "La citation des fêtes traditionnelles du Panama en décembre.\nL’énumération des loisirs en vacances chez les ados français.",
      "actitudinal": "Respecte la culture panaméenne.\nMontre de la curiosité pour les loisirs des autres.\nÉcoute les opinions des autres.",
      "indicadores": "Présente à l’oral les ingrédients et fait la préparation d’un plat traditionnel du pays.\nPrépare une recette de Noël.\nPrépare des cartes de Noël.",
      "actividades": "Joue aux cartes avec des images des fêtes.\nSe présente oralement devant la classe.\nFait une interview en binôme.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Lexicaux",
      "conceptual": "Tourisme-sujets de mémoire.\nL’aéroport.\nRéservation et hôtel (concepts basiques en tourisme).\nLe tourisme interne.\nVocabulaire.\nMoyens de transport et déplacement.\nLa digitalisation au tourisme (réseaux sociaux et promotion).",
      "procedimental": "La compréhension du vocabulaire de base à l’aéroport.\nLa demande d’informations simples (où est...).\nL’expression de consignes courtes en voyage.",
      "actitudinal": "Valorise la culture et les destinations locales.\nRespecte les règles de transports.\nUtilise le numérique responsablement.",
      "indicadores": "Utilise le vocabulaire touristique.\nDécrit ses déplacements.\nParle d’une destination en montrant des photos.",
      "actividades": "Fait un sondage : destinations préférées.\nColore les destinations préférées de ses camarades sur une carte.\nPlanifie un voyage : niveau débutant.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Grammaticaux",
      "conceptual": "Compléter un formulaire de réservation en ligne.\nLes indications dans l’avion (verbes attacher, détacher, s’asseoir).\nRédaction de méls courts.",
      "procedimental": "Le remplissage d’un formulaire de réservation.\nL’écriture des consignes simples à des usages divers.\nLa rédaction de textes simples.",
      "actitudinal": "Est attentif et précis.\nRespecte les consignes écrites.\nDéveloppe l’autonomie.",
      "indicadores": "Remplit un formulaire sans aide majeure.\nMet en pratique les consignes apprises.\nSe sert des structures de base pour l’élaboration de ses textes.",
      "actividades": "Complète de faux formulaires d’hôtels.\nDramatise un jeu de rôle : réceptionniste-client.\nCopie des numéros et dates (dictée).",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Phonétiques",
      "conceptual": "Les sons difficiles pour les débutants.\n/y/ comme dans tu, bus, juillet.\nDifférence /u/ et /y/ (tout / tu).\n/ʁ/ (le “r” français) comme dans voyage, Paris, restaurant.",
      "procedimental": "La distinction des sons difficiles.\nL’articulation des sons gutturaux (« r » français).",
      "actitudinal": "S’entraîne à l’écoute et à la répétition.\nImite les mouvements de la bouche appris en classe.",
      "indicadores": "Valorise l’aide de ses camarades.\nProcure l’ordre en classe.",
      "actividades": "Écoute des enregistrements, puis répète.\nCorrige l’articulation à l’aide d’un miroir.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Socioculturels",
      "conceptual": "La lecture et les types de livres.\nLes éléments du livre : couverture, illustration, chapitre, titre, résumé, auteur, personnage.\nLes actions de lecture : lire, feuilleter, choisir, comprendre, imaginer, résumer.\nLes poèmes / chansons / les cartes de vœux de Noël.\nLes genres : roman illustré, bande dessinée, conte, album, documentaire, roman jeunesse.\nEntraînement pour le DELF (débutant A1.1).",
      "procedimental": "La reconnaissance des différents genres littéraires.\nLa compréhension d’un thème général d’une chanson.\nL’écoute des mots simples en littérature.",
      "actitudinal": "Développe la confiance et la créativité.\nParticipe activement.\nRespecte la production des autres.",
      "indicadores": "Répète correctement les textes lus.\nIdentifie les mots clés d’un texte.\nParticipe à la récitation en classe.",
      "actividades": "Écoute et répète.\nComplète des paroles (jeu de rimes).",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "10°",
  "horas": "3",
  "bachiller": "Humanidades",
  "programa": "Francés 10° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 0. « Mon premier contact : rythme, sons et culture »",
    "objetivos": "L’apprenant (e) acquiert un lexique fondamental en langue française lui permettant de comprendre et participer à des échanges simples, dans diverses situations de communication.\nIl / elle utilise des structures grammaticales élémentaires pour la production de phrases simples et cohérentes, à partir de modèles linguistiques et de supports visuels.\nIl / elle discrimine, les sons de base du français afin de développer une prononciation compréhensible, par l’écoute, l’imitation et la répétition d’enregistrements authentiques.\nIl / elle découvre des éléments culturels fondamentaux de l’espace francophone afin de démontrer une attitude respectueuse face à faits culturels.",
    "temas": [
     {
      "tema": "Thème 1 : Faisons connaissance ! – Lexicaux",
      "conceptual": "L’alphabet / les accents.\nLa présentation (se présenter / présenter quelqu’un / dire l’âge).\nLes salutations (saluer et prendre congé).\nLa communication en classe.\nL’identité personnelle.\nLa politesse.\nLe matériel scolaire et quelques objets électroniques.\nLes consignes.\nLes nombres de 0 à 69.\nL’âge, l’adresse, la date.\nLes jours de la semaine et les mois de l’année.\nQuelques pays / nationalités / métiers / langues.",
      "procedimental": "L’utilisation appropriée des expressions dans des dialogues simples.\nLa production de messages courts à l’oral sur les données personnelles.\nLa prononciation de l’alphabet pour épeler son nom.\nLa communication et la compréhension des consignes.\nLa découverte et mémorisation des nombres.\nL’identification des objets de la classe.\nLa découverte de différents formules pour demander la date.\nL’emploi des chiffres et des mois pour indiquer la date de son anniversaire.\nL’identification des pronoms personnels et la conjugaison de s’appeler.",
      "actitudinal": "Participe à la salutation en français.\nS’intéresse aux mœurs françaises dans la salutation.\nDit la date correctement dans des situations scolaires ou quotidiennes.\nFait preuve de concentration des nombres à l’oral.\nDéveloppe la confiance en soi-même devant la classe en se présentant lui-même ou un(e) camarade.\nMontre l’intérêt au thème.\nRespecte les règles des verbes.\nManifeste une attitude de respect envers ses camarades et l’enseignant(e).\nFait preuve de confiance en soi.",
      "indicadores": "Se présente et introduit quelqu’un en utilisant des structures simples.\nIdentifie les objets de la classe de manière satisfaisante.\nPrononce les nombres et les dates de manière appropriée.\nComprend les consignes et les expressions vues à l’oral et à l’écrit.\nS’exprime avec ses camarades en utilisant ses premiers mots appris en français.\nMet les éléments d’une phrase dans le bon ordre : le verbe, l’adjectif, l’article et le pronom personnel.\nÉcrit un mail pour se présenter.\nEmploie dans ses communications spontanées le vocabulaire de base appris en classe.",
      "actividades": "Participe à (l’écoute) des mini-dialogues enregistrés (audio ou vidéo) pour pratiquer les salutations et la présentation.\nSe présente à l’aide d’un support numérique simple.\nFabrique une affiche pour se présenter ou présenter ses copains.\nFormule à l’oral la date du jour ou une date donnée pour le professeur(e).\nExplique en langue maternelle, puis en français simple, une salutation ou une expression de politesse.\nClassifie à l’écrit les objets selon le genre et le nombre.\nSe présente et présente un camarade (à l’oral).\nPrésente ce qu’il / elle aime à l’aide d’images et d’émoticônes.\nÉlabore une carte mentale illustrée (photos/images) sur ses goûts et l’explique devant la classe.\nCrée une courte affiche numérique présentant une personne fictive avec c’est / ce sont, les nationalités et les préférences.\nRemplit une fiche d’identité scolaire avec des informations simples.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Grammaticaux",
      "conceptual": "Les pronoms personnels sujets.\nL’emploi de tu / vous.\nLe pronom on = nous.\nLes verbes : être / avoir / s’appeler / habiter.\nLes prépositions : en / au / aux, à + nom de ville.\nL’accord des adjectifs de nationalité / qualificatifs.\nLes questions simples (Qu’est-ce que c’est, Qui est-ce ? Est-ce que / qu’).\nLes déterminants : définis et indéfinis.\nLe genre et nombre des adjectifs.\nCaractériser un objet avec « C’est… /Ce sont / Voilà… Voici + nom ».\nQuelques verbes réguliers au présent de l’indicatif (parler, aimer, adorer, détester, préférer).\nLa forme « il y a / il n’y a pas ».\nL’adjectif interrogatif – quel / quels/ quelle / quelles.\nLa négation avec : être / avoir.",
      "procedimental": "L’utilisation appropriée des verbes être, avoir, et habiter au présent de l’indicatif.\nL’emploi du verbe habiter avec les prépositions en, au, à, aux.\nL’association du verbe être avec les adjectifs de nationalité selon le genre et le nombre.\nLa formulation de questions simples.\nL’identification des déterminants définis et indéfinis.\nLa distinction du singulier et du pluriel dans les groupes nominaux.\nLa reconnaissance du genre des noms (masculin / féminin).\nL’emploi des expressions « C’est… / Ce sont… » comme réponse à la question « Qu’est-ce que c’est ? ».\nL’utilisation de quelques verbes fréquents du présent de l’indicatif dans des phrases simples.",
      "actitudinal": "Adopte une attitude d’ouverture face aux pratiques culturelles françaises.\nCoopère avec ses camarades dans les activités de groupe à l’oral.\nAccepte l’erreur comme partie intégrante de l’apprentissage d’une langue.\nRespecte les productions linguistiques de ses pairs.\nS’entraîne au singulier et au pluriel.\nÉcoute la prononciation du vocabulaire.\nMontre l’intérêt au thème.",
      "indicadores": "Conjugue correctement les verbes à l’écrit.\nClasse les objets en genre et en nombre.\nParticipe au jeu d’identification des objets de la classe à l’aide des articles.\nConjugue correctement les verbes selon le sujet.\nEmploie les verbes dans des phrases simples et compréhensibles.\nSe présente et présente quelqu’un en utilisant correctement les verbes étudiés.\nPose et comprend des questions simples.\nUtilise les expressions « C’est / Ce sont » pour identifier des personnes ou des objets.\nEmploie correctement les déterminants et le genre des noms dans des phrases simples.",
      "actividades": "Complète des exercices sur une plateforme numérique (Quizizz, Liveworksheets, word wall games) pour pratiquer les déterminants et le genre.\nTransforme des phrases / textes avec les noms et les adjectifs au féminin / masculin / pluriel.\nClasse des mots selon le déterminant correct.\nConjugue les verbes dans une phrase.\nLit un texte simple et répond aux questions.\nRemet des phrases dans l’ordre.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Phonétiques",
      "conceptual": "Épeler des mots (nom / prénom etc…).\nLe rythme et l'intonation du français.\nLes sons [y] et [u].\nLes consonnes muettes en fin de verbe.\nLa liaison avec les articles.\nLa liaison entre le sujet et le verbe.\nLes consonnes finales muettes.\nLe son [wa].\nLes voyelles nasales [ɑ̃], [ɛ̃], [ɔ̃].",
      "procedimental": "La discrimination à l’oral des sons dans des mots simples.\nL’épellation correcte de mots (nom, prénom, mots familiers).\nLa perception et la reproduction du rythme et de l’intonation français.\nLa discrimination et la prononciation des sons [u] et [y], [ɑ̃], [ɛ̃], [ɔ̃].\nL’identification des consonnes finales muettes, notamment en fin de verbe.\nLa réalisation de la liaison entre le sujet et le verbe dans un contexte proposé.",
      "actitudinal": "Démontre une attitude attentive lors des activités phonétiques.\nS’exprime à l’oral sans crainte de l’erreur.\nRespecte le rythme d’apprentissage de ses camarades.\nFait preuve de persévérance dans l’amélioration de sa prononciation.\nAccepte les différences culturelles et valorise la diversité de la classe.\nDémontre une attitude d’ouverture et de respect envers les cultures francophones.\nValorise la diversité linguistique et culturelle.\nDéveloppe un sentiment de curiosité et d’intérêt pour l’apprentissage du français.\nFait preuve d’empathie et de tolérance face aux différences culturelles.",
      "indicadores": "Associe correctement la graphie au son entendu.\nDiscrimine le son [le] et le son [lə].\nÉpelle correctement son nom et des mots simples.\nDistingue et prononce correctement les sons [u] et [y].\nReproduit le rythme et l’intonation de phrases courtes.\nPrononce les liaisons étudiées dans des expressions proposées.\nReconnaît les consonnes finales muettes.\nDistingue les formes verbales conjuguées du verbe être qui se prononcent de la même façon.\nUtilise le vouvoiement et le tutoiement dans les situations de communication de la vie quotidienne.",
      "actividades": "Entoure un mot quand il / elle entend les sons.\nParticipe activement aux jeux phonétiques et activités collectives.\nLit à voix haute des mots simples.\nRépète des mots et des phrases en chœur pour renforcer la confiance orale.\nImite le rythme, l’intonation et les liaisons à partir de courtes vidéos ou enregistrements.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 1 : Faisons connaissance ! – Socioculturels",
      "conceptual": "La Francophonie.\nLogo, définition, importance.\nLecture des textes.\nQuelques pays et régions francophones dans le monde.\nL’importance du français.\nComme langue internationale et du tourisme / langue de communication.\nLes valeurs, vivre-ensemble.\nLe respect des cultures et des différences.\nLa politesse dans les pays francophones.\nLes personnalités du monde francophone.\nLes drapeaux de quelques pays francophones.",
      "procedimental": "La reconnaissance de la diversité linguistique et culturelle de la Francophonie.\nL’identification de la France sur une carte et de ses régions.\nLa compréhension du rôle et de l’importance du français comme langue de communication internationale.\nLa comparaison simple entre des éléments culturels francophones et ceux de son propre pays (médiation culturelle).\nLa découverte de quelques éléments de la culture francophone.",
      "actitudinal": "Participe avec engagement aux échanges culturels proposés en classe.\nDéveloppe la confiance en soi pour décrire et s’exprimer à l’oral.\nManifeste de l’empathie face à l’état physique ou émotionnel des autres.\nS’entraîne à décrire quelqu’un.\nRespecte la diversité physique et les différences individuelles.\nCoopère avec ses copains dans des tâches descriptives et créatives.\nAdopte une attitude proactive et créative face aux activités proposées.\nManifeste de la confiance en se présentant et en saluant poliment dans divers contextes.",
      "indicadores": "Identifie la France et quelques pays francophones sur une carte mondiale.\nNomme quelques monuments français à partir d’images.\nExplique avec des mots convenables l’utilité du français dans le monde.\nÉtablit des liens simples entre sa culture et une culture francophone.\nSalue en français à l’enseignant(e) et ses camarades en entrant et en sortant de la classe.\nSe décrit / décrit une personne / camarade à l’aide d’adjectifs simples.\nS’exprime en organisant l’information en phrases simples.\nCompare une salutation en français et dans sa langue maternelle (médiation).",
      "actividades": "Repère des pays francophones à l’aide d’une carte numérique.\nPrésente en classe un monument français.\nAssocie des images de monuments à leur nom.\nCrée une affiche numérique simple sur “Pourquoi apprendre le français ?”.\nAssocie des pictogrammes aux règles de respect de la classe (affiche ou diaporama).\nJoue un court dialogue en utilisant les règles de politesse avec un camarade.\nCrée un avatar (Canva/Genially) et le décrit.\nPrésente et décrit sa famille.\nExplique en français simple, une expression d’état ou de douleur.\nParticipe à un jeu numérique (Quizizz/Kahoot) sur le lexique et les nombres ordinaux.",
      "obj": [
       0,
       1,
       3
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Lexicaux",
      "conceptual": "Le lexique des expressions d’état (froid, chaud, soif etc…).\nLa concordance des adjectifs qualificatifs (2).\nLa description physique, la personnalité, le caractère.\nLes couleurs.\nLa famille, l’arbre généalogique personnel / des personnages célèbres.\nLes animaux de compagnie.\nLes chiffres de 70 à 100.\nLes ordinaux de 1 à 20.\nLes symboles mathématiques plus (+) / moins (-) / multiplié par (×) / divisé par (÷) / égal (=).\nD’autres symboles € / $ / % / °C / h (heure).",
      "procedimental": "L’utilisation des expressions d’état pour décrire des sensations simples.\nLa description de personnes à l’aide d’adjectifs physiques et de caractère.\nL’association des couleurs aux objets, vêtements et personnes.\nL’énumération des nombres cardinaux et ordinaux dans des contextes usuels.\nLa présentation de la famille, des animaux de compagnie et des matières scolaires.\nLa reconnaissance des opérations mathématiques simples à l’oral et à l’écrit.\nLa résolution de problèmes simples en français.",
      "actitudinal": "Fait preuve de confiance lors de la production de phrases simples.\nCoopère activement dans les activités de groupe.\nManifeste de l’initiative et de la créativité dans les tâches proposées.\nRespecte la diversité des accents et des rythmes de parole.\nMontre une attitude positive et confiante face à l’expression orale.\nMontre de l’intérêt, même s’il existe des erreurs de prononciation.",
      "indicadores": "Exprime ses sentiments, ses besoins et ses désirs.\nUtilise correctement les couleurs et le lexique de la description physique.\nCompte et utilise les nombres de 70 à 100 avec appui visuel.\nParticipe à une activité collaborative de description ou de présentation.\nRepère des informations sur une photo.\nIdentifie les informations principales dans la présentation et la description d’une personne.\nUtilise les nombres et les expressions mathématiques simples pour communiquer dans des situations quotidiennes.\nIdentifie les symboles mathématiques dans un document simple.\nRéalise un calcul simple en français.",
      "actividades": "Dessine un arbre généalogique des célébrités et prépare une présentation orale.\nRédige un texte court sur plusieurs personnages célèbres.\nMime une activité / une appréciation ex : j’ai froid / il est méchant.\nRépond aux devinettes / jeux à l’oral sur la famille / les animaux.\nAssocie des phrases aux images.\nÉcrit des nombres et complète des opérations simples en français.\nÉnonce une opération simple ou indique un prix.\nExplique à un camarade comment résoudre une opération simple en utilisant des mots de base.\nDécrit son animal de compagnie préféré.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Grammaticaux",
      "conceptual": "Les pronoms toniques.\nLes verbes du premier groupe (-er) au présent de l’indicatif :\nParticularités.\nLa négation simple (ne… pas).\nLa négation avec pas de / d’.\nLes adjectifs :\nPossessifs (mon, ma, mes…etc) (un seul possesseur).\nQuelques prépositions de lieu (devant, sur, derrière…).",
      "procedimental": "L’utilisation appropriée des pronoms toniques dans des phrases de base.\nLa construction des phrases avec C’est, / Ce sont Il / Elle est / Ils / Elles pour décrire des personnes ou des objets.\nLa formation des phrases (j’ai mal…) avec prépositions.\nL’application de la conjugaison régulière des verbes du premier groupe.\nLa transformation des phrases simples affirmatives en négatives avec \"ne/n’… pas\".",
      "actitudinal": "Respecte les différences corporelles.\nDéveloppe de l’empathie.\nAdopte une attitude bienveillante.\nValorise sa famille.\nExprime ses émotions respectueusement.\nReconnaît ses émotions.\nPersévère face aux difficultés.\nFait preuve de ponctualité et de responsabilité dans le respect des horaires.\nMontre de l’intérêt pour les activités scolaires et de loisirs des autres.",
      "indicadores": "Participe à des échanges simples en utilisant les pronoms étudiés.\nProduit des phrases simples de présentation personnelle.\nUtilise correctement les structures C’est / Il est pour identifier et décrire.\nMobilise toutes les compétences développées pour réaliser une tâche pratique.\nConjugue des verbes en – er au présent dans des phrases simples.\nPose et comprend des questions simples avec est-ce que ou qu’est-ce que.",
      "actividades": "Explique en langue maternelle, puis en français, l’usage de la négation.\nComplète des exercices numériques.\nS’entraîne à la conjugaison des verbes.\nRédige des phrases avec la bonne conjugaison proposée en classe.\nDécrit des influenceurs avec il/elle est, c’est et verbes réguliers -er.\nComplète des dialogues courts avec les pronoms toniques.\nRemplace le sujet par le bon pronom.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Phonétiques",
      "conceptual": "L’intonation.\nLa discrimination du masculin et du féminin des adjectifs de nationalité.\nLes sons vocaliques [a], [e], [i], [o], [u].\nL'accent.\nCaractéristiques phonétiques du français.",
      "procedimental": "La discrimination et l’identification des sons vocaliques et des intonations du français dans des phrases simples.\nL’intonation et de l’accentuation dans des phrases affirmatives et interrogatives.\nL’auto-correction de la prononciation du masculin et du féminin des adjectifs de nationalité.",
      "actitudinal": "Participe avec une attitude positive et coopérative aux échanges en classe.\nValorise les similitudes et accepte les différences entre les réalités scolaires française et panaméenne.\nManifeste de la motivation dans les activités orales et écrites.",
      "indicadores": "Associe les graphies et les phonèmes.\nDistingue à l’oral une phrase affirmative d’une phrase interrogative.\nPrononce correctement les voyelles [a], [e], [i], [o], [u] dans des mots et des phrases simples.\nDifférencie le masculin et le féminin des adjectifs de nationalité dans des échanges courts.",
      "actividades": "Participe à un jeu de rôles.\nPrononce des phrases affirmatives et interrogatives dans un exercice de production orale.\nÉcoute de courts dialogues authentiques.\nPrononce des virelangues.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 2 : Mon monde, mes émotions – Socioculturels",
      "conceptual": "Les habitudes chez les adolescents.\nLe bien-être.\nLes émotions (joie, stress, peur, fierté).\nLa famille panaméenne et ses valeurs.\nLe respect, la tolérance, l’effort, la coopération.\nLe tourisme, la visite d’une ville.\nLa convivialité : les relations parents / enfants – frères / sœurs –.\nInterculturel : quelques familles françaises célèbres.",
      "procedimental": "L’identification de pratiques de santé chez les ados.\nLa comparaison des jours fériés en France avec ceux du pays d’origine.\nLa présentation de sa famille.\nL’identification des émotions personnelles.\nL’expression simple de ses sentiments à l’école.\nLe respect des différences culturelles.",
      "actitudinal": "S’implique volontairement dans les tâches proposées et accepte de prendre la parole.\nAdopte une attitude positive et ouverte lors des activités collaboratives.\nRespecte le rythme d’apprentissage de ses camarades.\nFait preuve de persévérance dans l’amélioration de sa prononciation.\nValorise la diversité des sons et des langues.",
      "indicadores": "Mentionne les bonnes habitudes alimentaires.\nDécrit les pratiques favorisant la santé physique et émotionnelle.\nParle de son état physique.\nUtilise correctement « j’ai mal à… ».\nExplique brièvement une tradition familiale.\nRelie une émotion à une situation scolaire.",
      "actividades": "Crée une affiche numérique / physique sur les bons gestes santé au Panama (médiation + technologie).\nParticipe aux jeux de rôles.\nÉcrit un court dialogue en utilisant quelques formules de politesse.\nRéalise une affiche présentant la diversité culturelle du Panama et d’un pays francophone, en utilisant des images et des mots-clés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Lexicaux",
      "conceptual": "Les matières scolaires.\nL’emploi du temps.\nLes lieux, les espaces récréatifs et culturels.\nLa journée.\nFixer un rendez-vous.\nLes sorties et les voyages scolaires.\nL’heure : les aiguilles, et quart, et demie, moins le quart, à l’heure, en retard.\nL’heure officielle et l’heure courante.\nLes moments de la journée : matin, après-midi, soir.\nLa date (révision).\nLes nombres de 100, 1000 et plus.",
      "procedimental": "L’application des règles de politesse en contexte.\nL’expression des préférences concernant les matières et les loisirs.\nLa description d'un emploi du temps et les horaires.\nLa narration d'activités récentes en situant le moment de la journée.\nL’expression simple de la météo et des saisons à l’oral et à l’écrit à l’aide de formules courantes.\nL’identification des heures et des minutes.\nLa formulation, l’acceptation ou le refus d’une proposition.\nLa présentation d’un collège de rêve (en dessin, en vidéo ou sous forme d’affiche).",
      "actitudinal": "Participe activement à des activités et à des travaux de groupe.\nRespecte le droit à l’apprentissage des autres.\nParticipe activement aux activités de la classe.",
      "indicadores": "Participe sans peur de se tromper.\nNomme correctement ses matières scolaires et ses loisirs principaux.\nRemplit un formulaire simple d'inscription à une activité (ex : club de sport, atelier).\nÉcrit un court message pour inviter un ami à une activité, en indiquant l'heure et le lieu.\nPose et répond à des questions simples sur ses horaires et ses loisirs dans une conversation.\nSe met d’accord pour fixer un rendez-vous avec quelqu’un.\nPrésente un texte informatif sur la scolarité dans son pays.",
      "actividades": "Échange des opinions sur les matières.\nObserve et complète un emploi du temps simple, et le présente oralement en indiquant les matières et les horaires.\nParticipe à des jeux de rôle pour prendre des rendez-vous ou organiser des sorties à partir d’emploi du temps réels ou fictifs.\nAssocie des images de la journée à des horaires, puis répond oralement à des questions simples sur l’heure officielle et l’heure courante.\nÉcrit l’heure en toutes lettres, en respectant la forme correcte en français.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Grammaticaux",
      "conceptual": "Les mots interrogatifs.\nLes verbes pronominaux.\nLe présent des verbes irréguliers : (faire, prendre, vouloir, pouvoir, dormir…).\nLes adverbes de fréquence : (souvent, parfois, de temps en temps…).\nLes adverbes de temps : (aujourd’hui, hier, demain, avant-hier, etc…).\nLa structure : « Il y a, Il n’y a pas d’/ de » (révision).",
      "procedimental": "L’identification et l’utilisation des mots interrogatifs pour poser des questions simples.\nLa mobilisation des verbes courants et pronominaux au présent pour décrire des actions habituelles.\nLa formulation de phrases simples affirmatives, négatives et interrogatives pour communiquer des besoins ou des intentions.\nL’emploi des adverbes de fréquence pour décrire les habitudes quotidiennes.",
      "actitudinal": "Manifeste de l’attention au rôle des temps verbaux dans la compréhension du message.\nValorise l’amélioration continue de sa communication écrite et orale.\nS’engage à améliorer la qualité orthographique dans ses productions écrites.",
      "indicadores": "Utilise de manière appropriée les verbes courants et pronominaux au présent.\nPose et comprend des questions simples à l’aide de mots interrogatifs.\nDemande et donne oralement l’heure.\nÉcrit correctement l’heure en français.\nUtilise correctement des verbes fréquents au présent dans des phrases courtes.\nExprime une action quotidienne à l’oral avec une structure simple et compréhensible.",
      "actividades": "Participe à un jeu de questions-réponses, en utilisant des mots interrogatifs simples.\nDécrit oralement sa routine quotidienne, en utilisant des verbes pronominaux et des verbes courants au présent.\nExplique à un camarade, avec des mots simples comment réaliser une action quotidienne (se lever, se préparer).\nOrganise une journée scolaire idéale, en choisissant des activités, des horaires et en exprimant ses préférences à l’oral et par écrit.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Phonétiques",
      "conceptual": "Les sons [b] et [v].\nLes liaisons avec d, f et x.\nLes voyelles ouvertes [ɛ] et arrondies [œ].\nL’opposition [s] / [z].\nL’opposition phonétique entre [ʃ] et [ʒ].",
      "procedimental": "La discrimination et la production correcte de sons du français.\nL’identification et la réalisation des liaisons courantes.\nLa reproduction d’une prononciation intelligible à travers des phrases simples en respectant l’intonation de base.",
      "actitudinal": "S’intéresse à prononcer à voix haute les nouveaux sons du français, même s’il fait des erreurs.\nAccepte de répéter et de s’entraîner pour améliorer sa prononciation des sons [ʃ] et [ʒ].\nManifeste de la persévérance dans la production des voyelles difficiles comme [ɛ] et [œ].",
      "indicadores": "Distingue et prononce correctement les sons étudiés ([b]/[v], [ɛ]/[œ], [ʃ]/[ʒ]) dans des mots simples.\nRéalise les liaisons phonétiques de base dans des phrases courtes et familières.\nProduit des énoncés oraux compréhensibles, avec une intonation et un rythme appropriés au niveau A1.1.",
      "actividades": "Écoute des mots et expressions contenant les sons [b]/[v], [ɛ]/[œ], puis les répète à voix haute.\nÉcoute des mots prononcés par son camarade, identifie le son entendu et l’aide à corriger la prononciation.\nSimule une situation simple en faisant attention aux sons étudiés et aux liaisons.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 3 : Ma vie au lycée et mon quotidien – Socioculturels",
      "conceptual": "Repères culturels.\nLes fêtes en France.\nLa fête nationale française (le 14 juillet).\nLes symboles de la République française.\nL’hymne national français.\nLa Révolution française.\nCulture, citoyenneté et vie scolaire.\nLe système scolaire français et panaméen (repères de base).\nLes valeurs de la vie scolaire.\nLe respect des règles et des personnes.\nLe sentiment d’appartenance à l’établissement.\nL’amitié et l’entraide à l’école.\nL’empathie et le respect de la diversité.",
      "procedimental": "L’identification de repères culturels et symboliques de la France.\nLa comparaison simple de pratiques scolaires entre le système éducatif français et panaméen.\nLa compréhension d’une vidéo montrant le système scolaire français.\nL’ouverture et l’empathie envers les autres, favorisant un climat scolaire positif.\nLe sentiment d’appartenance et de fierté à faire partie de son établissement scolaire.\nLa recherche en ligne sur l’importance de la Révolution Française dans l’histoire universelle.",
      "actitudinal": "Reconnaît l’importance des valeurs de liberté, d’égalité et de fraternité comme héritage de la Révolution française.\nAdopte une attitude respectueuse envers les droits et les devoirs de l’être humain.\nManifeste du respect pendant le chant des hymnes nationaux.\nValorise les événements historiques les plus importants de la France (le 14 juillet).",
      "indicadores": "Établit des comparaisons simples entre l’école en France et au Panama.\nReconnaît des fêtes et symboles importants de la culture française.\nIdentifie le sens général de la Révolution Française.\nParticipe au chant de La Marseillaise en respectant le rythme et l’intonation.\nIdentifie quelques mots-clés du chant liés aux valeurs de liberté et de citoyenneté.\nIdentifie des éléments visuels clés de la Révolution Française (drapeau, peuple, château, Bastille etc...).",
      "actividades": "Nomme la devise française et en reconnaît les trois valeurs principales.\nAssocie chaque valeur à une situation simple de la vie scolaire.\nPrésente en petit groupe un dossier / un panneau d’affichage sur la Révolution française.\nRegarde une vidéo courte et adaptée présentant la Révolution française avec images et narration lente.\nChante correctement en petit groupe la Marseillaise, sans l’aide des notes.\nLit un court texte simplifié présentant la Révolution française (date, idées principales, mots-clés : liberté, égalité, peuple).",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Scénario 1. Ambiance urbaine et dynamique",
    "objetivos": "L’étudiant (e) exprime ses goûts et ses préférences à travers les loisirs.\nIl / elle met en place des habilités communicatives pour interagir de façon compétente dans les différentes sphères de l’activité sociale.\nIl / elle valorise l’importance de l’influence de la culture française dans la vie actuelle.",
    "temas": [
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Lexicaux",
      "conceptual": "Les sports et les loisirs.\nLes jeux (de société, en ligne), les compétitions sportives.\nL’équipement sportif (ballon, chaussure etc…).\nLes activités numériques (jeux sportifs, vidéos, applications simples).\nLes styles de musique.\nLes instruments de musique.\nLe corps humain.\nLes maladies et la douleur.\nLes sensations physiques.",
      "procedimental": "L’identification du lexique des sports, des loisirs, du corps humain, maladies et des sensations physiques.\nL’utilisation d’expressions convenables pour décrire une activité physique, ludique ou musicale.\nLa description élémentaire d’une activité sportive ou numérique à l’oral ou à l’écrit à l’aide de supports visuels ou technologiques.",
      "actitudinal": "Coopère avec les autres dans les activités de groupe en valorisant l’entraide.\nDémontre un esprit sportif en acceptant les règles, le résultat et la participation des camarades.\nParticipe avec motivation et confiance aux activités physiques, culturelles ou ludiques proposées en classe.",
      "indicadores": "Nomme les sports, les loisirs et les parties du corps dans des activités guidées en classe.\nSaisit les consignes simples liées aux activités sportives ou ludiques ou autre.\nDéveloppe des stratégies de base pour acquérir le vocabulaire appris.\nUtilise des expressions simples pour parler d’une activité ou d’une douleur avec un lexique approprié.",
      "actividades": "Observe des images ou une vidéo courte sur différents sports.\nAssocie des parties du corps à des sports ou des mouvements à l’aide d’un document authentique.\nExprime une sensation simple (j’ai mal…, je suis fatigué).\nExplique une activité sportive réalisée, avec un vocabulaire de base ou à l’aide d’affiches.\nExprime ses préférences (j’aime / je n’aime pas).\nAssocie des images du corps à des phrases utilisant la structure « j’ai mal à… ».",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Grammaticaux",
      "conceptual": "Les verbes du 2ᵉ groupe (finir, grossir, réussir…).\nLe verbe : jouer à / faire de.\nLes articles contractés (du, de la, de l’) (au, à la, aux).\nLa structure « j’ai mal » avec les prépositions (à la, au, aux, à l’).\nL’interrogation avec Est-ce que… ? et Qu’est-ce que / qu’… ?\nLa négation (2) ne / n’… pas de / d’ (révision).",
      "procedimental": "L’utilisation du présent des verbes du 2ᵉ groupe et des structures verbales simples.\nLa formulation de phrases affirmatives, négatives et interrogatives simples pour décrire des activités ou poser des questions.\nL’application correcte des articles contractés et de l’accord des adjectifs dans des phrases liées au corps, au sport et au bien-être.",
      "actitudinal": "Montre de la confiance dans l’utilisation de structures grammaticales simples.\nCoopère avec ses camarades pour construire des phrases et résoudre des tâches linguistiques.\nRespecte le tour de parole et coopère avec un partenaire.",
      "indicadores": "Utilise correctement les structures jouer à / faire de pour parler de sports et de loisirs.\nEmploie des phrases simples au présent, à la forme affirmative, négative et interrogative.\nApplique les articles contractés et l’accord des adjectifs dans des phrases courtes.\nFormule des expressions simples pour indiquer une douleur ou une sensation physique.",
      "actividades": "Observe des images ou des vidéos courtes d’activités sportives.\nFormule des phrases simples à l’oral (j’aime / je ne pratique pas).\nRépond à des questions simples avec Est-ce qu’/ que / Qu’est-ce que / qu’.\nComplète des mots croisés.\nDictée des verbes appris en classe.\nSouligne le genre et le nombre dans des textes proposés.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Phonétiques",
      "conceptual": "Échauffement phonétique.\nLe corps en sons [e] / [ɛ] / [ai] [o] / [ɔ] et autres.\nDiscrimination auditive - liaison obligatoire, facultative et interdite.\nL’intonation montante et descendante dans la négation et affirmation de phrases.\nL’inversée / chronologique / Est-ce que...",
      "procedimental": "L’application de l’intonation appropriée dans des phrases affirmatives et interrogatives simples.\nLa prononciation intelligible de mots et d’expressions courantes.\nL’expression des émotions et sensations liées à l’activité physique et au bien-être.",
      "actitudinal": "Montre de l’attention et de l’engagement lors des activités de répétition et d’écoute.\nAccepte les différences de prononciation entre les langues et respecte les productions des autres.\nPersévère dans l’effort pour améliorer sa prononciation.\nMontre de l’intérêt à travailler de façon coopérative durant les activités en groupes.",
      "indicadores": "Articule correctement des sons ciblés ([ou], [ai], [o]) dans des mots liés aux sports / jeux / instruments de musique.\nRespecte le rythme et l’accentuation dans des groupes de mots courts.",
      "actividades": "Écoute des mots et expressions liés au sport et au corps.\nAssocie des images à des mots entendus contenant les sons ciblés.\nReformule le mot pour un camarade, avec l’aide de gestes.\nEnregistre une phrase courte (audio ou vidéo) pour présenter une activité sportive.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 4 : Je bouge, je joue et je prends soin de moi – Socioculturels",
      "conceptual": "Les sports populaires au Panama (football, baseball etc...).\nActivités touristiques sportives : (plage, surf, randonnée etc…).\nMusique et danse locales.\nLa fête de la musique.\nLes compétitions sportives régionales et mondiales (Coupe du monde, jeux olympiques etc..).\nLes sports pratiqués dans les pays francophones.\nLa santé : bouger pour être en forme.\nComment gérer le stress.\nLes émotions et les sentiments.",
      "procedimental": "La comparaison simple des pratiques sportives et culturelles locales et internationales.\nLa découverte des chanteurs et les chansons les plus célèbres du monde francophone.",
      "actitudinal": "Manifeste son ouverture culturelle face aux sports, musiques et danses des pays francophones.\nReconnaît et régule ses émotions liées au stress, à l’effort physique et à la compétition.",
      "indicadores": "Participe activement aux activités orales de répétition et d’imitation.\nParticipe à des activités d’expression orale et à des travaux de groupe.\nNomme correctement des sports populaires du Panama et des pays francophones.\nAssocie une activité sportive à une émotion ou à un bénéfice pour la santé.\nComprend des informations simples sur des événements sportifs régionaux et mondiaux.",
      "actividades": "Crée une vidéo avec des conseils pour être en forme.\nCompare un sport ou un jeu populaire en France et au Panama.\nReformule l’information en français simple.\nSélectionne une activité sportive, explique ses bienfaits et partage l’information avec le groupe.\nPrésente une activité sportive touristique du Panama (surf, randonnée, plage).\nAssocie un sport à une musique ou une danse locale ou francophone (ex. fête de la musique).\nOrganise une journée spéciale avec des activités de sport, de lecture et de musique.\nFait un planning de la ville.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Lexicaux",
      "conceptual": "La météo.\nLes saisons.\nLa mode.\nLes vêtements et accessoires.\nLes achats, les commerces.\nL’argent de poche.\nLa forme, la matière.\nLes adjectifs qualificatifs pour décrire les vêtements.\nLes couleurs (révision).\nLes pièces de la maison.\nLes meubles et les objets de la chambre.\nLes logements.\nLes types de maisons.",
      "procedimental": "L’identification et nomination des vêtements / les parties de la maison / la météo.\nLa description de styles vestimentaires / d’un lieu.\nLa description de la météo / les saisons / d’un logement et de ses pièces.\nLa gestion de l’argent de poche.\nLe classement de pièces et billets d’euros.\nLa participation à une interaction d’achat.",
      "actitudinal": "Respecte les règles de la vie en ville et les lieux publics.\nParticipe aux échanges entre camarades lors des activités sur les achats et les prix.\nTient compte d’une attitude appropriée en classe.\nChoisit des vêtements adaptés aux sorties.",
      "indicadores": "Développe des stratégies de base pour organiser, acquérir, mémoriser et utiliser le vocabulaire d’un texte lu.\nDécrit son quartier / la ville et les activités quotidiennes.\nS'approprie d’une série d'informations culturelles typiques sur divers lieux touristiques français.",
      "actividades": "Écrit correctement le vocabulaire sur les lieux de la ville / les vêtements.\nLa description des vêtements dans un défilé de mode.\nConjugue correctement les verbes.\nDécrit son quartier / la ville et les activités quotidiennes.\nÉcrit des phrases simples en utilisant correctement les verbes irréguliers.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Grammaticaux",
      "conceptual": "Quelques verbes du 3ème groupe.\nLes adjectifs démonstratifs : ce, cette, cet, ces.\nLes prépositions (sur, sous, dans, à côté de, devant, derrière).\nPourquoi… ? / Parce que…\nLe genre et le nombre de quelques adjectifs.\nLes adjectifs possessifs (pluriels).\nLes exclamatifs quel, quelle, quels, quelles.\nLe conditionnel de politesse : je voudrais, j’aimerais.",
      "procedimental": "La mise en place des formes grammaticales adaptées à différentes intentions communicatives.\nL’utilisation contextualisée des verbes du 3ᵉ groupe pour décrire des actions simples.\nLa structuration correcte d’énoncés avec les adjectifs démonstratifs et possessifs pluriels.\nL’application fonctionnelle des prépositions de lieu pour situer objets et personnes et des articles contractés.\nL’emploi des structures Pourquoi… ? / Parce que… pour justifier une réponse et du conditionnel de politesse pour formuler une demande respectueuse.",
      "actitudinal": "Participe activement aux jeux grammaticaux en respectant les règles établies.\nS’implique dans les activités communicatives en acceptant de prendre la parole.\nManifeste de la confiance quand il / elle construit des phrases correctes malgré l’erreur.\nGère ses émotions quand il / elle rencontre une difficulté linguistique.",
      "indicadores": "Utilise correctement au moins deux verbes du 3ᵉ groupe dans une interaction guidée.\nFait des hypothèses sur l’emploi des adjectifs démonstratifs.\nMaîtrise l’orthographe grammaticale.\nIdentifie le verbe, son infinitif et son groupe.\nFormule une justification simple avec Pourquoi… ? / Parce que… dans une activité orale.\nAccorde correctement les adjectifs dans une production écrite courte.",
      "actividades": "Souligne dans le texte les verbes du 3ᵉ groupe.\nComplète un exercice avec la forme conjuguée adéquate.\nRelie la forme conjuguée au bon pronom personnel.\nRemplit un tableau de conjugaison du présent des verbes.\nAccorde correctement les adjectifs dans une production écrite courte.\nJoue une scène où il / elle demande un objet avec politesse ex : « Je voudrais ce sac ».\nExplique oralement où sont les objets.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Phonétiques",
      "conceptual": "Écriture et emploi des consonnes [z], [s] et [k].\nLes sons fermés : [y] (jupe) et [u] (manteau).\nL'intonation : descendante pour une demande polie.\nLes sons de la saison : distinguer [i] (hiver, gris) et [e] (été, ensoleillé).",
      "procedimental": "Discrimination auditive des consonnes [s] / [z] / [k].\nL’identification phonographique des sons dans des mots connus.\nLa production orale des voyelles fermées [y] et [u].\nLa différenciation auditive des voyelles [i] et [e].",
      "actitudinal": "Respecte le tour de parole et les règles de la communication oralee.\nMontre de la confiance dans la prise de parole, même avec un accent.\nManifeste de la persévérance dans la répétition et l’entraînement oral.",
      "indicadores": "Utilise divers moyens pour soutenir sa lecture, son écoute ou son visionnage.\nDiscrimine correctement les sons [s], [z] et [k] dans des mots familiers.\nDistingue à l’oral les voyelles [y] et [u] dans des phrases simples.",
      "actividades": "Coche le mot entendu [y] ou [u].\nFait une lecture à voix haute de mots ou des phrases très courtes.\nClasse des mots entendus selon [i] ou [e].\nRépète des mini-dialogues contenant les sons cibles.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 5 : Ma vie en ville – Socioculturels",
      "conceptual": "Les types de voyage au Panama.\nVoyage naturel (plage, forêt, montagne).\nVoyage culturel (traditions, fêtes, patrimoine).\nVoyage d’aventure (randonnée, sports, exploration).\nLa mode et les vêtements chez les ados.\nLa tenue scolaire.\nLes sorties.\nLes boutiques et le commerce.\nMagasins de vêtements.\nCentres commerciaux.\nL’histoire de la mode.\nLa mode au Panama et dans les pays francophones.\nLes grands couturiers français.\nLe tourisme responsable et le respect de l’environnement.\nLa tendance à la consommation responsable « Ecologie ».",
      "procedimental": "L’identification des différents types de voyage présents dans son pays.\nLa sélection des objets nécessaires pour un voyage.\nLa classification des vêtements et accessoires en fonction du type de voyage.\nLa description d’un itinéraire ou d’une expérience de voyage locale.\nL’importance de la mode pour les jeunes.\nLa comparaison entre la mode panaméenne et francophone.\nLa découverte des célébrités mondialement connues.",
      "actitudinal": "Manifeste de la curiosité face aux différents types de voyage.\nDéveloppe son autonomie et sa capacité à mobiliser les équipes dans des environnements de service.\nDonne des simples renseignements sur l’établissement et ses services, ainsi que sur les attraits touristiques de la région.\nValorise les traditions culturelles en participant avec enthousiasme.\nAdopte une attitude prudente et solidaire lors des randonnées ou sports extrêmes, en suivant les guides.",
      "indicadores": "Reconnaît et nomme différents types de voyage pratiqués dans son pays.\nUtilise les nouvelles technologies pour obtenir des informations sur la mode.\nReconnaît des personnalités importantes de la culture française ainsi que quelques données sur la mode et les parfums.\nChoisit des vêtements et objets adaptés à un type de voyage.\nDécrit une destination locale à l’aide du vocabulaire appris en classe.",
      "actividades": "Complète un exercice de type vrai / faux ou associe des images aux mots-clés.\nCherche des informations touristiques sur un site Internet d'une ville française.\nChoisit un club de vacances en fonction des services offerts et explique son choix.\nÉcrit correctement le vocabulaire sur les lieux de la ville / les vêtements.\nDécrit les vêtements dans un défilé de mode.\nObserve des images de destinations panaméennes et présente le type de voyage correspondant.\nExplique à un camarade (jouant le rôle d’un touriste) ce qu’il / elle doit emporter pour visiter une région du pays.\nPrésente un mini-projet de voyage local (destination, type de voyage, valise), en valorisant le tourisme responsable.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Lexicaux",
      "conceptual": "La ville.\nLes endroits.\nLes commerces.\nLes moyens de transport.\nLes directions et les mots pour situer.\nLes nombres ordinaux de 20 à 50.",
      "procedimental": "La prononciation du lexique sur les lieux de la ville / les moyens de transport.\nLa description du quartier / de la ville et les activités quotidiennes.\nL’utilisation fonctionnelle du lexique des moyens de transport pour décrire des déplacements.\nL’emploi des nombres ordinaux (20 à 50) pour situer des adresses, des étages ou des arrêts.",
      "actitudinal": "Respecte les règles de la vie en ville et les lieux publics.\nParticipe aux échanges simples lors des activités sur les achats et les prix.\nManifeste du respect envers les espaces publics et les services de sa ville.\nDéveloppe une attitude responsable dans l’usage des moyens de transport.",
      "indicadores": "Décrit son quartier / la ville et les activités quotidiennes.\nS'approprie d’une série d'informations culturelles typiques sur divers lieux touristiques français.\nPropose / invite à quelque chose / accepte et manifeste son accord / désaccord.\nIdentifie correctement des lieux, commerces et services sur un plan simple de la ville.",
      "actividades": "Fait un planning de la ville.\nConjugue correctement les verbes.\nDécrit son quartier / la ville et les activités quotidiennes.\nÉcrit des phrases simples en utilisant correctement les verbes irréguliers.\nReformule un itinéraire simple pour aider un camarade à comprendre comment arriver à destination.\nIdentifie les commerces dans un plan de la ville.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Grammaticaux",
      "conceptual": "Le verbe être, aller, venir au présent (révision).\nExprimer une action en cours de réalisation.\nLe présent continu : être + en train de + infinitif.\nLe passé récent : venir + de + infinitif.\nLe futur proche : aller + infinitif.\nLes articles contractés : à l’, à la, au, aux / du, de la, de l’, des.\nL’impératif présent.",
      "procedimental": "La conjugaison des verbes réguliers et irréguliers au présent pour parler de ses activités quotidiennes.\nLa différenciation entre le présent continu, le passé récent et le futur proche dans des situations quotidiennes.\nL’identification des articles contractés pour situer une personne ou un objet dans un lieu.\nLa construction de phrases à l’impératif pour donner des consignes simples.",
      "actitudinal": "Montre de la curiosité envers la langue en posant des questions sur les verbes révisés.\nExprime de l'enthousiasme pour les projets futurs.\nCollabore en groupe pour planifier des activités.\nAccepte les feedbacks sur son expression orale.",
      "indicadores": "Se souvient de la structure être + en train de + infinitif.\nExpose oralement ses plans pour la fin de semaine.\nIdentifie et corrige des erreurs dans un exercice écrit.\nDistingue correctement le passé récent et présent continu dans une activité orale.\nProduit des mini-dialogues intégrant les temps étudiés.",
      "actividades": "Construit des phrases à l'écrit avec le présent continu.\nMime des actions (ex. : manger) et les décrit oralement (\"Je suis en train de manger.\") en binôme (interaction).\nRédige un message simple donnant des instructions à l’impératif.\nComplète des bulles de bandes dessinées avec des phrases au présent continu.\nPlanifie oralement une sortie avec un partenaire.\nRéalise un jeu de rôle où il explique ce qu’il est en train de faire, ce qu’il vient de faire et ce qu’il va faire.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Phonétiques",
      "conceptual": "Opposition [e] / [ɛ] (aller / est).\nOpposition [u] / [y] (venir / futur).\nLiaisons obligatoires (aux amis, des élèves) (révision).\nSons nasaux [ɑ̃] (en train), [ɛ̃] (vient).",
      "procedimental": "La discrimination auditive des oppositions vocaliques fréquentes.\nLa reproduction articulée des liaisons obligatoires.\nLa prononciation des formes verbales étudiées.",
      "actitudinal": "Écoute activement pour corriger sa prononciation des oppositions [e] / [ɛ].\nArticule clairement [u] / [y] dans « venir / futur » sans hésiter, manifestant de la persévérance.",
      "indicadores": "Prononce correctement les liaisons.\nPrononce correctement les sons nasaux dans une lecture guidée.\nRépète une phrase modèle avec une intonation compréhensible.",
      "actividades": "Écoute une série de mots contenant [e] / [ɛ] ou [u] / [y] et répète la prononciation.\nLit à voix haute des phrases simples contenant des articles contractés (aux amis, des élèves).",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 6 : L’espace et l’environnement – Socioculturels",
      "conceptual": "Les quartiers et la ville.\nTypes de quartiers : historique / moderne / populaire / résidentiel / touristique / commerçant.\nLes bâtiments : musée, librairie, cathédrale, marché, centre commercial, immeuble, maison coloniale.\nLe patrimoine et l’architecture : ruelle, place, monument, façade, quartier ancien, zone rénovée.",
      "procedimental": "La description simple d’un quartier de sa ville.\nLa comparaison élémentaire entre un quartier en France et au Panama.\nLa localisation à l’aide des prépositions de lieu.",
      "actitudinal": "Respecte la diversité des modes de vie urbains et ruraux.\nÉcoute avec attention les prononciations de ses camarades.\nManifeste de la curiosité envers les réalités culturelles françaises et panaméennes.\nRespecte la diversité des environnements urbains.\nValorise son identité culturelle.\nValorise son identité locale en respectant une autre culture.\nS’exprime de manière à encourager les efforts des autres.",
      "indicadores": "Identifie les lieux emblématiques d’un quartier.\nFormule des phrases simples pour décrire un quartier.\nUtilise les prépositions de lieu dans une description.\nParticipe activement au travail de groupe et respecte les consignes.\nApprécie l'héritage panaméen comme la « pollera ou la mola » en les décrivant positivement sans stéréotypes.",
      "actividades": "Observe des images et une courte vidéo sur un quartier français et repère les lieux importants (musée, place, marché, cathédrale, commerces).\nLit un court texte descriptif d’un quartier parisien / panaméen.\nIdentifie les similitudes et les différences avec son propre quartier.\nImagine un quartier idéal avec des commerces, des transports et des espaces verts.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Scénario 2. « Allons-y, partons en voyage »",
    "objetivos": "Il / elle nomme les repas typiques de son pays et leur élaboration.\nIl / elle suit les consignes en divers contextes quotidiens.\nIl / elle identifie les informations principales d’un court témoignage de vacances afin de comprendre le contexte.",
    "temas": [
     {
      "tema": "Thème 7 : À table ! – Lexicaux",
      "conceptual": "Les aliments et les repas.\nRepas et boissons de la journée.\nLes ustensiles.\nLes courses.\nFruits et légumes, produits laitiers, les poissons et viandes...\nLes commerces (la boulangerie, la boucherie...).\nLes appréciations : bon/ sucré/ délicieux/ mauvais...\nLes expressions idiomatiques liées aux aliments.",
      "procedimental": "L’utilisation du lexique culinaire / des ustensiles dans une situation concrète.\nLa compréhension d’une recette pas à pas.\nL’expression de mesures et adverbes de quantité.\nLa connaissance de différents plats qui composent un plat.\nLa classification des produits alimentaires selon leur catégorie (fruits, légumes, viandes…).",
      "actitudinal": "Valorise l’importance de manger sain.\nRespecte les horaires d’alimentation des autres.\nAdopte une attitude responsable face à l’alimentation.\nAjoute des habitudes alimentaires saines.\nProcure de l’exercice pour se tenir en forme.",
      "indicadores": "Nomme les repas de la journée correctement.\nEmploie convenablement les articles partitifs avec les aliments.\nClassifie les aliments selon leur genre.\nJoue le rôle du client / e ou du vendeur / vendeuse.\nAssocie correctement un ustensile à son usage.\nRédige des phrases simples pour présenter un repas équilibré.\nCrée en groupe un petit stand (boulangerie, fruiterie…) / fixe des prix simples et présente ses produits à la classe.",
      "actividades": "Écoute un dialogue/ une conversation de quelqu’un et identifie les aliments et lieux.\nLit un texte court et identifie les informations sur le thème traité.\nDécrit ses habitudes alimentaires.\nRédige un menu simple pour le menu de la cantine de son école.\nDonne les ingrédients pour la préparation d’un plat.\nPrésente un jeu de rôle au marché en utilisant des expressions simples d’achat.\nAide son camarade à la création d’un régime alimentaire sain.\nClassifie les plats sucrés et salés.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Grammaticaux",
      "conceptual": "Les articles partitifs : du, de la, de l’, des.\nL’article partitif vs l’article défini.\nLa formation : verbe adorer / aimer/ préférer / détester (Je mange de la salade - Je déteste la salade).\nLa négation : ne...pas (de/ d’).\nLe présent de l’indicatif verbes (manger, aimer, prendre, boire).\nLes expressions d’obligation/ d’interdiction : il faut/ il ne faut pas.\nL’expression de la quantité : beaucoup de / peu de / trop de...\nL’expression : aller chez...",
      "procedimental": "La mise en place des articles partitifs dans divers contextes.\nL’application des articles définis avec les verbes de préférence.\nLa formulation des phrases simples en employant il faut/ il ne faut pas.\nLa précision de la quantité dans la formulation de phrases.\nLa présentation orale ou écrite d’un plat de son pays.",
      "actitudinal": "Valorise l’importance de la vie en famille.\nMontre ses goûts par la maison de ses rêves.\nParticipe aux échanges simples en utilisant les formes verbales étudiées.\nS’organise en groupe.\nParticipe à l’entraînement écrit / oral sur les verbes.",
      "indicadores": "Pose des questions à son camarade sur son alimentation.\nExprime son opinion sur un plat présenté en classe.\nComprend l’idée générale d’un texte court sur l’alimentation.\nApplique la règle des articles partitifs.\nComplète des phrases avec l’article partitif/ la quantité.",
      "actividades": "Rédige une pancarte / affiche pour montrer ses goûts alimentaires.\nDresse une liste des ingrédients qui composent un plat.\nIllustre des expressions idiomatiques liées aux aliments.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Phonétiques",
      "conceptual": "Les graphies [k] et [g].\nLa double consonne [nn].\nRévision des sons nasaux [ɑ̃], [ɛ̃], [ɔ̃].",
      "procedimental": "La discrimination à l’oral des voyelles nasales [ɔ̃], [ɑ̃], [ɛ̃].\nLa prononciation correcte /ʃ/ et /ʒ/ dans des mots fréquents (chat, jour).\nLa différence des consonnes [v] et [b] à l’oral.",
      "actitudinal": "Répète et lit à voix haute des mots et de courtes phrases en respectant les sons étudiés.\nParticipe activement aux jeux de prononciation.",
      "indicadores": "Distingue l’usage des graphies à l’oral apprises en classe.\nReconnaît les sons nasaux dans la lecture d’un texte.",
      "actividades": "Souligne les graphies qui font des sons nasaux.\nEntraîne les organes articulatoires grâce à des pratiques en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 7 : À table ! – Socioculturels",
      "conceptual": "Vie saine et en pleine forme.\nLes repas de pays francophones.\nPlats typiques panaméens.\nLes habitudes :\nLe petit déjeuner.\nLe déjeuner (entrée, plat principal, dessert et boisson).\nLe dîner.\nParité : (euro vs dollar).\nFaire des projets de vacances.\nExprimer un souhait / faire une demande polie.\nLes questions avec quel(le)(s).",
      "procedimental": "La justification simple d’un choix alimentaire en lien avec la vie saine.\nLa découverte des menus et des horaires en France.\nLa comparaison des repas typiques entre la France et ceux de notre pays.\nL’identification des repas et des aliments.\nLa description simple d’un repas équilibré.\nLa présentation d’un plat traditionnel de son pays.\nLa préparation d’une recette traditionnelle française : la bûche de Noël.\nLa dégustation du gâteau.\nLa chanson de Noël / les cartes de vœux.",
      "actitudinal": "Montre une attitude favorable à la vie saine.\nDéveloppe une attitude positive envers le patrimoine culinaire.\nAdopte des comportements responsables en matière de santé.\nValorise la découverte de plats typiques d’autres pays.\nS’intéresse aux activités vacancières de ses camarades.",
      "indicadores": "Présente un plat typique de son pays.\nParticipe à la dégustation du gâteau.\nChante les chansons de Noël ou en préparant des cartes de vœux.\nDécrit une destination à l’aide du présent de l’indicatif et des adjectifs descriptifs.\nComprend les prix affichés tant en dollars qu’en euros durant ses vacances.",
      "actividades": "Prépare une recette de Noël.\nPrésente à l’oral les ingrédients et la préparation d’un plat traditionnel du pays.\nSe sert d’enquêtes pour identifier les préférences de ses camarades sur les voyages et les repas en vacances.\nS’entraîne pour poser des questions à l’oral.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Lexicaux",
      "conceptual": "Le tri et le recyclage.\nLes matériaux : papier, carton, plastique, verre, métal.\nLes emballages et les contenants.\nLes déchets et la gestion des ordures.\nLa poubelle, le bac de tri.\nLes actions écologiques au quotidien.\nLe gaspillage alimentaire.\nRéduire, réutiliser, recycler.\nÉconomiser l’eau et l’électricité.\nLa publicité écologique et les campagnes de sensibilisation.",
      "procedimental": "Le traitement des déchets organiques et non organiques dans la communauté.\nLa sensibilisation à la conservation de l’environnement.\nLa classification des déchets par couleurs et toxicité.\nLa gestion des politiques publiques de ramassage des ordures.",
      "actitudinal": "S’engage aux bonnes causes par rapport à la récupération du papier et aux déchets.\nPropose des démarches favorables au tri.\nMontre une attitude positive aux avis des camarades en rapport à des initiatives pour le traitement des déchets.",
      "indicadores": "S’engage aux initiatives bénéfiques pour la société.\nÉtablit des propos quotidiens bénéfiques pour sa communauté.",
      "actividades": "Fabrique des canettes avec des matériaux recyclés.\nPrépare des mini-exposés pour renseigner sur les conséquences de la pollution.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Grammaticaux",
      "conceptual": "Il y a + articule indéfini.\nNégation.\nQuelques verbes réguliers (jeter, recycler, trier).\nAffirmation et négation.\nC’est/Ce sont + adjectifs simples/ en matériel.\nPartitifs (du/de l’/de la/des).\nJ’aime/ je n’aime pas de.\nImpératif (recycle/il faut ou il ne faut pas).",
      "procedimental": "La formulation des locutions impersonnelles pour nommer des déchets courants.\nLa rédaction des consignes à l’usage des partitifs.\nLa participation écrite à des jeux de rôles (faire les courses écologiques, tri des déchets).",
      "actitudinal": "Adopte une attitude responsable envers l’environnement.\nCollabore aux activités de pratiques environnementales.\nMontre de l’intérêt pour la protection de la planète.",
      "indicadores": "Met en pratique des règles écologiques envers l’environnement.\nDéveloppe une autonomie et une responsabilité au quotidien.",
      "actividades": "Crée une pancarte identifiant les bénéfices du tri et du recyclage.\nDécrit les affiches didactiques en tant que jeu ludique.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Phonétiques",
      "conceptual": "Rythme et accent du français.\nIntonation des questions : est-ce que je recycle / tu jettes les papiers ?\nLiaison : article défini ou indéfini + nom / pronom + nom : des emballages / nous utilisons.\nVoyelles ouvertes ou fermées [é] [è].",
      "procedimental": "La reconnaissance et la distinction des sons [é] [è].\nL’utilisation d’une intonation claire pour poser des questions.",
      "actitudinal": "A confiance en soi au moment de parler avec quelqu’un.\nS’intéresse à la communication orale avec ses camarades.",
      "indicadores": "Formule des questions en employant la structure apprise.\nRépète des mots clés avec une prononciation compréhensible.",
      "actividades": "Écoute des enregistrements pour améliorer sa prononciation.\nFait des répétitions en chaîne en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 8 : L’environnement et la consommation responsable – Socioculturels",
      "conceptual": "Les fêtes et les traditions du Panama.\nLes plats traditionnels de Noël (la bûche de Noël).\nInterculturel : les loisirs des ados français, les vacances, les classes de découverte.",
      "procedimental": "La citation des fêtes traditionnelles du Panama en décembre.\nL’énumération des loisirs en vacances chez les ados français.",
      "actitudinal": "Respecte la culture panaméenne.\nMontre de la curiosité pour les loisirs des autres.\nÉcoute les opinions des autres.",
      "indicadores": "Présente à l’oral les ingrédients et fait la préparation d’un plat traditionnel du pays.\nPrépare une recette de Noël.\nPrépare des cartes de Noël.",
      "actividades": "Joue aux cartes avec des images des fêtes.\nSe présente oralement devant la classe.\nFait une interview en binôme.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Lexicaux",
      "conceptual": "Tourisme-sujets de mémoire.\nL’aéroport.\nRéservation et hôtel (concepts basiques en tourisme).\nLe tourisme interne.\nVocabulaire.\nMoyens de transport et déplacement.\nLa digitalisation au tourisme (réseaux sociaux et promotion).",
      "procedimental": "La compréhension du vocabulaire de base à l’aéroport.\nLa demande d’informations simples (où est...).\nL’expression de consignes courtes en voyage.",
      "actitudinal": "Valorise la culture et les destinations locales.\nRespecte les règles de transports.\nUtilise le numérique responsablement.",
      "indicadores": "Utilise le vocabulaire touristique.\nDécrit ses déplacements.\nParle d’une destination en montrant des photos.",
      "actividades": "Fait un sondage : destinations préférées.\nColore les destinations préférées de ses camarades sur une carte.\nPlanifie un voyage : niveau débutant.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Grammaticaux",
      "conceptual": "Compléter un formulaire de réservation en ligne.\nLes indications dans l’avion (verbes attacher, détacher, s’asseoir).\nRédaction de méls courts.",
      "procedimental": "Le remplissage d’un formulaire de réservation.\nL’écriture des consignes simples à des usages divers.\nLa rédaction de textes simples.",
      "actitudinal": "Est attentif et précis.\nRespecte les consignes écrites.\nDéveloppe l’autonomie.",
      "indicadores": "Remplit un formulaire sans aide majeure.\nMet en pratique les consignes apprises.\nSe sert des structures de base pour l’élaboration de ses textes.",
      "actividades": "Complète de faux formulaires d’hôtels.\nDramatise un jeu de rôle : réceptionniste-client.\nCopie des numéros et dates (dictée).",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Phonétiques",
      "conceptual": "Les sons difficiles pour les débutants.\n/y/ comme dans tu, bus, juillet.\nDifférence /u/ et /y/ (tout / tu).\n/ʁ/ (le “r” français) comme dans voyage, Paris, restaurant.",
      "procedimental": "La distinction des sons difficiles.\nL’articulation des sons gutturaux (« r » français).",
      "actitudinal": "S’entraîne à l’écoute et à la répétition.\nImite les mouvements de la bouche appris en classe.",
      "indicadores": "Valorise l’aide de ses camarades.\nProcure l’ordre en classe.",
      "actividades": "Écoute des enregistrements, puis répète.\nCorrige l’articulation à l’aide d’un miroir.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 9 : Vive les vacances ! – Socioculturels",
      "conceptual": "La lecture et les types de livres.\nLes éléments du livre : couverture, illustration, chapitre, titre, résumé, auteur, personnage.\nLes actions de lecture : lire, feuilleter, choisir, comprendre, imaginer, résumer.\nLes poèmes / chansons / les cartes de vœux de Noël.\nLes genres : roman illustré, bande dessinée, conte, album, documentaire, roman jeunesse.\nEntraînement pour le DELF (débutant A1.1).",
      "procedimental": "La reconnaissance des différents genres littéraires.\nLa compréhension d’un thème général d’une chanson.\nL’écoute des mots simples en littérature.",
      "actitudinal": "Développe la confiance et la créativité.\nParticipe activement.\nRespecte la production des autres.",
      "indicadores": "Répète correctement les textes lus.\nIdentifie les mots clés d’un texte.\nParticipe à la récitation en classe.",
      "actividades": "Écoute et répète.\nComplète des paroles (jeu de rimes).",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "11°",
  "horas": "3",
  "bachiller": "Turismo",
  "programa": "Francés 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 3. Le français et le retour au lycée",
    "objetivos": "L’étudiant (e) identifie les salutations culturelles afin de les utiliser correctement dans des situations de communications diverses.\nIl /elle décrit des personnes en mentionnant leurs caractéristiques physiques afin de présenter un portrait simple et cohérent à l’oral ou à l’écrit.\nIl /elle présente ses activités quotidiennes dans le lycée en employant le vocabulaire des lieux et des moments de la journée.",
    "temas": [
     {
      "tema": "Thème 10 : Faisons connaissance – Lexicaux",
      "conceptual": "Situations formelles / informelles :\n« tu » et « vous ».\nMonsieur, madame, mademoiselle.\nComment allez-vous ? Très bien merci et vous ?",
      "procedimental": "L’identification des différentes façons de saluer et de prendre congé à l’écrit et à l’oral.\nL’emploi des salutations en respectant la relation avec l’interlocuteur.",
      "actitudinal": "S’intéresse à la présentation orale d’un ami.\nS’adapte culturellement aux codes sociaux francophones.",
      "indicadores": "Présente de différentes façons de saluer et prendre congé à l’aide des documents sonores, visuels et écrits.\nS’organise en petit groupe pour utiliser « tu / vous » à l’oral (étudiant / professeur).",
      "actividades": "Fait un petit dialogue en employant les différentes manières de saluer.\nSimule une situation en binôme en utilisant « tu / vous » selon le contexte et les personnages.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Grammaticaux",
      "conceptual": "Les pronoms sujets.\nLes verbes réguliers et irréguliers (être, avoir, s’appeler, habiter…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’utilisation des structures nécessaires pour se présenter ou présenter quelqu’un.\nLa conjugaison des verbes réguliers et irréguliers.",
      "actitudinal": "S’intéresse à l’utilisation correcte des verbes dans les situations orales.\nAssocie le pronom sujet à la bonne forme du verbe.",
      "indicadores": "Pratique oralement et par écrit la présentation personnelle.\nConjugue correctement les verbes selon les phrases.",
      "actividades": "Remplace un groupe nominal par le pronom sujet correct.\nRédige des phrases simples avec des verbes au présent.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Phonétiques",
      "conceptual": "Le rythme et l’intonation de la phrase.",
      "procedimental": "L’emploi du rythme de la phrase.",
      "actitudinal": "Démontre son intérêt par la prononciation française.",
      "indicadores": "Utilise le rythme de la phrase dans la prononciation.",
      "actividades": "Prononce le vocabulaire avec le rythme et l’intonation.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Socioculturels",
      "conceptual": "La rentrée et les règles de la classe.\nLe respect et l’inclusion aux pays francophones.\nLa rentrée.\nLe calendrier scolaire.\nLes uniformes.\nLa cantine et les habitudes alimentaires des ados.\nLes droits et devoirs des élèves.",
      "procedimental": "L’interaction entre copains.\nLa comparaison de la rentrée entre son pays et les pays francophones.\nL’achat et la distribution des aliments à la cantine.",
      "actitudinal": "Respecte des règles et des autres.\nÉcoute activement aux autres.\nTient compte des bonnes habitudes alimentaires.",
      "indicadores": "Respecte les règles de prise de parole durant les discussions.\nDistingue quels sont les aliments nutritifs de ceux gras.\nPrépare son horaire de classes.",
      "actividades": "Lit à haute voix les consignes à suivre en classe.\nComplète son horaire avec les informations fournies.\nAnalyse en groupe le manuel de conduite en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Lexicaux",
      "conceptual": "Les parties du corps et du visage.\nTraits physiques et de caractère (petit, grand, beau, sympa...).\nDécrire les styles.\nLes vêtements.\nLa concordance de couleur (féminin et masculin, singulier et pluriel).\nLa taille, le poids.",
      "procedimental": "La prononciation du vocabulaire du corps.\nLa présentation / description physique et le caractère de quelqu’un ou d’un membre de la famille.\nLe renforcement du vocabulaire de vêtements, les couleurs, etc…\nL’organisation de l’information pour décrire quelqu’un ou quelque chose avec les adjectifs qualificatifs.",
      "actitudinal": "Respecte les différences physiques et les types de caractères de chaque étudiant(e).\nParticipe aux jeux de description physique.",
      "indicadores": "Se décrit oralement / par écrit à l’aide des images.\nDécrit les aspects physiques et le caractère d’un membre de la famille ou de quelqu’un.\nConjugue correctement les verbes à l’oral et par l’écrit.",
      "actividades": "Distingue les adjectifs qualificatifs selon le genre et le nombre à l’oral et par écrit à l’aide des images ou des photos.\nPrésente oralement la description physique de lui-même / d’un personnage / un (e) ami (e) à l’aide d’une affiche.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Grammaticaux",
      "conceptual": "L’adjectif qualificatif (genre et nombre / beau, belle…).\nVerbes réguliers et irréguliers (être, avoir, porter, mettre, s’appeler…) au présent de l’indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’utilisation des verbes au présent de l’indicatif : affirmative, négative et interrogative.",
      "actitudinal": "Présente à l’entraînement écrit / oral sur les verbes et les adjectifs qualificatifs.",
      "indicadores": "Utilise les verbes les plus fréquents au présent.",
      "actividades": "Conjugue correctement les verbes dans une épreuve écrite.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Phonétiques",
      "conceptual": "Les combinaisons de voyelles consonnes orales [e] [ɛ] aux adjectifs et aux verbes réguliers et irréguliers.",
      "procedimental": "La prononciation des combinaisons de voyelles : [e] [ɛ] à la lecture de textes en classe.",
      "actitudinal": "Montre son intérêt par l’intonation des sons en français.",
      "indicadores": "Écoute la différence des combinaisons des voyelles.",
      "actividades": "Répète et prononce les sons selon les combinaisons des voyelles.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Socioculturels",
      "conceptual": "La France et les pays francophones : les villes les plus importantes.",
      "procedimental": "L’identification des pays francophones et des villes les plus importantes et des personnages célèbres.",
      "actitudinal": "Valorise la culture et la diversité des pays francophones.\nRespecte les opinions et les différences culturelles.",
      "indicadores": "Présente à l’oral / par écrit, en petit groupe, un pays francophone à l’aide d’un plan et des images / des cartes postales.\nSitue les pays francophones et les villes les plus importantes dans une carte.",
      "actividades": "Fait un exercice de localisation en ligne des pays francophones et des villes les plus importantes sur une carte.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Lexicaux",
      "conceptual": "La description du lycée.\nL’emploi du temps et les activités scolaires (le matin, midi, l’après-midi, le soir, la nuit).\nL’heure.",
      "procedimental": "La description du lycée à l’aide d’informations générales.\nL’organisation du temps libre au lycée et chez lui selon le moment de la journée.",
      "actitudinal": "Partage les activités avec ses amis au lycée.\nChoisit des activités personnelles pour partager avec les autres.\nFait des jeux de localisation / description.",
      "indicadores": "Décrit oralement / par écrit son emploi du temps à l’aide d’un plan et des images d’un lycée.\nDessine le plan du lycée avec ses lieux pour les présenter à l’oral.",
      "actividades": "Repère les lieux du lycée à partir du document sonore.\nDécrit le lycée et l’emploi du temps en utilisant les moments de la journée.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Grammaticaux",
      "conceptual": "Les prépositions de lieu (à gauche, à droite, sur, sous, etc...).\nAdverbes de lieu : loin, près, ici, là, là-bas.\nLes verbes pronominaux.\nLes verbes réguliers et irréguliers au présent de l’Indicatif : (aller, écrire, étudier, écouter, manger, jouer, lire…) formes : affirmative, négative et interrogative.\nExpression : il y a, il n’y a pas.",
      "procedimental": "Le dessin d’un plan de l’établissement scolaire.\nLa localisation dans l’espace avec les adverbes de lieu.\nL’utilisation des verbes dans la description des activités quotidiennes.\nLa description d’une journée au lycée / à la maison.",
      "actitudinal": "Valorise le temps libre des camarades en ville.\nParticipe de manière responsable aux activités orales et écrites en utilisant correctement les expressions de l’heure et le vocabulaire scolaire.",
      "indicadores": "Identifie les endroits par écrit (la salle de classe, la cantine...) à l’aide du plan.\nAssocie correctement les prépositions de lieu dans une image ou une phrase simple.\nUtilise correctement les adverbes dans les phrases écrites.",
      "actividades": "Présente les activités qu’il /elle fait au lycée dans un collage.\nConjugue correctement les verbes dans un exercice écrit.\nRépond aux questions sur la localisation des lieux du lycée à partir d’un texte.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Socioculturels",
      "conceptual": "Fête nationale française (le 14 juillet).",
      "procedimental": "L’organisation d’une présentation culturelle sur un jour férié français.",
      "actitudinal": "S’organise en petits groupes et s’amuse en préparant une fête.",
      "indicadores": "Présente un projet sur la Fête nationale française.",
      "actividades": "Fait une dramatisation en groupe de la Fête nationale française (le 14 juillet).",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 4. Ma ville en mouvement",
    "objetivos": "L’étudiant (e) décrit des actions simples en utilisant correctement le lexique des sports et loisirs.\nIl / elle identifie les lieux de la ville et leur localisation à l’aide des prépositions.\nIl / elle valorise l’emploi des adjectifs qualificatifs, possessifs, les comparatifs et les superlatifs pour décrire et comparer quelque chose.",
    "temas": [
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Lexicaux",
      "conceptual": "Les sports et les loisirs en groupe et individuel.\nLes nombres cardinaux et ordinaux.\nLes nombres 70 à 1000.\nLa nature et la planète.\nLe recyclage.",
      "procedimental": "L’identification des sports et des loisirs dans le lycée et en ville.\nL’organisation du temps libre et les loisirs ou les activités écologiques.",
      "actitudinal": "Parle de ses sports et ses loisirs préférés et lycée dans la vie.\nS’organise en petits groupes pour participer aux activités de recyclage.",
      "indicadores": "Présente son sport préféré à l’aide d’audiovisuel.\nOrganise et participe aux activités de recyclage à l’école.",
      "actividades": "Écoute un document sonore sur les sports et les loisirs.\nPrésente un document audiovisuel sur les sports / les activités de loisirs préférés de la ville.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Grammaticaux",
      "conceptual": "Les articles contractés.\nLes articles partitifs.\nLes adjectifs qualificatifs (grand, petit, lent, rapide...).\nLa comparaison des adjectifs : plus, moins, aussi.\nLes verbes réguliers et irréguliers (courir, sauter, lire, réduire, aimer…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "La description des activités physiques ou préférences sportives.\nLa conjugaison des verbes réguliers et irréguliers au présent dans les phrases.",
      "actitudinal": "Participe de l’importance d’un monde de vie active et en pleine forme.",
      "indicadores": "Décrit correctement son sport / ses loisirs préférés.\nConjugue les verbes fréquents au présent dans des phrases affirmatives ou négatives.",
      "actividades": "Participe aux ateliers écrits sur le recyclage à l’école.\nLa conjugaison des verbes fréquents au présent.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Socioculturels",
      "conceptual": "Les sports, compétitions et événements dans le monde francophone et au Panama.\nLe tour de France.\nLe mondial de football.",
      "procedimental": "La comparaison des sports français et panaméens dans une vidéo ou une infographie sur le Tour de France et les sports au Panama.",
      "actitudinal": "S’intéresse aux athlètes les plus importants du Panama et au monde francophone.",
      "indicadores": "Compare les sports français et panaméens à l’aide des recherches en ligne.",
      "actividades": "Regarde une courte vidéo ou une infographie sur Le Tour de France.\nPrépare une présentation sur les sports au Panama et en France.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Lexicaux",
      "conceptual": "Les lieux de la ville.\nLes prépositions de lieu.\nLes moyens des transports.\nLes expressions de temps (demain, l’année prochaine…).",
      "procedimental": "La formulation des demandes simples avec le vocabulaire adapté pour parler des lieux publics.\nLa présentation des lieux, les caractéristiques et l’ambiance de la ville.",
      "actitudinal": "Participe aux questions et réponses simples sur la localisation d’un lieu de la ville.\nDéveloppe le sens de l’orientation et l’autonomie.",
      "indicadores": "Pose et répond aux questions concernant la localisation d’un lieu dans la ville.",
      "actividades": "Joue une scène où on cherche un endroit dans la ville.\nCrée un plan de la ville pour présenter et explique où se trouve le lycée.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Grammaticaux",
      "conceptual": "Il y a / il n’y a pas.\nÀ / en + transport.\nLe passé récent : venir de + infinitif.\nLe futur proche : aller + infinitif.\nL’expression « être en train de ».\nLe pronom y / en.",
      "procedimental": "L’emploi des verbes au passé récent et au futur proche.\nL’expression du déplacement et du moyen de transport.",
      "actitudinal": "Utilise des conjugaisons correctes dans les interactions quotidiennes.\nParticipe activement aux échanges oraux simples.",
      "indicadores": "Formule des phrases/questions simples sur les moyens de transports dans la ville à l’aide des verbes au passé récent et au futur proche.",
      "actividades": "Conjugue correctement les verbes dans un exercice écrit.\nPrésente un court texte décrivant un lieu, une action récente et un projet proche en utilisant les structures étudiées.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Phonétiques",
      "conceptual": "Les voyelles [y] [u].\nPoint phonétique :\nDifférence et discrimination [y] [u].\nRépétition en transport.\nEnchaînement : en train de.\nRythme de la phrase longue.",
      "procedimental": "L’identification du son correct en fonction de la combinaison [y] [u] dans des textes.\nLa discrimination de sons dans les textes proposés.\nL’emploi des pronoms y et en à l’oral.",
      "actitudinal": "Montre son intérêt pour la distinction des sons dans un atelier oral.\nÉcoute attentivement en classe.\nFait preuve de motivation et de persévérance.",
      "indicadores": "Emploie la bonne prononciation de [y] [u] dans un exercice oral de répétition.\nParle de ses projets professionnels en employant le futur proche.\nRemplace et complète avec en et y.",
      "actividades": "Lit des phrases en utilisant [y] [u] pour vérifier l’application correcte de sa prononciation.\nParticipe aux jeux de rôle en classe.\nRépète en corrigeant ses erreurs à l’aide de ses notes.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Lexicaux",
      "conceptual": "Les achats.\nLes magasins et les commerces.\nLes couleurs, la taille, etc.\nLe prix et les chiffres.",
      "procedimental": "L’identification des différents endroits de la ville où l’on achète des produits.\nLa comparaison des produits et des prix.",
      "actitudinal": "Exprime clairement ses besoins et ses préférences concernant un produit.\nDemande le prix ou les promotions d’un article.",
      "indicadores": "Demande de l’information d’un produit dans un magasin.\nComprend une étiquette de prix ou une affiche de promotion.",
      "actividades": "Pratique un dialogue simulé d’achat dans un commerce.\nCrée en groupe une vitrine d’un magasin avec des prix et noms de produits.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Grammaticaux",
      "conceptual": "Les adjectifs (révision).\nLes adjectifs possessifs (un seul/plusieurs possesseurs).\nRévision des comparatifs.\nLes superlatifs (le meilleur, le mieux, le pire...).\nLes verbes réguliers et irréguliers (acheter, payer, choisir, prendre, porter…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’interaction avec un vendeur et l’expression de sa préférence pour un produit en utilisant les verbes liés aux achats.\nL’interprétation d’une courte annonce en utilisant des verbes au présent de l’Indicatif.",
      "actitudinal": "Écoute les recommandations du vendeur avant l’achat.\nParticipe activement aux jeux de rôles en faisant les achats dans les commerces de la ville et ses besoins.",
      "indicadores": "Compare les prix et les articles selon les commerces et ses goûts.\nUtilise les verbes correctement pour faire des annonces des achats.",
      "actividades": "Identifie et compare deux magasins avec ses produits et ses prix à l’aide d’un texte.\nRegarde des images en comparant la mode panaméenne et française en utilisant des phrases simples.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Socioculturels",
      "conceptual": "La mode au Panama et en France.\nTendance et nouveautés chez les jeunes au Panama (couleurs, tons, couple, styles).",
      "procedimental": "La comparaison entre la mode panaméenne et française (vêtements, styles, etc...).\nL’intérêt pour la mode, couleur et styles chez les Panaméens.",
      "actitudinal": "Respecte la diversité culturelle dans les styles vestimentaires.\nCompare ses intérêts en tendance de mode et ceux de ses camarades.",
      "indicadores": "Compare deux modes en utilisant plus / moins / aussi…que.\nExprime ses tendances de mode préférées à l’aide d’un exposé.",
      "actividades": "Crée un mini-marché en classe avec les étiquettes de prix et une tenue populaire en France et au Panama (chic, classique, urbaine).",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 5. Vive les fêtes et la gastronomie",
    "objetivos": "L’étudiant (e) identifie et utilise le vocabulaire lié aux repas, aux aliments, aux objets de la cuisine et aux produits régionaux de la France et du Panama.\nIl / elle décrit les fêtes traditionnelles, les jours fériés, les festivals et les célébrations culturelles en France et au Panama.\nIl / elle organise une fête (anniversaire, Noël…) en utilisant le vocabulaire des achats, des invités et des activités festives.",
    "temas": [
     {
      "tema": "Thème 16 : Cuisine et culture – Lexicaux",
      "conceptual": "Les repas, la nourriture et le menu.\nLes objets de la table et de la cuisine.\nLes recettes de cuisine.\nLes produits régionaux.",
      "procedimental": "L’identification des objets de la table et de la cuisine.\nLa préparation d’une recette française / panaméenne.",
      "actitudinal": "Respecte les règles de politesse à table.\nS’amuse en préparant la recette française.\nParticipe à la dégustation du plat.",
      "indicadores": "Traduit les mots concernant le repas et la table en français.\nDécrit oralement / par écrit et en petit groupe la préparation de la recette.",
      "actividades": "Fait une dictée sur le vocabulaire.\nPrésente oralement / par écrit et en petit groupe la préparation de la recette à l’aide des images.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 16 : Cuisine et culture – Grammaticaux",
      "conceptual": "Les adverbes de quantité.\nLes articles partitifs.\nLes adverbes d’intensité (un peu, assez, très, trop, pas du tout).\nL’impératif : affirmatif et négatif.\nLe pronom « en ».",
      "procedimental": "L’emploi des verbes à l’impératif dans une recette française.\nLa reconnaissance des articles partitifs dans un document court.",
      "actitudinal": "S’intéresse à l’utilisation correcte de la grammaire dans les exposés / le dossier écrit sur les recettes de cuisine.",
      "indicadores": "Utilise correctement les adverbes de quantité, les partitifs et l’impératif dans la présentation d’une recette.",
      "actividades": "Fait un exercice écrit sur les adverbes de quantité, les partitifs et l’impératif.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 16 : Cuisine et culture – Socioculturels",
      "conceptual": "Gastronomie de la France et du Panama.\nIntroduction à une fable ou un roman français connus.",
      "procedimental": "La présentation des produits régionaux sur une carte de la France / du Panama.\nLa reconnaissance des fables ou romans populaires.",
      "actitudinal": "Démontre son intérêt par la gastronomie française / panaméenne.\nS’intéresse à la lecture brève en classe.",
      "indicadores": "Présente en petit groupe un exposé / panneau d’affichage sur un menu français et panaméen.\nLit un mini-roman populaire.",
      "actividades": "Crée une recette et l’explique à l’oral / par écrit.\nLit une fable.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Lexicaux",
      "conceptual": "Le calendrier et les jours fériés.\nLes fêtes traditionnelles, les foires, les festivals et les manifestations culturelles.\nLa fête : organisation, achats, invités...pour fêter l’anniversaire de qqn, un mariage…\nNoël : chansons, plats, cartes de vœux...",
      "procedimental": "La présentation des fêtes traditionnelles (carnaval, décoration, repas, etc.) et les traditions des deux pays.\nLa compréhension et interprétation d’une chanson de Noël simple.",
      "actitudinal": "S’intéresse aux manifestations culturelles du Panama et de la France.\nAdopte une attitude de respect vers les traditions de Noël francophones et panaméennes, en valorisant la diversité culturelle.",
      "indicadores": "Présente la dramatisation d’une fête d’anniversaire / un mariage.\nIdentifie correctement le vocabulaire, une chanson.\nFormule un souhait de Noël et crée une carte de vœux en français.",
      "actividades": "Présente oralement une fête dans un sketch.\nRédige en français l’organisation d’une fête.\nÉcoute et complète et chante la chanson « Vive le vent ».\nÉcrit une carte de vœux.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Grammaticaux",
      "conceptual": "Les verbes réguliers et irréguliers (aller, vouloir, mettre, prendre, acheter, venir…) au présent de l’Indicatif : affirmative, négative et interrogative.\nLe futur proche : aller au présent + infinitif.\nLe futur simple.\nLe passé récent.",
      "procedimental": "L’utilisation des verbes au présent de l’Indicatif.\nLa distinction entre présent et futur proche.",
      "actitudinal": "S’intéresse à l’utilisation correcte de la grammaire dans un sketch concernant l’organisation d’une fête.",
      "indicadores": "Distingue un verbe régulier d’un verbe irrégulier dans une activité.\nFormule correctement une question simple au présent.",
      "actividades": "Conjugue correctement les verbes dans un exercice écrit.\nTransforme des phrases / textes selon les formules grammaticales correctes.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Socioculturels",
      "conceptual": "Ma fête idéale à la française / panaméenne.",
      "procedimental": "La recherche en ligne sur les jours fériés, les fêtes, les foires, les festivals et les manifestations culturelles du Panama et de la France.",
      "actitudinal": "Respecte la diversité culturelle dans les fêtes.",
      "indicadores": "Démontre son intérêt par la prononciation française dans l’exposé concernant les jours fériés / les foires / les festivals / les fêtes traditionnelles.\nFait un projet écrit sur les étapes dans l’organisation d’une fête.",
      "actividades": "Fait une dramatisation en groupe d’une fête d’anniversaire / un mariage, etc.",
      "obj": [
       1
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Francés",
  "grado": "11°",
  "horas": "3",
  "bachiller": "Humanidades",
  "programa": "Francés 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Comunicativa",
   "Aprender a aprender"
  ],
  "areas": [
   {
    "area": "Scénario 3. Le français et le retour au lycée",
    "objetivos": "L’étudiant (e) identifie les salutations culturelles afin de les utiliser correctement dans des situations de communications diverses.\nIl /elle décrit des personnes en mentionnant leurs caractéristiques physiques afin de présenter un portrait simple et cohérent à l’oral ou à l’écrit.\nIl /elle présente ses activités quotidiennes dans le lycée en employant le vocabulaire des lieux et des moments de la journée.",
    "temas": [
     {
      "tema": "Thème 10 : Faisons connaissance – Lexicaux",
      "conceptual": "Situations formelles / informelles :\n« tu » et « vous ».\nMonsieur, madame, mademoiselle.\nComment allez-vous ? Très bien merci et vous ?",
      "procedimental": "L’identification des différentes façons de saluer et de prendre congé à l’écrit et à l’oral.\nL’emploi des salutations en respectant la relation avec l’interlocuteur.",
      "actitudinal": "S’intéresse à la présentation orale d’un ami.\nS’adapte culturellement aux codes sociaux francophones.",
      "indicadores": "Présente de différentes façons de saluer et prendre congé à l’aide des documents sonores, visuels et écrits.\nS’organise en petit groupe pour utiliser « tu / vous » à l’oral (étudiant / professeur).",
      "actividades": "Fait un petit dialogue en employant les différentes manières de saluer.\nSimule une situation en binôme en utilisant « tu / vous » selon le contexte et les personnages.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Grammaticaux",
      "conceptual": "Les pronoms sujets.\nLes verbes réguliers et irréguliers (être, avoir, s’appeler, habiter…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’utilisation des structures nécessaires pour se présenter ou présenter quelqu’un.\nLa conjugaison des verbes réguliers et irréguliers.",
      "actitudinal": "S’intéresse à l’utilisation correcte des verbes dans les situations orales.\nAssocie le pronom sujet à la bonne forme du verbe.",
      "indicadores": "Pratique oralement et par écrit la présentation personnelle.\nConjugue correctement les verbes selon les phrases.",
      "actividades": "Remplace un groupe nominal par le pronom sujet correct.\nRédige des phrases simples avec des verbes au présent.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Phonétiques",
      "conceptual": "Le rythme et l’intonation de la phrase.",
      "procedimental": "L’emploi du rythme de la phrase.",
      "actitudinal": "Démontre son intérêt par la prononciation française.",
      "indicadores": "Utilise le rythme de la phrase dans la prononciation.",
      "actividades": "Prononce le vocabulaire avec le rythme et l’intonation.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 10 : Faisons connaissance – Socioculturels",
      "conceptual": "La rentrée et les règles de la classe.\nLe respect et l’inclusion aux pays francophones.\nLa rentrée.\nLe calendrier scolaire.\nLes uniformes.\nLa cantine et les habitudes alimentaires des ados.\nLes droits et devoirs des élèves.",
      "procedimental": "L’interaction entre copains.\nLa comparaison de la rentrée entre son pays et les pays francophones.\nL’achat et la distribution des aliments à la cantine.",
      "actitudinal": "Respecte des règles et des autres.\nÉcoute activement aux autres.\nTient compte des bonnes habitudes alimentaires.",
      "indicadores": "Respecte les règles de prise de parole durant les discussions.\nDistingue quels sont les aliments nutritifs de ceux gras.\nPrépare son horaire de classes.",
      "actividades": "Lit à haute voix les consignes à suivre en classe.\nComplète son horaire avec les informations fournies.\nAnalyse en groupe le manuel de conduite en classe.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Lexicaux",
      "conceptual": "Les parties du corps et du visage.\nTraits physiques et de caractère (petit, grand, beau, sympa...).\nDécrire les styles.\nLes vêtements.\nLa concordance de couleur (féminin et masculin, singulier et pluriel).\nLa taille, le poids.",
      "procedimental": "La prononciation du vocabulaire du corps.\nLa présentation / description physique et le caractère de quelqu’un ou d’un membre de la famille.\nLe renforcement du vocabulaire de vêtements, les couleurs, etc…\nL’organisation de l’information pour décrire quelqu’un ou quelque chose avec les adjectifs qualificatifs.",
      "actitudinal": "Respecte les différences physiques et les types de caractères de chaque étudiant(e).\nParticipe aux jeux de description physique.",
      "indicadores": "Se décrit oralement / par écrit à l’aide des images.\nDécrit les aspects physiques et le caractère d’un membre de la famille ou de quelqu’un.\nConjugue correctement les verbes à l’oral et par l’écrit.",
      "actividades": "Distingue les adjectifs qualificatifs selon le genre et le nombre à l’oral et par écrit à l’aide des images ou des photos.\nPrésente oralement la description physique de lui-même / d’un personnage / un (e) ami (e) à l’aide d’une affiche.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Grammaticaux",
      "conceptual": "L’adjectif qualificatif (genre et nombre / beau, belle…).\nVerbes réguliers et irréguliers (être, avoir, porter, mettre, s’appeler…) au présent de l’indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’utilisation des verbes au présent de l’indicatif : affirmative, négative et interrogative.",
      "actitudinal": "Présente à l’entraînement écrit / oral sur les verbes et les adjectifs qualificatifs.",
      "indicadores": "Utilise les verbes les plus fréquents au présent.",
      "actividades": "Conjugue correctement les verbes dans une épreuve écrite.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Phonétiques",
      "conceptual": "Les combinaisons de voyelles consonnes orales [e] [ɛ] aux adjectifs et aux verbes réguliers et irréguliers.",
      "procedimental": "La prononciation des combinaisons de voyelles : [e] [ɛ] à la lecture de textes en classe.",
      "actitudinal": "Montre son intérêt par l’intonation des sons en français.",
      "indicadores": "Écoute la différence des combinaisons des voyelles.",
      "actividades": "Répète et prononce les sons selon les combinaisons des voyelles.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 11 : Portraits en mots – Socioculturels",
      "conceptual": "La France et les pays francophones : les villes les plus importantes.",
      "procedimental": "L’identification des pays francophones et des villes les plus importantes et des personnages célèbres.",
      "actitudinal": "Valorise la culture et la diversité des pays francophones.\nRespecte les opinions et les différences culturelles.",
      "indicadores": "Présente à l’oral / par écrit, en petit groupe, un pays francophone à l’aide d’un plan et des images / des cartes postales.\nSitue les pays francophones et les villes les plus importantes dans une carte.",
      "actividades": "Fait un exercice de localisation en ligne des pays francophones et des villes les plus importantes sur une carte.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Lexicaux",
      "conceptual": "La description du lycée.\nL’emploi du temps et les activités scolaires (le matin, midi, l’après-midi, le soir, la nuit).\nL’heure.",
      "procedimental": "La description du lycée à l’aide d’informations générales.\nL’organisation du temps libre au lycée et chez lui selon le moment de la journée.",
      "actitudinal": "Partage les activités avec ses amis au lycée.\nChoisit des activités personnelles pour partager avec les autres.\nFait des jeux de localisation / description.",
      "indicadores": "Décrit oralement / par écrit son emploi du temps à l’aide d’un plan et des images d’un lycée.\nDessine le plan du lycée avec ses lieux pour les présenter à l’oral.",
      "actividades": "Repère les lieux du lycée à partir du document sonore.\nDécrit le lycée et l’emploi du temps en utilisant les moments de la journée.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Grammaticaux",
      "conceptual": "Les prépositions de lieu (à gauche, à droite, sur, sous, etc...).\nAdverbes de lieu : loin, près, ici, là, là-bas.\nLes verbes pronominaux.\nLes verbes réguliers et irréguliers au présent de l’Indicatif : (aller, écrire, étudier, écouter, manger, jouer, lire…) formes : affirmative, négative et interrogative.\nExpression : il y a, il n’y a pas.",
      "procedimental": "Le dessin d’un plan de l’établissement scolaire.\nLa localisation dans l’espace avec les adverbes de lieu.\nL’utilisation des verbes dans la description des activités quotidiennes.\nLa description d’une journée au lycée / à la maison.",
      "actitudinal": "Valorise le temps libre des camarades en ville.\nParticipe de manière responsable aux activités orales et écrites en utilisant correctement les expressions de l’heure et le vocabulaire scolaire.",
      "indicadores": "Identifie les endroits par écrit (la salle de classe, la cantine...) à l’aide du plan.\nAssocie correctement les prépositions de lieu dans une image ou une phrase simple.\nUtilise correctement les adverbes dans les phrases écrites.",
      "actividades": "Présente les activités qu’il /elle fait au lycée dans un collage.\nConjugue correctement les verbes dans un exercice écrit.\nRépond aux questions sur la localisation des lieux du lycée à partir d’un texte.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 12 : Ma journée au lycée – Socioculturels",
      "conceptual": "Fête nationale française (le 14 juillet).",
      "procedimental": "L’organisation d’une présentation culturelle sur un jour férié français.",
      "actitudinal": "S’organise en petits groupes et s’amuse en préparant une fête.",
      "indicadores": "Présente un projet sur la Fête nationale française.",
      "actividades": "Fait une dramatisation en groupe de la Fête nationale française (le 14 juillet).",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 4. Ma ville en mouvement",
    "objetivos": "L’étudiant (e) décrit des actions simples en utilisant correctement le lexique des sports et loisirs.\nIl / elle identifie les lieux de la ville et leur localisation à l’aide des prépositions.\nIl / elle valorise l’emploi des adjectifs qualificatifs, possessifs, les comparatifs et les superlatifs pour décrire et comparer quelque chose.",
    "temas": [
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Lexicaux",
      "conceptual": "Les sports et les loisirs en groupe et individuel.\nLes nombres cardinaux et ordinaux.\nLes nombres 70 à 1000.\nLa nature et la planète.\nLe recyclage.",
      "procedimental": "L’identification des sports et des loisirs dans le lycée et en ville.\nL’organisation du temps libre et les loisirs ou les activités écologiques.",
      "actitudinal": "Parle de ses sports et ses loisirs préférés et lycée dans la vie.\nS’organise en petits groupes pour participer aux activités de recyclage.",
      "indicadores": "Présente son sport préféré à l’aide d’audiovisuel.\nOrganise et participe aux activités de recyclage à l’école.",
      "actividades": "Écoute un document sonore sur les sports et les loisirs.\nPrésente un document audiovisuel sur les sports / les activités de loisirs préférés de la ville.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Grammaticaux",
      "conceptual": "Les articles contractés.\nLes articles partitifs.\nLes adjectifs qualificatifs (grand, petit, lent, rapide...).\nLa comparaison des adjectifs : plus, moins, aussi.\nLes verbes réguliers et irréguliers (courir, sauter, lire, réduire, aimer…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "La description des activités physiques ou préférences sportives.\nLa conjugaison des verbes réguliers et irréguliers au présent dans les phrases.",
      "actitudinal": "Participe de l’importance d’un monde de vie active et en pleine forme.",
      "indicadores": "Décrit correctement son sport / ses loisirs préférés.\nConjugue les verbes fréquents au présent dans des phrases affirmatives ou négatives.",
      "actividades": "Participe aux ateliers écrits sur le recyclage à l’école.\nLa conjugaison des verbes fréquents au présent.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Thème 13 : Bouger, c’est la vie ! – Socioculturels",
      "conceptual": "Les sports, compétitions et événements dans le monde francophone et au Panama.\nLe tour de France.\nLe mondial de football.",
      "procedimental": "La comparaison des sports français et panaméens dans une vidéo ou une infographie sur le Tour de France et les sports au Panama.",
      "actitudinal": "S’intéresse aux athlètes les plus importants du Panama et au monde francophone.",
      "indicadores": "Compare les sports français et panaméens à l’aide des recherches en ligne.",
      "actividades": "Regarde une courte vidéo ou une infographie sur Le Tour de France.\nPrépare une présentation sur les sports au Panama et en France.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Lexicaux",
      "conceptual": "Les lieux de la ville.\nLes prépositions de lieu.\nLes moyens des transports.\nLes expressions de temps (demain, l’année prochaine…).",
      "procedimental": "La formulation des demandes simples avec le vocabulaire adapté pour parler des lieux publics.\nLa présentation des lieux, les caractéristiques et l’ambiance de la ville.",
      "actitudinal": "Participe aux questions et réponses simples sur la localisation d’un lieu de la ville.\nDéveloppe le sens de l’orientation et l’autonomie.",
      "indicadores": "Pose et répond aux questions concernant la localisation d’un lieu dans la ville.",
      "actividades": "Joue une scène où on cherche un endroit dans la ville.\nCrée un plan de la ville pour présenter et explique où se trouve le lycée.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Grammaticaux",
      "conceptual": "Il y a / il n’y a pas.\nÀ / en + transport.\nLe passé récent : venir de + infinitif.\nLe futur proche : aller + infinitif.\nL’expression « être en train de ».\nLe pronom y / en.",
      "procedimental": "L’emploi des verbes au passé récent et au futur proche.\nL’expression du déplacement et du moyen de transport.",
      "actitudinal": "Utilise des conjugaisons correctes dans les interactions quotidiennes.\nParticipe activement aux échanges oraux simples.",
      "indicadores": "Formule des phrases/questions simples sur les moyens de transports dans la ville à l’aide des verbes au passé récent et au futur proche.",
      "actividades": "Conjugue correctement les verbes dans un exercice écrit.\nPrésente un court texte décrivant un lieu, une action récente et un projet proche en utilisant les structures étudiées.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 14 : À la découverte de la ville – Phonétiques",
      "conceptual": "Les voyelles [y] [u].\nPoint phonétique :\nDifférence et discrimination [y] [u].\nRépétition en transport.\nEnchaînement : en train de.\nRythme de la phrase longue.",
      "procedimental": "L’identification du son correct en fonction de la combinaison [y] [u] dans des textes.\nLa discrimination de sons dans les textes proposés.\nL’emploi des pronoms y et en à l’oral.",
      "actitudinal": "Montre son intérêt pour la distinction des sons dans un atelier oral.\nÉcoute attentivement en classe.\nFait preuve de motivation et de persévérance.",
      "indicadores": "Emploie la bonne prononciation de [y] [u] dans un exercice oral de répétition.\nParle de ses projets professionnels en employant le futur proche.\nRemplace et complète avec en et y.",
      "actividades": "Lit des phrases en utilisant [y] [u] pour vérifier l’application correcte de sa prononciation.\nParticipe aux jeux de rôle en classe.\nRépète en corrigeant ses erreurs à l’aide de ses notes.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Lexicaux",
      "conceptual": "Les achats.\nLes magasins et les commerces.\nLes couleurs, la taille, etc.\nLe prix et les chiffres.",
      "procedimental": "L’identification des différents endroits de la ville où l’on achète des produits.\nLa comparaison des produits et des prix.",
      "actitudinal": "Exprime clairement ses besoins et ses préférences concernant un produit.\nDemande le prix ou les promotions d’un article.",
      "indicadores": "Demande de l’information d’un produit dans un magasin.\nComprend une étiquette de prix ou une affiche de promotion.",
      "actividades": "Pratique un dialogue simulé d’achat dans un commerce.\nCrée en groupe une vitrine d’un magasin avec des prix et noms de produits.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Grammaticaux",
      "conceptual": "Les adjectifs (révision).\nLes adjectifs possessifs (un seul/plusieurs possesseurs).\nRévision des comparatifs.\nLes superlatifs (le meilleur, le mieux, le pire...).\nLes verbes réguliers et irréguliers (acheter, payer, choisir, prendre, porter…) au présent de l’Indicatif : affirmative, négative et interrogative.",
      "procedimental": "L’interaction avec un vendeur et l’expression de sa préférence pour un produit en utilisant les verbes liés aux achats.\nL’interprétation d’une courte annonce en utilisant des verbes au présent de l’Indicatif.",
      "actitudinal": "Écoute les recommandations du vendeur avant l’achat.\nParticipe activement aux jeux de rôles en faisant les achats dans les commerces de la ville et ses besoins.",
      "indicadores": "Compare les prix et les articles selon les commerces et ses goûts.\nUtilise les verbes correctement pour faire des annonces des achats.",
      "actividades": "Identifie et compare deux magasins avec ses produits et ses prix à l’aide d’un texte.\nRegarde des images en comparant la mode panaméenne et française en utilisant des phrases simples.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Thème 15 : Prêts à acheter – Socioculturels",
      "conceptual": "La mode au Panama et en France.\nTendance et nouveautés chez les jeunes au Panama (couleurs, tons, couple, styles).",
      "procedimental": "La comparaison entre la mode panaméenne et française (vêtements, styles, etc...).\nL’intérêt pour la mode, couleur et styles chez les Panaméens.",
      "actitudinal": "Respecte la diversité culturelle dans les styles vestimentaires.\nCompare ses intérêts en tendance de mode et ceux de ses camarades.",
      "indicadores": "Compare deux modes en utilisant plus / moins / aussi…que.\nExprime ses tendances de mode préférées à l’aide d’un exposé.",
      "actividades": "Crée un mini-marché en classe avec les étiquettes de prix et une tenue populaire en France et au Panama (chic, classique, urbaine).",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Scénario 5. Vive les fêtes et la gastronomie",
    "objetivos": "L’étudiant (e) identifie et utilise le vocabulaire lié aux repas, aux aliments, aux objets de la cuisine et aux produits régionaux de la France et du Panama.\nIl / elle décrit les fêtes traditionnelles, les jours fériés, les festivals et les célébrations culturelles en France et au Panama.\nIl / elle organise une fête (anniversaire, Noël…) en utilisant le vocabulaire des achats, des invités et des activités festives.",
    "temas": [
     {
      "tema": "Thème 16 : Cuisine et culture – Lexicaux",
      "conceptual": "Les repas, la nourriture et le menu.\nLes objets de la table et de la cuisine.\nLes recettes de cuisine.\nLes produits régionaux.",
      "procedimental": "L’identification des objets de la table et de la cuisine.\nLa préparation d’une recette française / panaméenne.",
      "actitudinal": "Respecte les règles de politesse à table.\nS’amuse en préparant la recette française.\nParticipe à la dégustation du plat.",
      "indicadores": "Traduit les mots concernant le repas et la table en français.\nDécrit oralement / par écrit et en petit groupe la préparation de la recette.",
      "actividades": "Fait une dictée sur le vocabulaire.\nPrésente oralement / par écrit et en petit groupe la préparation de la recette à l’aide des images.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Thème 16 : Cuisine et culture – Grammaticaux",
      "conceptual": "Les adverbes de quantité.\nLes articles partitifs.\nLes adverbes d’intensité (un peu, assez, très, trop, pas du tout).\nL’impératif : affirmatif et négatif.\nLe pronom « en ».",
      "procedimental": "L’emploi des verbes à l’impératif dans une recette française.\nLa reconnaissance des articles partitifs dans un document court.",
      "actitudinal": "S’intéresse à l’utilisation correcte de la grammaire dans les exposés / le dossier écrit sur les recettes de cuisine.",
      "indicadores": "Utilise correctement les adverbes de quantité, les partitifs et l’impératif dans la présentation d’une recette.",
      "actividades": "Fait un exercice écrit sur les adverbes de quantité, les partitifs et l’impératif.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 16 : Cuisine et culture – Socioculturels",
      "conceptual": "Gastronomie de la France et du Panama.\nIntroduction à une fable ou un roman français connus.",
      "procedimental": "La présentation des produits régionaux sur une carte de la France / du Panama.\nLa reconnaissance des fables ou romans populaires.",
      "actitudinal": "Démontre son intérêt par la gastronomie française / panaméenne.\nS’intéresse à la lecture brève en classe.",
      "indicadores": "Présente en petit groupe un exposé / panneau d’affichage sur un menu français et panaméen.\nLit un mini-roman populaire.",
      "actividades": "Crée une recette et l’explique à l’oral / par écrit.\nLit une fable.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Lexicaux",
      "conceptual": "Le calendrier et les jours fériés.\nLes fêtes traditionnelles, les foires, les festivals et les manifestations culturelles.\nLa fête : organisation, achats, invités...pour fêter l’anniversaire de qqn, un mariage…\nNoël : chansons, plats, cartes de vœux...",
      "procedimental": "La présentation des fêtes traditionnelles (carnaval, décoration, repas, etc.) et les traditions des deux pays.\nLa compréhension et interprétation d’une chanson de Noël simple.",
      "actitudinal": "S’intéresse aux manifestations culturelles du Panama et de la France.\nAdopte une attitude de respect vers les traditions de Noël francophones et panaméennes, en valorisant la diversité culturelle.",
      "indicadores": "Présente la dramatisation d’une fête d’anniversaire / un mariage.\nIdentifie correctement le vocabulaire, une chanson.\nFormule un souhait de Noël et crée une carte de vœux en français.",
      "actividades": "Présente oralement une fête dans un sketch.\nRédige en français l’organisation d’une fête.\nÉcoute et complète et chante la chanson « Vive le vent ».\nÉcrit une carte de vœux.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Grammaticaux",
      "conceptual": "Les verbes réguliers et irréguliers (aller, vouloir, mettre, prendre, acheter, venir…) au présent de l’Indicatif : affirmative, négative et interrogative.\nLe futur proche : aller au présent + infinitif.\nLe futur simple.\nLe passé récent.",
      "procedimental": "L’utilisation des verbes au présent de l’Indicatif.\nLa distinction entre présent et futur proche.",
      "actitudinal": "S’intéresse à l’utilisation correcte de la grammaire dans un sketch concernant l’organisation d’une fête.",
      "indicadores": "Distingue un verbe régulier d’un verbe irrégulier dans une activité.\nFormule correctement une question simple au présent.",
      "actividades": "Conjugue correctement les verbes dans un exercice écrit.\nTransforme des phrases / textes selon les formules grammaticales correctes.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Thème 17 : Fêtes et traditions – Socioculturels",
      "conceptual": "Ma fête idéale à la française / panaméenne.",
      "procedimental": "La recherche en ligne sur les jours fériés, les fêtes, les foires, les festivals et les manifestations culturelles du Panama et de la France.",
      "actitudinal": "Respecte la diversité culturelle dans les fêtes.",
      "indicadores": "Démontre son intérêt par la prononciation française dans l’exposé concernant les jours fériés / les foires / les festivals / les fêtes traditionnelles.\nFait un projet écrit sur les étapes dans l’organisation d’une fête.",
      "actividades": "Fait une dramatisation en groupe d’une fête d’anniversaire / un mariage, etc.",
      "obj": [
       1
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Educación Física",
  "grado": "7°",
  "horas": "2",
  "bachiller": "",
  "programa": "Educación Física 7° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Aprender a aprender",
   "Autonomía e iniciativa personal"
  ],
  "areas": [
   {
    "area": "Área 1. Recreación y vida al aire libre",
    "objetivos": "Ejecuta, de forma organizada y segura, una variedad de actividades físicas recreativas y de ocio activo en ambientes naturales y comunitarios, que requieran habilidades de liderazgo y trabajo en equipo para lograr metas grupales y fomentar la participación equitativa.\nDesarrolla actitudes de cuidado, respeto y responsabilidad hacia el entorno natural y las áreas comunitarias utilizadas, mediante la participación en actividades de ocio activo y convivencia, con el propósito de fortalecer la salud física y emocional propia y colectiva.\nDiseña proyectos de práctica recreativa orientados a la promoción de la cultura del ocio activo en la comunidad, a partir del reconocimiento y la aplicación de normas de seguridad, manejo ambiental y principios de salud propios de las actividades al aire libre, con el propósito de fomentar prácticas recreativas responsables y sostenibles.",
    "temas": [
     {
      "tema": "Concepto y Tipos de Recreación",
      "conceptual": "Los juegos recreativos (Definición).\nDiferentes Juegos.\nDe agilidad.\nCon cuerdas.\nDe relevos.\nDe habilidad.\nDe velocidad.\nDe reacción.\nDe coordinación.\nImplementos deportivos y no deportivos.",
      "procedimental": "Realización de actividades recreativas en espacios abiertos y cerrados.\nInteracción con otros compañeros a través de juegos recreativos y predeportes.",
      "actitudinal": "Valoración de la recreación como medio para mejorar la calidad de vida en la escuela y su vida cotidiana.\nColaboración con sus compañeros para completar las estaciones del circuito de manera segura y eficiente.",
      "indicadores": "Reconoce los diferentes tipos de recreación y su impacto en el bienestar físico y emocional.\nDemuestra un progreso en la coordinación, equilibrio y la agilidad a lo largo del circuito.\nRelaciona correctamente cada estación con un evento histórico de Panamá.",
      "actividades": "Elaboración de una cartelera sobre los tipos de recreación y sus beneficios.\nCreación de un proyecto basado en circuitos que involucren actividades con los diferentes juegos recreativos.\nEl docente evalúa el conocimiento histórico y las habilidades motrices, mientras los estudiantes completan el circuito.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Las Rondas (definición)",
      "conceptual": "Lúdicos.\nCognitivos.",
      "procedimental": "Utilización de estrategias para la relajación y el manejo del estrés a través de la meditación y lectura.\nAplicación de estrategias y reglas en el juego para alcanzar objetivos propuestos.\nAnálisis de las características de las rondas como manifestaciones lúdicas y cognitivas, a partir de ejemplos practicados en el aula y en contextos comunitarios.\nComparación de las distintas rondas infantiles para identificar su aporte al desarrollo del pensamiento, la memoria, la coordinación y la interacción social.",
      "actitudinal": "Muestra interés y curiosidad durante el juego enfocándose en la resolución de problemas.\nMuestra respeto por los compañeros y su expresión emocional es positiva durante la práctica de rondas como forma de convivencia y bienestar socioemocional.",
      "indicadores": "Resuelve los desafíos del juego cuando aplica las reglas y estrategias de manera eficiente, y muestra creatividad en la búsqueda de soluciones.\nAnaliza las rondas infantiles al reconocer sus elementos lúdicos y cognitivos, y su contribución al desarrollo socioemocional y al aprendizaje colectivo.\nExamina el impacto de las rondas en la convivencia grupal al relacionar normas de participación, comunicación afectiva y cooperación.",
      "actividades": "Observa de forma estructurada, a partir de una lista de cotejo para registrar si el participante sigue las reglas y cómo resuelve los problemas.\nAnaliza, mediante una matriz comparativa, los elementos lúdicos y cognitivos presentes, así como las emociones que se generan en el grupo y su efecto en la convivencia.\nExamina una situación de aula relacionada con la práctica de rondas y analiza cómo estas favorecen la inclusión, la regulación emocional y el trabajo colaborativo, con base en preguntas orientadoras y discusión grupal.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Desarrollo de Pensamiento Crítico y Creativo",
      "conceptual": "Memoria y atención.\nResolución de problemas.\nDidácticos.\nJuego de mesa.\nDe construcción.\nDe Motricidad.",
      "procedimental": "Ejecución de diferentes ejercicios físicos que simulen etapas históricas, como son saltos de obstáculos, carrera de relevos y lanzamientos.\nAplica procesos de reflexión crítica para seleccionar y justificar decisiones durante el desarrollo de actividades lúdicas, a partir de normas establecidas y del trabajo cooperativo.\nAnaliza situaciones problemáticas presentes en juegos didácticos, de mesa, de construcción y de motricidad, mediante la identificación de estrategias cognitivas relacionadas con la memoria, la atención y la resolución de problemas.",
      "actitudinal": "Participación con entusiasmo, imaginación y creatividad, aportando ideas novedosas al juego.\nValoración del trabajo colaborativo, la perseverancia y el respeto por las ideas de los demás como elementos fundamentales para el desarrollo del pensamiento crítico, creativo y del bienestar socioemocional.",
      "indicadores": "Muestra mayor creatividad al proponer soluciones a un problema.\nAnaliza el impacto de los juegos didácticos, de mesa, de construcción y de motricidad en el desarrollo de la memoria, la atención y la resolución de problemas, al explicar las estrategias cognitivas y socioemocionales utilizadas durante la actividad.\nExplica cómo una actividad específica mejora su salud física.",
      "actividades": "Participa en estaciones de aprendizaje con distintos tipos de juegos (mesa, construcción y motricidad).\nAnaliza las demandas cognitivas del juego, identifican los procesos de memoria, atención y resolución de problemas que intervienen, y dialogan en equipo sobre las emociones experimentadas, los acuerdos logrados y las dificultades superadas.\nExpone sus conclusiones y reflexiona sobre la importancia del autocontrol emocional, la cooperación y la toma de decisiones responsables en contextos lúdicos.",
      "obj": [
       1
      ]
     },
     {
      "tema": "De roles y dramatizaciones",
      "conceptual": "De teatro.\nSociales.\nCreación de historias.",
      "procedimental": "Improvisación para adaptarse a los roles que le son asignados en los juegos de dramatización.\nAnálisis de roles, situaciones sociales y acciones dramáticas presentes en obras teatrales y dramatizaciones, a partir de contextos sociales y narrativos diversos.\nSíntesis de los elementos estructurales de las obras teatrales (personajes, conflicto, actos, escenas, diálogos y acotaciones), integrados en la creación de dramatizaciones e historias propias.",
      "actitudinal": "Respeto por las normas y por los demás durante actividades grupales.\nValoración de la empatía, el respeto y la escucha activa en el trabajo teatral y en la representación de situaciones sociales, reconociendo emociones propias y ajenas.",
      "indicadores": "Adapta su actuación a los roles asignados en juegos de dramatización, mediante respuestas espontáneas y coherentes, con manifestaciones de autocontrol emocional, respeto y colaboración con sus pares.\nAnaliza roles, situaciones sociales y acciones dramáticas en obras teatrales y dramatizaciones, mediante la identificación de conflictos, relaciones entre personajes y valores sociales presentes en distintos contextos.\nSintetiza los elementos estructurales de las obras teatrales en la elaboración de dramatizaciones e historias propias, con coherencia narrativa, trabajo colaborativo y respeto por las ideas del grupo.",
      "actividades": "Representa la escena a través de la improvisación, ajusta su expresión corporal y verbal al rol asignado y respeta los turnos de participación. Al finalizar, se realiza una reflexión grupal sobre las emociones experimentadas.\nObserva o lee una escena teatral y responden una guía de análisis que orienta la identificación de personajes, conflictos, acciones dramáticas y situaciones sociales representadas.\nElabora un organizador gráfico donde presente la síntesis de los elementos estructurales de una obra de teatro.\nPosteriormente, comparten sus conclusiones en plenaria.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Beneficios de la Recreación",
      "conceptual": "Físicos.\nFisiológicos.\nCardiovasculares.\nFortalecimiento muscular.\nMentales.\nReducción del estrés.\nMejora del estado de ánimo.\nAumento de la creatividad.\nSociales.\nTrabajo en equipo.\nRespeto.\nTolerancia.",
      "procedimental": "Ejecución de diferentes actividades recreativas dirigidas al beneficio de la forma física como juegos, deportes y caminatas.\nParticipación en diversas actividades recreativas que involucran juegos mentales y sociales dentro y fuera del aula.",
      "actitudinal": "Valoración del cuidado del cuerpo y su salud a través de actividades recreativas.\nColaboración hacia todos los compañeros durante el desarrollo de las diversas actividades. Se incluye a diversas personas.",
      "indicadores": "Ejecuta actividades recreativas físicas como juegos, deportes y caminatas, con dominio básico de normas, control corporal y actitudes de autocuidado y cooperación.\nParticipa con respeto en juegos mentales y sociales dentro y fuera del aula.",
      "actividades": "Participa en una caminata o circuito ecológico, con reflexión final.\nElabora un organizador gráfico donde clasifica los beneficios físicos, mentales y sociales de la recreación.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 2. Fisiología e higiene para la salud y la actividad física",
    "objetivos": "Comprende la relación causal entre la actividad física regular y los cambios fisiológicos en los sistemas cardiovascular, respiratorio y muscular, a partir de los principales factores de riesgo de lesiones y enfermedades prevenibles para fomentar una práctica segura.\nValora la importancia de incorporar hábitos de higiene y nutrición adecuados, tales como la hidratación, el sueño y la alimentación equilibrada, como medios esenciales para potenciar el rendimiento físico, facilitar la recuperación y mantener la salud integral a largo plazo, a partir del análisis de situaciones cotidianas, experiencias personales y orientaciones básicas sobre el cuidado del cuerpo.\nAplica conocimientos fisiológicos y de prevención para diseñar, ejecutar y evaluar rutinas completas de ejercicio, ajustadas a las características y necesidades individuales en distintos contextos, con la finalidad de promover una práctica física segura y orientada al bienestar integral.",
    "temas": [
     {
      "tema": "Cambios fisiológicos durante la actividad física",
      "conceptual": "Funcionamiento básico del sistema locomotor y su relación con el movimiento.\nAumento de la frecuencia cardiaca.\nAumento de la frecuencia respiratoria.\nSudoración.",
      "procedimental": "Identificación de huesos y músculos involucrados en la actividad física.\nObservación de su frecuencia cardiaca y respiratoria antes, durante y después de la actividad física.\nAnálisis de los cambios fisiológicos que se producen en el sistema locomotor, la frecuencia cardiaca, la frecuencia respiratoria y la sudoración durante la actividad física, a partir de situaciones prácticas y experiencias corporales controladas.",
      "actitudinal": "Disposición por conocer el cuerpo humano y su funcionamiento.\nInterés por prestar atención a las señales de su cuerpo antes, durante y después de la actividad física.",
      "indicadores": "Identifica los principales componentes del sistema locomotor y su función.\nExplica los cambios fisiológicos que experimenta su cuerpo antes, durante y después de la actividad física.",
      "actividades": "Elabora un esquema del cuerpo humano para señalar huesos y músculos principales.\nPresenta una exposición sobre los cambios fisiológicos que se dan, antes, durante y después de actividades físicas.\nExplica los cambios fisiológicos asociados a la actividad física y su relación con el movimiento y la salud, a partir de la participación en actividades recreativas guiadas.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Importancia del calentamiento y el enfriamiento",
      "conceptual": "Ejercicios de calentamiento.\nMovilidad articular.\nEstiramientos dinámicos.\nTrotes suaves.\nEjercicios de enfriamiento.\nEstiramientos estáticos.\nRelajación.",
      "procedimental": "Ejecución de rutinas de calentamiento y estiramiento antes y después del ejercicio.\nAplicación de ejercicios de calentamiento que incluyan movilidad articular, estiramientos dinámicos y trotes suaves, de acuerdo con el tipo de actividad física a desarrollar.\nComprensión de la importancia del calentamiento y el enfriamiento para la prevención de lesiones, la mejora del rendimiento físico y el cuidado de la salud corporal.",
      "actitudinal": "Hábito de mantener la constancia en la práctica del calentamiento, actividad física y enfriamiento.\nDisposición positiva hacia la práctica sistemática del calentamiento y el enfriamiento como parte esencial de toda actividad física.",
      "indicadores": "Aplica correctamente ejercicios de calentamiento y estiramiento en las clases.\nRealiza correctamente una rutina de calentamiento que integre movilidad articular, estiramientos dinámicos y trotes suaves, adecuada al tipo de actividad física propuesta y conforme a normas básicas de seguridad.\nExplica la importancia del calentamiento y el enfriamiento en la prevención de lesiones, el rendimiento físico y el cuidado de la salud corporal, mediante ejemplos vinculados a la práctica física.",
      "actividades": "Diseña una rutina de calentamiento previa a una actividad física específica.\nEjecuta una rutina de calentamiento previa a una actividad física específica, con explicación oral de la función de cada ejercicio seleccionado.\nAnálisis guiado de situaciones prácticas en las que se identifiquen consecuencias positivas y negativas del uso o ausencia del calentamiento y el enfriamiento, con puesta en común de conclusiones.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Beneficio de la actividad física para la salud",
      "conceptual": "Cardiovascular.\nControl de peso.\nFortalecimiento óseo y muscular.",
      "procedimental": "Reconocimiento de los beneficios de la práctica de actividad física regular para la salud y el fortalecimiento de su cuerpo.\nIntegración de los beneficios de la actividad física en la salud cardiovascular, el control del peso y el fortalecimiento óseo y muscular para la elaboración de conclusiones sobre su impacto en el bienestar integral.\nEvaluación de la relación entre la práctica regular de actividad física y la mejora de la salud cardiovascular, el control del peso corporal y el fortalecimiento del sistema óseo y muscular a partir del estudio de casos y experiencias comunitarias.",
      "actitudinal": "Preocupación por la salud propia al comprometerse con el ejercicio físico, al hacerlo encuentra disfrute en el movimiento y persevera para mejorar el autoconocimiento y la autoestima.\nValoración de la actividad física como práctica necesaria para el cuidado de la salud integral y la adopción de estilos de vida activos y responsables.",
      "indicadores": "Reflexiona sobre su salud, en todo momento para cuidar su bienestar físico y mental.\nIntegra de manera coherente los beneficios de la actividad física en la salud cardiovascular, el control del peso y el fortalecimiento óseo y muscular al formular conclusiones claras sobre su aporte al bienestar integral.\nEvalúa la relación entre la práctica regular de actividad física y la mejora de la salud cardiovascular, el control del peso corporal y el fortalecimiento óseo y muscular mediante el análisis de casos y experiencias del entorno comunitario.",
      "actividades": "Ejecuta un plan de actividad física que integre sus preferencias y el compromiso personal.\nElabora un organizador gráfico comparativo que relacione los beneficios de la actividad física con cada sistema corporal, seguido de la redacción de conclusiones fundamentadas en los contenidos abordados.\nRedacta un informe no formal sobre estudios de caso comunitarios relacionados con la práctica de actividad física.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Hábitos de higiene personal antes, durante y después de la actividad física",
      "conceptual": "Ducha.\nRopa adecuada.\nImplementos de aseo personal.",
      "procedimental": "Reconocimiento de los hábitos de higiene personal antes, durante y después de la actividad física, relacionados con el uso de duchas, la selección de ropa adecuada y el empleo de implementos de aseo personal.\nAplicación de normas de seguridad y uso adecuado del vestuario y materiales.\nAnálisis de la importancia de los hábitos de higiene personal antes, durante y después de la actividad física para la prevención de enfermedades y el cuidado de la salud, a partir de situaciones prácticas y ejemplos del entorno escolar y comunitario.",
      "actitudinal": "Responsabilidad en el autocuidado e higiene personal.\nRespeto por las normas de seguridad propias y de sus compañeros.",
      "indicadores": "Identifica correctamente los hábitos de higiene personal que se deben aplicar antes, durante y después de la actividad física, y los relaciona con el uso adecuado de duchas, ropa apropiada e implementos de aseo personal.\nDemuestra prácticas adecuadas de higiene relacionadas con la actividad física.\nAnaliza la importancia de los hábitos de higiene personal en la actividad física y establece relaciones entre su aplicación, la prevención de enfermedades y el cuidado de la salud.",
      "actividades": "Clasifica imágenes, situaciones o tarjetas descriptivas sobre prácticas de higiene personal según el momento de la actividad física, con explicación oral de cada elección.\nConfecciona un folleto digital o cartel que explique, con creatividad, los pasos de higiene para prevenir enfermedades.\nAnaliza casos del entorno escolar y comunitario relacionados con las prácticas de higiene personal en la actividad física, y elabora conclusiones escritas sobre sus efectos en la salud.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Hidratación y nutrición",
      "conceptual": "Antes, durante y después de la actividad física.\nRelación entre alimentación y rendimiento físico.",
      "procedimental": "Identificación de las pautas adecuadas de hidratación y nutrición antes, durante y después de la actividad física, así como de los alimentos y líquidos que favorecen el rendimiento físico.\nAplicación de la ingesta de líquidos para la hidratación personal con estrategias durante la actividad física basado en la duración e intensidad del ejercicio.\nSelección y preparación de una merienda adecuada.\nAnálisis de la relación entre la alimentación, la hidratación y el rendimiento físico a partir de situaciones prácticas y ejemplos vinculados a la actividad física y deportiva.",
      "actitudinal": "Conciencia sobre la gestión activa de la hidratación (no esperar a tener sed).\nCompromiso con la nutrición como herramienta de rendimiento físico y salud.",
      "indicadores": "Identifica correctamente las pautas de hidratación y nutrición antes, durante y después de la actividad física, así como los alimentos y líquidos que favorecen el rendimiento físico.\nCrea un ejemplo de comida o snack de recuperación que cumpla con la proporción adecuada de nutrientes al realizar actividad física.\nExplica la función principal de la hidratación, los carbohidratos y las proteínas en el contexto deportivo.\nAnaliza la relación entre la alimentación, la hidratación y el rendimiento físico a partir de situaciones prácticas relacionadas con la actividad física y deportiva.",
      "actividades": "Clasifica alimentos y bebidas según su aporte nutricional y su momento adecuado de consumo en relación con la actividad física, mediante fichas de trabajo y discusión orientada.\nRegistra la ingesta de líquidos y sensaciones antes, durante y después de una semana de actividad física.\nPresenta cartel o video corto para explicar y justificar nutricionalmente una comida saludable.\nAnaliza situaciones prácticas presentadas mediante afiches informativos, en los que se describen distintos hábitos de alimentación e hidratación relacionados con la actividad física.\nElabora conclusiones escritas sobre la influencia de los distintos hábitos de alimentación e hidratación en el rendimiento físico, apoyándose en una guía de análisis.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Primeros auxilios y seguridad",
      "conceptual": "Prevención de lesiones y torceduras leves.\nImportancia de la seguridad para evitar accidentes.",
      "procedimental": "Ejecución de protocolos identificando las zonas corporales más propensas a torceduras (tobillos, rodillas, muñecas) aplicando ejercicios de fortalecimiento.\nSimulación de la aplicación del protocolo RICE (Reposo, Hielo, Compresión, Elevación) ante una torcedura o contusión leve.\nAnálisis de situaciones de riesgo relacionadas con la actividad física para la prevención de lesiones y torceduras leves, así como de la importancia de las normas de seguridad para evitar accidentes.",
      "actitudinal": "Adopción de una actitud responsable al detener la actividad o solicitar ayuda al sentir dolor, y al no presionar a los compañeros.\nDesarrollo de la capacidad para evaluar y criticar los factores de riesgo en el entorno de práctica (suelo irregular, calzado inadecuado).",
      "indicadores": "Realiza ejercicios de fortalecimiento propioceptivo de forma autónoma para estabilizar las articulaciones de riesgo.\nDemuestra conocimiento en la aplicación correcta de los primeros pasos del protocolo RICE.\nAnaliza situaciones de riesgo asociadas a la práctica de actividad física y reconoce acciones preventivas para evitar lesiones y torceduras leves.\nSintetiza la importancia de la aplicación de normas de seguridad para la prevención de accidentes en contextos recreativos y deportivos.",
      "actividades": "Elabora una guía preventiva de lesiones en actividades físicas escolares.\nElabora un cuadro de prevención de riesgos que identifique posibles lesiones o torceduras leves y las medidas de seguridad correspondientes, a partir de situaciones presentadas por el docente.\nExpone de forma oral, con apoyo de un afiche o presentación visual, las medidas de primeros auxilios básicos y normas de seguridad necesarias para evitar accidentes durante la actividad física.",
      "obj": [
       0,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Educación corporal y del movimiento",
    "objetivos": "Demuestra dominio técnico en la ejecución de habilidades motrices específicas y combinadas de locomoción, manipulación y estabilidad, mediante su aplicación fluida en los fundamentos de juegos, deportes y secuencias de expresión corporal, con la finalidad de mejorar el desempeño motriz integral.\nAplica la ejecución motriz de forma eficaz y coordinada en la resolución de problemas motrices complejos, en situaciones dinámicas de juego o deportivas, con la finalidad de priorizar la precisión y la oportunidad de la acción.\nValora la conciencia de la postura y el control corporal, relacionados con el esquema corporal y el equilibrio, durante la ejecución de movimientos que exigen precisión y coordinación, con la finalidad de mejorar la estabilidad, prevenir riesgos y optimizar la calidad del movimiento.",
    "temas": [
     {
      "tema": "Clasificación y aplicación de las habilidades motrices específicas",
      "conceptual": "Locomoción (carreras, saltos, giros).\nManipulación (lanzar, recibir, golpear).\nEstabilidad (equilibrio dinámico y estático, posturas).",
      "procedimental": "Ejecución y combinación eficaz de 2 o 3 habilidades motrices en una secuencia fluida (correr, saltar y lanzar).\nClasificación de las habilidades motrices específicas de locomoción, manipulación y estabilidad según sus características y formas de ejecución en actividades físicas y recreativas.\nAplicación de habilidades motrices de locomoción, manipulación y estabilidad en situaciones prácticas de juegos, deportes y secuencias motrices estructuradas.",
      "actitudinal": "Disposición para enfrentar nuevos desafíos mostrando confianza en las capacidades motrices propias y actitud positiva de superación al intentar y perfeccionar movimientos complejos.\nValoración del esfuerzo personal, la disciplina y el respeto por las normas durante la ejecución de habilidades motrices específicas en actividades individuales y grupales.",
      "indicadores": "Ejecuta secuencias de movimiento que combinan al menos dos habilidades motrices (locomoción, manipulación, estabilidad) de forma fluida y coordinada.\nRealiza actividades que requieren equilibrio estático y dinámico con eficacia.\nClasifica correctamente las habilidades motrices de locomoción, manipulación y estabilidad según sus características y funciones en la actividad física.\nAplica de manera coordinada habilidades motrices de locomoción, manipulación y estabilidad en actividades físicas estructuradas.",
      "actividades": "Completa un circuito cronometrado que requiere: Carrera con obstáculos, Equilibrio sobre una línea curva, Lanzamiento a un blanco móvil.\nClasifica las habilidades motrices observadas en una serie de imágenes o demostraciones prácticas, mediante el uso de cuadros comparativos elaborados en clase.\nEjecuta un circuito motriz que integra carreras, saltos, lanzamientos, recepciones y ejercicios de equilibrio, siguiendo consignas establecidas por el docente.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Concepto de Control y Conciencia Corporal",
      "conceptual": "Esquema Corporal.\nLateralidad.\nPostura.",
      "procedimental": "Reconocimiento de las partes del cuerpo, la lateralidad y las posturas correctas en diferentes situaciones de movimiento y reposo.\nAplicación intencionada de la conciencia corporal (control postural) para mejorar la estabilidad y el equilibrio en movimientos que impliquen desafíos.\nAplicación del control corporal, la lateralidad y la postura adecuada en la ejecución de actividades motrices básicas y secuencias de movimiento.",
      "actitudinal": "Valoración de la conciencia corporal como herramienta para prevenir lesiones y mejorar el rendimiento.\nRespeto por el ritmo de aprendizaje propio y de los compañeros, fomentando un ambiente de apoyo.",
      "indicadores": "Reconoce correctamente su esquema corporal, la lateralidad y las posturas adecuadas en actividades motrices y situaciones cotidianas.\nIdentifica su lateralidad y se ubica en el espacio frente a diversos estímulos.\nAplica el control corporal, la lateralidad y la postura adecuada en la ejecución de actividades motrices y secuencias de movimiento.\nAplica diferentes tipos de coordinación motora en juegos y actividades.",
      "actividades": "Identifica partes del cuerpo y lateralidad mediante juegos dirigidos y fichas ilustradas, con verificación guiada del docente.\nEjecuta un circuito de equilibrio que incluye objetos, cuerdas y superficies irregulares, demuestra control de la direccionalidad corporal y realiza coreografías simples con desplazamientos laterales y diagonales, bajo la orientación del docente.\nEjecuta circuitos motrices y secuencias de expresión corporal con énfasis en la postura y el control del cuerpo, con retroalimentación del docente.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Principios básicos de Ajuste y Adaptación Motriz",
      "conceptual": "Ajuste Motriz:\nAcomodación Fina y gruesa.\nAdaptación Motriz:\nAjuste global.\nMovimientos controlados.\nPrincipio de retroalimentación.\nPrincipio de Variabilidad.",
      "procedimental": "Utilización de la retroalimentación y la variabilidad motriz para la adaptación eficaz del movimiento en situaciones cambiantes de juego y práctica motriz.\nAnálisis de los principios de ajuste motriz fino y grueso en la ejecución de movimientos controlados y ajustes globales durante actividades motrices estructuradas.\nCreación de secuencias de movimiento expresivo que utilizan el espacio y el tiempo de manera coordinada.",
      "actitudinal": "Esfuerzo por mejorar el control corporal en situaciones de equilibrio.\nValoración de la adaptación motriz, la retroalimentación y la variabilidad como elementos esenciales para el perfeccionamiento del movimiento, la seguridad corporal y la mejora del desempeño motor.",
      "indicadores": "Utiliza la retroalimentación y la variabilidad motriz para adaptar su respuesta motriz ante cambios en el entorno o en las consignas de la actividad.\nAplica principios de ajuste y adaptación motriz al ejecutar movimientos finos, gruesos y globales con control y precisión en actividades motrices dirigidas.\nMantiene el equilibrio estático complejo en condiciones difíciles y sin caer durante el tiempo requerido.",
      "actividades": "Participa en circuitos motrices con variación de consignas, espacio y ritmo, y explica de forma oral o escrita cómo la retroalimentación recibida permitió ajustar y adaptar la ejecución del movimiento.\nEjecuta una secuencia de ejercicios motrices que requieren ajustes finos, gruesos y globales, a partir de consignas específicas, y registra los cambios realizados para mejorar el control del movimiento.\nRealiza un circuito de destrezas que combina la coordinación óculo-manual y óculo-pédica, el equilibrio dinámico y el ajuste lateral, e integra desplazamientos y cambios.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Esquema Corporal",
      "conceptual": "Esquema Corporal.",
      "procedimental": "Ejecución de posturas y desplazamientos que requieren control corporal.\nReconocimiento de las partes del cuerpo y de sus posibilidades de movimiento en actividades motrices que favorecen la conciencia corporal.\nAplicación del esquema corporal en la ejecución de movimientos coordinados que requieren control postural, equilibrio y orientación espacial.",
      "actitudinal": "Disposición para participar en actividades expresivas con el grupo.\nValoración del propio cuerpo como medio de expresión, movimiento y cuidado de la salud, con respeto hacia las capacidades corporales propias y de los demás.",
      "indicadores": "Mantiene una postura adecuada y un control corporal visible al realizar movimientos de estabilidad, demostrando conciencia postural.\nReconoce las partes del cuerpo y sus funciones al ejecutar actividades motrices que evidencian conciencia corporal.\nAplica el esquema corporal de forma adecuada en movimientos que requieren control postural, equilibrio y coordinación.",
      "actividades": "Crea una coreografía expresiva en grupos pequeños, en la que integra movimientos corporales de forma coordinada y creativa.\nNombra las partes del cuerpo durante actividades guiadas de exploración corporal, con apoyo de láminas ilustradas y consignas verbales del docente.\nEjecuta secuencias de movimientos coordinados que integran equilibrio y orientación espacial, con apoyo de circuitos motrices y demostraciones del docente.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Principios de Motricidad",
      "conceptual": "Equilibrio estático y dinámico.\nCoordinación motriz General.\nÓculo-manual.\nÓculo-pédica.\nSegmentaria.\nLateralidad y orientación espacial.\nRitmo y expresión corporal.",
      "procedimental": "Realización de ejercicios para mejorar el equilibrio en diversas bases de sustentación con uno o dos pies o con objetos.\nEjecución de movimientos corporales al compás de música o estímulos sonoros.\nAnálisis del control corporal y la coordinación motriz durante la ejecución de secuencias de movimiento que integran equilibrio, lateralidad, orientación espacial y expresión corporal.",
      "actitudinal": "Manifiesta conciencia corporal para identificar desequilibrios, aplica medidas preventivas para su mejora, mantiene concentración y esfuerzo sostenido en tareas complejas de lateralidad, ritmo y expresión corporal, y acepta el error como parte esencial del proceso de aprendizaje.\nValoración del control corporal, la coordinación y el equilibrio como elementos esenciales para la seguridad, la expresión y el desarrollo de habilidades motrices.",
      "indicadores": "Resuelve tareas motrices donde se combina velocidad y alta precisión óculo-manual/pédica bajo presión en el juego, orientándose correctamente en espacios complejos y ajusta su movimiento y lateralidad para alcanzar objetivos de forma rápida y eficiente.\nAplica ejercicios de equilibrio, coordinación motriz, lateralidad y orientación espacial de forma controlada y acorde con las consignas establecidas.\nAnaliza su desempeño corporal al ejecutar secuencias rítmicas y expresivas.",
      "actividades": "Ejecución de equilibrio estático y dinámico avanzado en condiciones complejas, aplicando eficientemente la coordinación óculo-manual/pédica y la segmentaria, evaluando la precisión y el gesto técnico.\nEjecuta un circuito motriz que integra estaciones de equilibrio estático y dinámico, coordinación óculo-manual y óculo-pédica, y orientación espacial, con apoyo de señales visuales y consignas del docente.\nExpone de forma oral, con apoyo de una guía de autoevaluación, la descripción de su ejecución en una secuencia rítmica y de expresión corporal, y señala fortalezas y aspectos de mejora.",
      "obj": [
       0,
       1
      ]
     }
    ]
   },
   {
    "area": "Área 4. Bailes y danzas folklóricos",
    "objetivos": "Ejecuta con precisión los pasos básicos y las figuras coreográficas fundamentales de al menos dos géneros folklóricos panameños, para lograr la coordinación espacial necesaria en las secuencias individuales y en pareja o grupo.\nAplica con precisión la coordinación rítmica requerida para sincronizar el movimiento corporal con el pulso y el carácter de la música folklórica, utiliza el gesto y la expresión corporal como medios para la comunicación artística.\nValora el origen social y la diversidad cultural de las danzas folklóricas panameñas, reconociéndolas como una herramienta para fortalecer la identidad personal y colectiva tanto en el contexto escolar como social.",
    "temas": [
     {
      "tema": "Definición de Folclore Panameño",
      "conceptual": "Elementos.\nImportancia.\nRol en la identidad nacional.",
      "procedimental": "Realización adecuada y coordinada de los pasos fundamentales de al menos dos bailes folklóricos panameños; el punteo, el zapateo básico, el paseo, seguidilla y escobillado.\nIdentificación de la definición del folclore panameño, sus elementos fundamentales, su importancia y su rol en la identidad nacional mediante fuentes culturales y educativas.\nInterpretación del significado del folclore panameño y su relación con la identidad nacional a partir del análisis de manifestaciones culturales tradicionales.",
      "actitudinal": "Muestra respeto por las manifestaciones folklóricas de las diversas regiones, como patrimonio cultural panameño.\nMuestra interés por el folclore panameño como expresión cultural que fortalece el sentido de pertenencia y la identidad nacional.",
      "indicadores": "Ejecuta correctamente al menos 5 pasos básicos de 2 géneros folklóricos, demostrando técnica adecuada.\nIdentifica la definición del folclore panameño, sus principales elementos, su importancia y su rol en la identidad nacional mediante el uso de recursos digitales.\nInterpreta el significado del folclore panameño y su aporte a la identidad nacional a partir del análisis de manifestaciones culturales presentadas en formato digital.",
      "actividades": "Presentación de Secuencia Básica, individualmente o en pareja, ejecutando una secuencia de 3 minutos que incluye los pasos fundamentales aprendidos de cada danza.\nExplora una presentación interactiva digital y un repositorio virtual de imágenes y videos culturales, y completa una ficha digital de identificación sobre los elementos e importancia del folclore panameño.\nAnaliza videos documentales cortos y galerías digitales sobre expresiones del folclore panameño, y elabora una reflexión interpretativa en un padlet.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Género del Folklore",
      "conceptual": "Danzas.\nIdentificación de los principales bailes folklóricos panameños.\nTamborito, Cumbia, Congos, otros.",
      "procedimental": "Ejecución de figuras y secuencias en pareja e individuales (el paseo, la vuelta de encuentro, el saludo).\nReconocimiento de las características y principales bailes del folklore panameño, como el tamborito, la cumbia y los congos, a partir de fuentes audiovisuales y documentales.\nInterpretación del significado cultural y social de los bailes folklóricos panameños en relación con su origen, contexto histórico y función comunitaria.",
      "actitudinal": "Disposición a participar en actividades que refuercen la identidad a través de la danza.\nValoración de las danzas folklóricas panameñas como expresión de identidad cultural y patrimonio nacional.",
      "indicadores": "Demuestra un manejo del espacio y fluidez al ejecutar las figuras coreográficas en pareja o en grupo.\nReconoce los principales bailes folklóricos panameños y describe sus características básicas mediante el uso de recursos digitales.\nInterpreta el significado cultural de los bailes folklóricos panameños al relacionarlos con su origen y función social mediante herramientas tecnológicas.",
      "actividades": "Evaluación formativa durante los ensayos de las figuras, como lo son, la formación en círculo, el avance y retroceso, los cambios de pareja.\nExplora videos educativos y presentaciones digitales sobre el tamborito, la cumbia y los congos en una plataforma virtual, y completa una ficha interactiva en línea con las características de cada baile.\nAnaliza información digital y testimonios audiovisuales sobre las danzas folklóricas panameñas, y elabora una infografía digital que represente su significado cultural y social.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Estructura Coreográfica",
      "conceptual": "Conceptos de figura coreográfica.\nPatrón de movimiento.\nSecuencia de pasos.",
      "procedimental": "Sincronización del movimiento corporal con el ritmo de la música folklórica.\nIdentificación de las figuras coreográficas, los patrones de movimiento y las secuencias de pasos que conforman la estructura coreográfica.\nIntegración de figuras coreográficas, patrones de movimiento y secuencias de pasos en una propuesta coreográfica estructurada.",
      "actitudinal": "Colaboración activa y respetuosa con los compañeros en la ejecución de coreografías grupales o en pareja.\nPredisposición y perseverancia al memorizar y perfeccionar los pasos y figuras.",
      "indicadores": "Mantiene la coordinación rítmica, sincronizando sus movimientos con la música folklórica sin perder el compás.\nIdentifica correctamente figuras coreográficas, patrones de movimiento y secuencias de pasos en diversas propuestas coreográficas.\nIntegra figuras coreográficas, patrones de movimiento y secuencias de pasos en la creación de una coreografía coherente y organizada.",
      "actividades": "Ejecuta una prueba rítmica en la que responde a variaciones de velocidad y a cortes musicales, y mantiene la secuencia rítmica con capacidad de adaptación al nuevo ritmo.\nAnaliza coreografías mediante videos digitales y aplicaciones audiovisuales, y registra en una ficha digital las figuras coreográficas, los patrones de movimiento y las secuencias de pasos observadas.\nDiseña una propuesta coreográfica con enfoque emprendedor que pueda presentarse como producto artístico, y elabora un afiche promocional que describa su estructura, público objetivo y valor creativo.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Elementos del Baile",
      "conceptual": "Vestuario.\nInstrumentos musicales (mejorana, tambores) y su función social.",
      "procedimental": "Utilización de gestos corporales y faciales adecuados al estilo y la emoción de la danza.\nIdentificación auditiva de la función y el sonido específico de cada instrumento folklórico, como el tambor pujador, repicador y caja, dentro del ensamble musical.\nAnálisis del vestuario y de los instrumentos musicales tradicionales, como la mejorana y los tambores, en relación con su función social y su significado cultural dentro del baile.",
      "actitudinal": "Interés por la riqueza rítmica y tímbrica de la música folklórica panameña como parte esencial del patrimonio cultural.\nMuestra respeto por las manifestaciones dancísticas y musicales como expresiones de identidad cultural y cohesión social.",
      "indicadores": "Describe correctamente los principales elementos (vestuario, instrumentos) y el origen social de las danzas estudiadas.\nAnaliza, detalladamente, el vestuario y la función social de la mejorana y los tambores como elementos fundamentales del baile tradicional y su relación con la identidad cultural de la comunidad.\nCrea secuencias rítmicas basadas en la música folklórica panameña mediante el uso de instrumentos tradicionales o alternativos, con iniciativa y sentido de organización.",
      "actividades": "Presentación de un mini-proyecto para la semana del campesino, como una coreografía, un mural o una exposición oral, donde resalte los elementos del baile y explique el significado del vestuario o instrumento.\nReflexiona de manera guiada sobre el significado del vestuario y de los instrumentos musicales tradicionales a partir de testimonios, relatos culturales o experiencias personales, y expresa sus ideas y emociones mediante una puesta en común que promueva la empatía, la escucha activa y el respeto por la diversidad cultural.\nDiseña en equipo una propuesta rítmica inspirada en las danzas panameñas, con planificación de roles, uso creativo de recursos y presentación del producto musical como iniciativa cultural con proyección comunitaria.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Ritmo y Música",
      "conceptual": "Instrumentos utilizados en la música folklórica panameña.\nTambor pujador, Tambor repicador, Caja, Otros.\nRitmo característico de las danzas panameñas.",
      "procedimental": "Ejecución de movimientos corporales básicos que sigan y mantengan el pulso y el ritmo característico de las danzas panameñas como la cumbia o el tamborito.\nIdentificación de los instrumentos utilizados en la música folklórica panameña y de los ritmos característicos de las danzas tradicionales del país.\nCreación de secuencias rítmicas inspiradas en la música folklórica panameña mediante el uso de instrumentos tradicionales o recursos sonoros alternativos.",
      "actitudinal": "Respeto por los diferentes ritmos, como los cambios de compás, llamadas de los tambores, etc.\nValoración de la música folklórica panameña como expresión de identidad cultural y respeto por el trabajo colaborativo.",
      "indicadores": "Distingue los cambios rítmicos generados por la caja y el tambor repicador, a través de sonido real o equipos audiovisuales.\nIdentifica los instrumentos de la música folklórica panameña y los ritmos característicos de sus danzas.\nCrea secuencias rítmicas inspiradas en la música folklórica panameña mediante el uso de recursos sonoros alternativos, con apoyo de herramientas tecnológicas.",
      "actividades": "Realiza una percusión corporal, con palmas, golpes en el muslo, u otros, atento al pulso de la música.\nReflexiona por escrito a través de una Bitácora, sobre cómo se sintió al ejecutar la danza y cómo utilizó su cuerpo para expresar el carácter del baile.\nParticipa en una dinámica grupal de reconocimiento de instrumentos y ritmos a partir de audiciones musicales y material visual, con intercambio de opiniones y acuerdos que fortalecen la escucha activa, el respeto mutuo y la valoración de las ideas de los demás.\nCrea una secuencia rítmica corta inspirada en la música folklórica panameña y graba el audio con el teléfono móvil o una tableta, y comparte la grabación en el aula virtual o con el docente para su escucha y retroalimentación.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 5. Educación deportiva",
    "objetivos": "Aplica las reglas oficiales básicas y la estructura de juego de los deportes practicados, por medio de la observación para reconocer roles.\nRealiza tomas de decisiones sencillas y oportunas durante la actividad deportiva.\nEjecuta los fundamentos técnicos y tácticos básicos (pase, recepción, golpeo, desplazamiento) de al menos dos deportes individuales y dos de conjunto, donde se demuestre coordinación óculo-manual/pedal para la aplicación de las habilidades motrices específicas en situaciones de juego simuladas.\nValora las actitudes de juego limpio (fair play), el respeto por las reglas, los compañeros y los adversarios, y la disposición al trabajo en equipo y la colaboración para el logro de objetivos comunes dentro del contexto deportivo.",
    "temas": [
     {
      "tema": "Deportes y Clasificación",
      "conceptual": "Identificación y clasificación de deportes.\nIndividuales.\nAtletismo.\nNatación.\nGimnasia, otros.\nDe conjunto:\nFútbol.\nBaloncesto.\nVoleibol, otros.",
      "procedimental": "Ejecución del gesto técnico fundamental de cada deporte (pases, golpeos con las diferentes superficies, recepciones, saques, otros).\nDemostración de coordinación óculo-manual en lanzamientos, recepciones y óculo-pedal en golpeos, conducciones y otros fundamentos.\nAnálisis de las características, semejanzas y diferencias de los deportes individuales y de conjunto, a partir de su clasificación y del rol que cumple el trabajo individual y colectivo en cada disciplina deportiva.",
      "actitudinal": "Disposición activa y efectiva para el trabajo en equipo, apoyando a compañeros y asumiendo roles asignados.\nValoración del esfuerzo personal y colectivo, y aceptación digna del resultado (ganar o perder).",
      "indicadores": "Ejecuta con eficiencia el gesto técnico fundamental como pase, golpeo, recepción entre otros, de los dos deportes de conjunto.\nToma con juicio crítico decisiones sencillas y oportunas (ofensivas/defensivas) en situaciones reales de juego.\nAnaliza la clasificación de los deportes individuales y de conjunto y demuestra actitudes de respeto, cooperación y responsabilidad en actividades deportivas que requieren interacción social.",
      "actividades": "Evalúa la calidad del pase/recepción en ejercicios específicos (pases consecutivos en movimiento), observando la precisión y la coordinación.\nOrganización de un partido con reglas modificadas (3 vs 3) y se evalúa mediante una lista de cotejo la frecuencia con la que el estudiante elige la opción más efectiva (pasa el balón al compañero).\nParticipa en una dinámica grupal de clasificación de deportes mediante tarjetas ilustradas, en la que dialoga con sus compañeros para tomar decisiones consensuadas, respeta opiniones diversas y reflexiona de forma oral sobre la importancia del trabajo en equipo y la convivencia en la práctica deportiva.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Reglamento Básico de cada deporte estudiado",
      "conceptual": "Nomenclatura.\nDimensiones del campo/cancha.\nReglas esenciales de inicio y finalización de juego.",
      "procedimental": "Aplicación consciente de las reglas básicas para el desarrollo fluido del juego.\nInterpretación de la nomenclatura, las dimensiones del campo o cancha y las reglas esenciales de inicio y finalización del juego de cada deporte estudiado en contextos prácticos.\nAnálisis de la importancia del reglamento deportivo en el desarrollo justo y seguro del juego, a partir de la relación entre normas, convivencia y prevención de conflictos.",
      "actitudinal": "Aceptación y acatamiento de las decisiones arbitrales y las reglas del juego.\nValoración del respeto a las normas, la cooperación, la responsabilidad y el juego limpio como fundamentos para una convivencia positiva y el desarrollo socioemocional en la práctica deportiva.",
      "indicadores": "Aplica las reglas en los deportes practicados durante el juego simulado sin requerir corrección constante.\nInterpreta correctamente la nomenclatura, las dimensiones del campo o cancha y las reglas básicas de los deportes estudiados, demostrando respeto por las normas y disposición para el trabajo colaborativo.\nAnaliza la importancia del cumplimiento del reglamento deportivo para el desarrollo del juego limpio, la seguridad y la convivencia respetuosa durante la práctica deportiva.",
      "actividades": "Registra el cumplimiento de las reglas básicas del juego mediante una lista de cotejo elaborada en Canva, en la que el docente o un estudiante designado como árbitro verifica el respeto a las normas establecidas, tales como no cometer faltas intencionales y respetar los límites del campo.\nInterpreta el reglamento básico de un deporte mediante fichas informativas y esquemas visuales, y participa en un diálogo grupal orientado al respeto de turnos, la escucha activa y la valoración de las opiniones de sus compañeros.\nAnaliza situaciones problemáticas presentadas en estudios de caso sobre el incumplimiento de reglas y propone soluciones consensuadas en grupo, demostrando autocontrol, empatía y toma de decisiones responsables.",
      "obj": [
       0,
       2,
       3
      ]
     },
     {
      "tema": "Estructura del Juego",
      "conceptual": "Conceptos de roles.\nAtaque y defensa.\nFunciones por posición (defensa, delantero).\nPrincipios tácticos sencillos.\nDesmarque.\nMarcaje.\nAyudas.\nBasculaciones y otros.",
      "procedimental": "Utilización de la observación para realizar tomas de decisiones sencillas y oportunas durante el juego, como elegir pasar en lugar de avanzar, etc.\nInterpretación de la estructura del juego a partir del reconocimiento de roles, funciones por posición y acciones básicas de ataque y defensa, así como de los principios tácticos sencillos aplicados en situaciones reales de juego.\nIntegración de los roles, funciones por posición y principios tácticos sencillos para la construcción de esquemas de juego que articulen acciones de ataque, defensa y apoyo colectivo.",
      "actitudinal": "Disposición a la cooperación con los compañeros para ejecutar las tácticas sencillas (como el marcaje o el desmarque) de forma coordinada y sincronizada.\nValoración del trabajo colaborativo, la responsabilidad en el cumplimiento del rol asignado y el respeto por las decisiones del equipo como base para una convivencia positiva durante la práctica del juego.",
      "indicadores": "Describe de forma correcta las funciones de los jugadores y las reglas básicas de inicio y reinicio del juego.\nInterpreta la estructura del juego y los principios tácticos sencillos al reconocer roles, funciones por posición y acciones de ataque y defensa durante situaciones de juego.\nIntegra roles, funciones por posición y principios tácticos sencillos al elaborar esquemas de juego que articulan acciones ofensivas y defensivas de forma coherente.",
      "actividades": "Responde preguntas planteadas en un muro colaborativo de Padlet sobre el rol de una posición específica, como la función del pívot, y sobre los procedimientos para reiniciar el juego después de una falta o de un balón fuera.\nAnaliza situaciones de juego cooperativo propuestas por el docente y participa en dinámicas grupales en las que asume distintos roles y posiciones, donde demuestre respeto, comunicación asertiva y trabajo en equipo durante la toma de decisiones colectivas.\nElabora esquemas tácticos en los que representa roles, posiciones y principios tácticos básicos, y explica su propuesta a partir del análisis del juego.",
      "obj": [
       0,
       1
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Educación Física",
  "grado": "8°",
  "horas": "2",
  "bachiller": "",
  "programa": "Educación Física 8° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Aprender a aprender",
   "Autonomía e iniciativa personal"
  ],
  "areas": [
   {
    "area": "Área 1. Recreación y vida al aire libre",
    "objetivos": "Ejecuta proyectos de ocio activo y recreación en la comunidad escolar, para un liderazgo en la organización, promoción y evaluación de la participación.\nAplica técnicas avanzadas de orientación y supervivencia básica en ambientes naturales, para la implementación de las normas de seguridad y conservación ambiental.\nEvalúa el impacto de las actividades recreativas en la salud física y mental propia y de los demás, para una adecuada inclusión de personas con diversas habilidades.\nDiseñar con pertinencia proyectos de ocio activo y recreación para la comunidad escolar, con muestra de liderazgo en la organización, promoción y evaluación de la participación.",
    "temas": [
     {
      "tema": "Liderazgo y Organización Recreativa",
      "conceptual": "Roles de liderazgo y seguimiento.",
      "procedimental": "Aplicación de técnicas de organización para planificar juegos y actividades recreativas.\nEjecución eficiente de distintos roles de liderazgo —capitán, árbitro, monitor y organizador— en el desarrollo de actividades recreativas.",
      "actitudinal": "Valoración del rol del líder y del seguidor en el éxito de una actividad.\nMuestra de respeto y colaboración constante hacia los compañeros.",
      "indicadores": "Lidera la planificación y ejecución de al menos una actividad recreativa, con distribución eficiente de las tareas y los recursos.\nAplica técnicas de comunicación efectiva y resuelve conflictos de manera constructiva durante el trabajo grupal.",
      "actividades": "Planifica una jornada deportiva/recreativa para un grupo específico (7.º grado o escuela primaria).\nUsa una escala para evaluar las habilidades de liderazgo, comunicación y manejo de conflictos durante el proyecto.",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "Trabajo en equipo y resolución de conflictos",
      "conceptual": "Trabajo en equipo y resolución de conflictos.",
      "procedimental": "Utilización de técnicas de resolución de conflictos durante el juego o la organización.",
      "actitudinal": "Iniciativa y proactividad para proponer y organizar actividades recreativas.",
      "indicadores": "Adapta reglas y materiales de juego para asegurar la participación de todos los compañeros.",
      "actividades": "Presenta un juego con reglas no inclusivas y solicita al estudiante que proponga modificaciones para incluir a un compañero con una limitación motriz.",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "Recreación Inclusiva y Adaptada",
      "conceptual": "Principios de adaptación para el juego.\nBeneficios de la recreación en la salud mental.",
      "procedimental": "Aplicación de estrategias de trabajo en equipo y comunicación asertiva para el logro de metas comunes en actividades grupales.\nAdecuación de reglas, materiales y espacios de las actividades con el propósito de disminuir barreras de exclusión y favorecer un diseño inclusivo.\nEvaluación de la efectividad de las estrategias de inclusión implementadas en función de la participación equitativa y el logro de los objetivos propuestos.",
      "actitudinal": "Valoración de la diversidad de los participantes mediante actitudes de empatía y proactividad inclusiva durante la adaptación de juegos y actividades recreativas.\nReconocimiento de la importancia de la recreación como medio para el bienestar mental, el respeto mutuo y la convivencia positiva de todos los participantes.",
      "indicadores": "Demuestra capacidad de ser un seguidor activo y responsable, mediante el respeto de las diferencias individuales.\nReflexiona en su diario sobre el impacto del ocio activo en su estado de ánimo y propone estrategias personales para el manejo adecuado del estrés.\nEvalúa la efectividad de las estrategias de inclusión aplicadas, a partir del nivel de participación equitativa y del cumplimiento de los objetivos propuestos, demostrando respeto, empatía y responsabilidad colectiva.",
      "actividades": "Prueba Práctica de Orientación: Realiza una caminata o circuito con estaciones que requieran el uso de un mapa o brújula.\nPresenta en un registro semanal con reflexión las actividades, emociones y niveles de estrés.\nExplica los beneficios de una actividad recreativa específica para la salud mental, con propuestas para su promoción.\nParticipa en una dinámica de reflexión grupal guiada, en la que analiza una actividad inclusiva realizada en clase y expresa de forma respetuosa sus percepciones y emociones sobre la participación de todos los integrantes, con apoyo de una guía de autoevaluación y coevaluación.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Seguridad y Supervivencia Básica al Aire Libre",
      "conceptual": "Orientación y lectura de mapas.\nNudos básicos y primeros auxilios.",
      "procedimental": "Interpretación de mapas y manejo de la brújula para la orientación y la navegación en actividades al aire libre.\nEjecución de nudos básicos de seguridad como medida de prevención de riesgos durante actividades al aire libre.\nAplicación simulada de primeros auxilios (PAS) e identificación de riesgos ambientales, como deshidratación e hipotermia, para la protección de la salud en entornos naturales.",
      "actitudinal": "Valoración de la responsabilidad, la calma y el autocontrol como actitudes fundamentales ante situaciones de emergencia.\nDisposición solidaria para la ayuda mutua y el autocuidado, reconociendo la importancia de la prevención y la asistencia a otros para el bienestar grupal.",
      "indicadores": "Demuestra un uso adecuado de herramientas de orientación y cumple con las normas de seguridad en ambientes naturales.\nEjecuta nudos básicos de campamento y describe los pasos clave de un primer auxilio sencillo en un entorno natural.\nValora la responsabilidad, la calma y el autocontrol al actuar de manera adecuada frente a situaciones simuladas de emergencia.\nDemuestra disposición solidaria y actitud de autocuidado al colaborar con sus compañeros en actividades de prevención y apoyo ante situaciones de riesgo.",
      "actividades": "Recopila en un portafolio de evidencias (fotos, planos, bitácoras) del proyecto de servicio y la caminata de orientación.\nParticipa en una simulación guiada de emergencia y reflexiona en plenaria sobre la importancia de mantener la calma y asumir responsabilidades para una respuesta segura y eficaz.\nColabora en una dinámica grupal de apoyo y prevención en la que asume roles de ayuda y cuidado, y comparte conclusiones sobre su aporte al bienestar del grupo.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Fisiología e higiene para la salud y la actividad física",
    "objetivos": "Aplica los principios de higiene personal y del entorno (incluye el descanso, la hidratación y el manejo del estrés) y de nutrición deportiva básica, mediante el diseño de planes de hábitos saludables para el sustento de un estilo de vida activo y de prevención de riesgos de la salud.\nDiferencia los efectos nocivos de las sustancias y hábitos de riesgo, como las drogas, el sedentarismo y la mala alimentación, sobre el organismo y el rendimiento físico, a partir del análisis de situaciones reales y contenidos trabajados en clase, con la finalidad de favorecer la toma activa de decisiones informadas y responsables para el cuidado de la salud personal y colectiva.\nAnaliza, cuidadosamente, los sistemas corporales (circulatorio, respiratorio y musculoesquelético) y sus adaptaciones fisiológicas a la práctica sistemática de la actividad física, para argumentar cómo esto influye en el mejoramiento de la salud y el rendimiento deportivo.",
    "temas": [
     {
      "tema": "Principios Básicos de la Actividad Física",
      "conceptual": "Componentes de la Aptitud Física:\nFuerza.\nResistencia.\nFlexibilidad.\nVelocidad.\nComposición Corporal.",
      "procedimental": "Aplicación de los principios de la actividad física (progresión, sobrecarga, especificidad, reversibilidad) en una rutina de ejercicios.\nMedición de los principios de la actividad física (progresión, sobrecarga, especificidad, reversibilidad) en una rutina de ejercicios.\nInterpretación de los resultados básicos de aptitud física (Test de Cooper o La Milla, flexiones, abdominales, otros), comparándolos con rangos normativos.\nEvaluación de los resultados básicos de aptitud física (Test de Cooper o La Milla, flexiones, abdominales, otros), comparándolos con rangos normativos.",
      "actitudinal": "Responsabilidad en el seguimiento de un plan de entrenamiento individualizado y la adherencia a los principios de seguridad.\nActitud crítica ante la información sobre fitness y suplementos, mediante la validación científica.",
      "indicadores": "Diseña una rutina de ejercicios completa basada en los principios de sobrecarga y progresión.\nEjecuta una rutina de ejercicios completa basada en los principios de sobrecarga y progresión.\nMide sus propios datos de aptitud física, y propone un plan de mejora basado en la evidencia.\nInterpreta sus propios datos de aptitud física, y propone un plan de mejora basado en la evidencia.",
      "actividades": "Aplica los principios, la seguridad y la justificación.\nRegistra sus marcas de aptitud física en una hoja de cálculo en Excel y analiza los resultados en relación con los rangos saludables establecidos, con el fin de elaborar un plan personal de mejora.\nAnaliza sus propios resultados de aptitud física mediante una rúbrica de autoevaluación y un registro digital de desempeño, interpreta los datos obtenidos con base en criterios establecidos y propone un plan personal de mejora fundamentado en la evidencia.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Nutrición Deportiva Avanzada",
      "conceptual": "Nutrición Deportiva Avanzada.",
      "procedimental": "Elaboración de un Plan de Alimentación semanal que equilibre la alimentación.\nInterpretación de planes de nutrición deportiva avanzada según el tipo de actividad física, la intensidad del esfuerzo y las necesidades individuales del deportista.\nSíntesis de los principios de la nutrición deportiva avanzada para la elaboración de propuestas alimenticias que favorezcan el rendimiento y la recuperación física.",
      "actitudinal": "Compromiso con la nutrición equilibrada y la prevención de trastornos alimenticios en el contexto deportivo.\nValoración de la nutrición deportiva avanzada como práctica responsable que contribuye al autocuidado, al bienestar físico y al rendimiento deportivo sostenible.",
      "indicadores": "Diseña un menú de recuperación o precompetición, justificando la proporción de macronutrientes.\nInterpreta planes de nutrición deportiva avanzada de acuerdo con el tipo de actividad física y las necesidades energéticas del deportista.\nSintetiza los principios de la nutrición deportiva avanzada en propuestas alimenticias coherentes con el rendimiento y la recuperación física.\nValora la nutrición deportiva avanzada como una práctica fundamental para el autocuidado, el bienestar físico y el rendimiento deportivo.",
      "actividades": "Mini-Proyecto \"Mi Plato Saludable\":\nPresentación oral/digital explicando la función de los macronutrientes y micronutrientes.\nAnaliza planes de nutrición deportiva mediante una aplicación digital o plataforma educativa, identifica su adecuación al tipo de actividad física y registra conclusiones en un documento colaborativo.\nElabora en equipo una propuesta de alimentación deportiva y acuerda decisiones de forma respetuosa, valorando la escucha activa, la responsabilidad compartida y el respeto por las opiniones del grupo.\nExpresa reflexiones personales, de forma oral o escrita, sobre la importancia de adoptar hábitos nutricionales responsables en el ámbito deportivo y en la vida cotidiana.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Lesiones",
      "conceptual": "Factores de Riesgo.\nPrevención.\nLesiones crónicas vs. agudas.\nSíndrome de sobre entrenamiento.",
      "procedimental": "Demostración de Primeros Auxilios avanzados para lesiones deportivas (Protocolo RICE y vendajes funcionales simples).\nInterpretación de los factores de riesgo y las manifestaciones de lesiones agudas, crónicas y del síndrome de sobre entrenamiento en contextos de actividad física y deportiva.\nSíntesis de estrategias de prevención de lesiones a partir del análisis de factores de riesgo, tipos de lesiones y consecuencias del sobre entrenamiento.",
      "actitudinal": "Proactividad en la identificación y mitigación de factores de riesgo de lesiones en el entorno deportivo.\nValoración del autocuidado, la prevención y la práctica responsable de la actividad física como elementos esenciales para la salud y el bienestar personal y colectivo.",
      "indicadores": "Aplica correctamente el protocolo RICE y utiliza técnicas de estiramiento y enfriamiento para prevenir el sobre entrenamiento.\nInterpreta adecuadamente los factores de riesgo y las características de las lesiones agudas, crónicas y del síndrome de sobre entrenamiento en situaciones propias de la práctica física.\nSintetiza estrategias de prevención de lesiones mediante la integración de información sobre factores de riesgo, tipos de lesiones y prácticas seguras de actividad física.",
      "actividades": "Observa la simulación de un esguince con aplicación del protocolo RICE.\nAnaliza situaciones reales o simuladas de lesiones deportivas presentadas por el docente y dialoga en grupo sobre las decisiones responsables que favorecen el autocuidado, la empatía y el respeto por los límites corporales propios y de los demás.\nElabora una infografía digital o presentación multimedia que integre medidas de prevención de lesiones, diferencias entre lesiones agudas y crónicas, y recomendaciones para evitar el síndrome de sobre entrenamiento, con apoyo de herramientas digitales.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Educación corporal y del movimiento",
    "objetivos": "Explorar secuencias de movimiento y coreografías (gimnasia, danza folklórica panameña u otras expresiones) a partir de la integración de habilidades motrices más complejas (giros, saltos, equilibrios dinámicos) para desarrollar la intención expresiva y comunicativa.\nAplicar, cuidadosamente, los principios biomecánicos elementales (centro de gravedad, palancas, fuerza) que optimizan la ejecución de habilidades gimnásticas y atléticas, para desarrollar la eficiencia y seguridad del movimiento.\nValorar las diversas expresiones motrices y folklóricas, incluidas las panameñas, como patrimonio cultural, mediante la participación activa en prácticas motrices y expresivas, con la finalidad de fortalecer la creatividad, el respeto y el sentido de identidad cultural.",
    "temas": [
     {
      "tema": "Bases de la Expresión Corporal y el Ritmo",
      "conceptual": "Coordinación Visomotora.\nPercepción Espacio-Temporal.\nProfundización en la anticipación y la respuesta rápida.\nEstabilidad y Actividad Física Funcional.",
      "procedimental": "Diseño de una coreografía rítmica o aeróbica que integre habilidades de locomoción, manipulación (con implementos) y estabilidad.\nPráctica de habilidades motrices finas y complejas en contextos dinámicos (malabares básicos, ejercicios con pelota pequeña).\nRealización de un circuito de actividad física que utiliza el peso corporal e implementos sencillos (bandas, fitball), enfocándose en la estabilidad del Core.",
      "actitudinal": "Aceptación del feedback de compañeros y docentes para la mejora de su coordinación.\nValoración de la actividad física como medio para la prevención de lesiones y la optimización del movimiento.",
      "indicadores": "Crea una secuencia coreográfica grupal de 2 minutos que muestre una transición fluida entre al menos 4 habilidades motrices.\nPresenta una secuencia coreográfica grupal de 2 minutos que muestre una transición fluida entre al menos 4 habilidades motrices.\nDemuestra anticipación y precisión en tareas de alta coordinación óculo-manual/pedal y adaptación rápida al cambio de estímulo.",
      "actividades": "Ejecuta una coreografía grupal con apoyo de música y guías coreográficas, la cual se evalúa de forma formativa y sumativa en función de la composición, la técnica, la sincronización y la expresión artística.\nRealiza un test de destreza motriz o malabares con material específico como pelotas o elementos manipulativos, con evaluación de la fluidez y el mantenimiento de una tarea de coordinación compleja bajo un tiempo establecido.\nCompleta un circuito de actividad física funcional mediante estaciones con implementos deportivos, en el cual aplica técnica adecuada, alineación corporal y control de la coreografía en cinco ejercicios clave.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Postura y Ergonomía en la Vida Diaria",
      "conceptual": "Aplicación del control corporal a las actividades sedentarias.",
      "procedimental": "Corrección postural en actividades cotidianas (sentar, levantar objetos, uso de dispositivos electrónicos).\nInterpretación de la aplicación del control corporal en actividades sedentarias de la vida diaria a partir del análisis de posturas habituales en contextos escolares y familiares.\nComprensión de la importancia del control corporal y la ergonomía en la realización de actividades sedentarias para el cuidado de la salud y el bienestar personal.",
      "actitudinal": "Conciencia postural de principios ergonómicos para la salud a largo plazo.\nValoración de la postura correcta y la ergonomía como prácticas necesarias para el autocuidado, la salud corporal y el bienestar en la vida diaria.",
      "indicadores": "Mantiene el control postural y la estabilidad en ejercicios de carga y desequilibrio (planchas avanzadas, zancadas con peso).\nIdentifica y corrige los errores posturales comunes en sí mismo y en sus compañeros.\nInterpreta de manera adecuada la relación entre el control corporal y la adopción de posturas correctas en actividades sedentarias cotidianas.\nExplica la importancia del control corporal y la ergonomía en las actividades sedentarias como factores de prevención de molestias y lesiones posturales.",
      "actividades": "Propone soluciones ergonómicas a un problema postural común en el aula o en casa.\nAnaliza imágenes y videos digitales sobre posturas correctas e incorrectas en actividades sedentarias, mediante una presentación interactiva, y explica sus efectos en la salud postural con apoyo de una ficha digital de interpretación.\nReflexiona en grupo sobre hábitos posturales personales durante actividades sedentarias y comparte compromisos de mejora, con énfasis en la escucha activa, el respeto y la responsabilidad personal.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Bailes y danzas folclóricas",
    "objetivos": "Ejecutar con precisión técnica y expresividad corporal las figuras, pasos básicos y coreografías de un repertorio ampliado de danzas folklóricas, para demostrar un sentido avanzado del ritmo, la coordinación y la sincronicidad grupal.\nAnalizar con detalle la significancia cultural, histórica y geográfica de las danzas folklóricas estudiadas, para identificar los elementos distintivos de vestuario, música e instrumentación que reflejan la identidad nacional y regional.\nCrear secuencias o variaciones coreográficas a partir de movimientos folklóricos tradicionales, y participar activamente en presentaciones, para demostrar liderazgo, respeto y valoración por el patrimonio dancístico propio y de otras culturas.",
    "temas": [
     {
      "tema": "Danzas de la Región Central y del Pacífico",
      "conceptual": "Figuras Coreográficas Avanzadas.\nEnlazados complejos.\nGiros rápidos.",
      "procedimental": "Ejecución del estilo de baile entre dos géneros similares (distinción de la galantería en el tambor de caja y la viveza en el punto o cumbia).\nInterpretación de danzas de la Región Central y del Pacífico mediante la ejecución de figuras coreográficas avanzadas, enlazados complejos y giros rápidos, respetando el ritmo, la expresividad y el sentido cultural.\nComprensión de la estructura coreográfica de las danzas de la Región Central y del Pacífico a partir del reconocimiento de figuras avanzadas, enlazados complejos y giros rápidos.",
      "actitudinal": "Curiosidad por investigar el contexto histórico-social de cada danza (origen del vestuario o de la letra).\nValoración de las danzas de la Región Central y del Pacífico como manifestaciones culturales que fortalecen la identidad, el trabajo colaborativo y la expresión artística.",
      "indicadores": "Ejecuta con estilo los pasos, zapateos y figuras de al menos 3 géneros folklóricos con la expresión corporal adecuada.\nInterpreta danzas de la Región Central y del Pacífico con dominio de figuras coreográficas avanzadas, enlazados complejos y giros rápidos, y demuestra control corporal y sentido rítmico.\nExplica la organización y función de las figuras coreográficas, enlazados y giros dentro de las danzas de la Región Central y del Pacífico.",
      "actividades": "Pequeño Festival:\nEvaluación de la ejecución, el estilo, la sincronización rítmica y la expresión corporal/facial.\nInterpreta una secuencia coreográfica apoyada en recursos tecnológicos como videos tutoriales, grabaciones digitales y aplicaciones de edición básica.\nDiseña una propuesta básica de presentación artística que incluya una danza regional, en la que define nombre del grupo, tipo de presentación y público objetivo, con enfoque en la iniciativa cultural y el emprendimiento artístico.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Secuencias de zapateo diferenciadas por género",
      "conceptual": "Secuencias de zapateo diferenciadas por género.",
      "procedimental": "Coreografía en Pareja y Grupo con un alto nivel de sincronización espacial y rítmica.\nInterpretación de secuencias de zapateo diferenciadas por género mediante la observación guiada de modelos coreográficos y referencias culturales.\nAnálisis de las características rítmicas, expresivas y técnicas de las secuencias de zapateo diferenciadas por género en distintos contextos culturales.",
      "actitudinal": "Valoración por la diversidad regional del folclore panameño (diferencias entre la Cumbia santeña y la Coclesana).\nRespeto de la diversidad cultural y expresiva presente en las secuencias de zapateo, con disposición al trabajo colaborativo y la autoexpresión corporal.",
      "indicadores": "Mantiene la sincronización en coreografías grupales de mayor complejidad y logra transiciones fluidas.\nDistingue el pulso y el contrapulso de un género folklórico con percusión corporal o instrumentos.\nInterpreta secuencias de zapateo diferenciadas por género con apoyo de recursos tecnológicos, al reconocer ritmos, pasos y estructuras básicas.\nAnaliza las diferencias expresivas del zapateo según el género, con actitudes de respeto, empatía y colaboración durante el trabajo grupal.",
      "actividades": "Evalúa la coordinación y la simetría del grupo o parejas.\nUtiliza videos tutoriales y aplicaciones digitales de ritmo para interpretar secuencias de zapateo diferenciadas por género, y registra la ejecución mediante grabaciones breves para su autoevaluación guiada.\nParticipa en una dinámica grupal de intercambio y reflexión sobre las diferencias expresivas del zapateo según el género, y expresa opiniones y acuerdos colectivos.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "El Ritmo y la Poliritmia Folklórica",
      "conceptual": "El Gesto y la Dramatización en la Danza.\nLa historia detrás del baile.\nExpresión.",
      "procedimental": "Reconocimiento de patrones rítmicos complejos del folclore (el patrón rítmico del tambor repicador en el Tamborito).\nReproducción de patrones rítmicos complejos del folclore (el patrón rítmico del tambor repicador en el Tamborito).\nUtilización del gesto y la expresión facial/corporal para transmitir el carácter y la emoción de la danza (la picaresca del Congo).",
      "actitudinal": "Interés por la riqueza rítmica del folclore como base de la identidad cultural.\nAprecio por la danza como una forma de comunicación no verbal y expresión de la identidad.",
      "indicadores": "Reconoce patrones rítmicos complejos del folclore panameño, como el del tambor repicador en el Tamborito.\nReproduce patrones rítmicos con percusión corporal o instrumentos, manteniendo el pulso y la coordinación con el grupo.\nUtiliza el gesto y la expresión facial y corporal para transmitir el carácter y la emoción de la danza.",
      "actividades": "Escucha grabaciones de Tamborito y Congo, identifica los patrones rítmicos y los registra en una ficha de observación.\nParticipa en un ensamble de percusión corporal o con tambores, en el que reproduce el patrón rítmico asignado.\nRepresenta en grupo una escena breve de una danza folclórica con énfasis en el gesto y la expresión, y explica la historia detrás del baile.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 5. Educación deportiva",
    "objetivos": "Identificar las características esenciales del deporte adaptado y paralímpico, para implementar modificaciones sencillas a las reglas o al material y así fomentar la participación inclusiva de compañeros con diversas habilidades en las prácticas deportivas.\nAplicar los fundamentos técnicos y tácticos básicos en situaciones de juego real de, al menos, dos deportes (uno colectivo y uno individual) para demostrar toma de decisiones efectivas bajo presión y la comprensión de las lógicas internas de cada disciplina.\nAnalizar a cabalidad el reglamento oficial de los deportes practicados, mediante los principios de juego limpio (fair play) y la importancia del rol del árbitro para la convivencia y la seguridad deportiva.",
    "temas": [
     {
      "tema": "Fundamentos técnicos de los deportes más comunes",
      "conceptual": "Atletismo.\nGimnasia.\nBaloncesto.\nVoleibol.\nFútbol.\nBéisbol.\nOtros que se puedan practicar.",
      "procedimental": "Reconocimiento de los fundamentos técnicos básicos del atletismo, la gimnasia, el baloncesto, el voleibol, el fútbol, el béisbol y otros deportes practicables en el contexto escolar.\nInterpretación de la correcta aplicación de los fundamentos técnicos de los distintos deportes a partir de demostraciones, ejemplos prácticos y situaciones de juego.\nAnálisis del uso de los fundamentos técnicos en situaciones reales de juego para valorar su eficacia en el desempeño individual y colectivo.",
      "actitudinal": "Cooperación con los compañeros y respeto por las decisiones del equipo.\nValoración del respeto por las normas, el trabajo en equipo y la práctica responsable de los deportes como medios para la convivencia y el bienestar personal y social.",
      "indicadores": "Reconoce los fundamentos técnicos básicos de los deportes más comunes y su función en la práctica deportiva.\nInterpreta la correcta ejecución de los fundamentos técnicos en diferentes deportes según las reglas y situaciones de juego.\nAnaliza la aplicación de los fundamentos técnicos en situaciones de juego, considerando el trabajo en equipo, la comunicación y el control emocional.",
      "actividades": "Identifica los fundamentos técnicos de cada deporte mediante el uso de videos educativos y aplicaciones digitales interactivas, y organiza la información en una presentación digital o infografía.\nDiseña una propuesta básica de escuela deportiva o taller recreativo, en la que selecciona un deporte y explica los fundamentos técnicos necesarios para su enseñanza y práctica.\nParticipa en una dinámica de juego cooperativo, seguida de un espacio de reflexión guiada, en el que expresa emociones, fortalezas y áreas de mejora relacionadas con la práctica deportiva y la convivencia.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Principios tácticos ofensivos y defensivos básicos de los deportes",
      "conceptual": "Principios tácticos ofensivos y defensivos básicos de los deportes.",
      "procedimental": "Reconocimiento de los principios tácticos ofensivos y defensivos básicos presentes en diferentes deportes colectivos.\nInterpretación de situaciones de juego para distinguir la aplicación de principios tácticos ofensivos y defensivos en contextos deportivos específicos.\nAnálisis de la efectividad de los principios tácticos ofensivos y defensivos aplicados en situaciones reales o simuladas de juego deportivo.",
      "actitudinal": "Disposición para la práctica deportiva y cumplimiento de reglas.\nValoración del trabajo en equipo, el respeto por las decisiones colectivas y la autorregulación emocional durante la aplicación de principios tácticos en situaciones deportivas.",
      "indicadores": "Reconoce correctamente los principios tácticos ofensivos y defensivos básicos presentes en distintas disciplinas deportivas.\nInterpreta situaciones de juego para proponer acciones tácticas ofensivas y defensivas acordes a cada contexto deportivo.\nAnaliza la efectividad de la aplicación de principios tácticos ofensivos y defensivos en situaciones deportivas, considerando el trabajo colaborativo y el control emocional.",
      "actividades": "Identifica principios tácticos ofensivos y defensivos mediante el análisis de videos deportivos digitales, y registra la información en una presentación multimedia elaborada con una herramienta tecnológica.\nDiseña una propuesta básica de estrategia táctica para un equipo escolar, organizada en un formato de plan sencillo, en el que justifica decisiones ofensivas y defensivas orientadas a mejorar el rendimiento colectivo.\nParticipa en una simulación de juego reducido, seguida de un espacio de reflexión guiada, en el que expresa opiniones, escucha a sus compañeros y valora la importancia del respeto, la cooperación y el manejo de emociones.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Reglamento básico y adaptado de los deportes practicados",
      "conceptual": "Reglamento básico y adaptado de los deportes practicados.",
      "procedimental": "Reconocimiento de las normas básicas y adaptadas de los deportes practicados y su aplicación en situaciones simuladas de juego.\nInterpretación de las reglas básicas y adaptadas de los deportes para resolver conflictos o dudas durante la práctica deportiva.\nAnálisis de las modificaciones de las reglas en deportes adaptados y su impacto en la estrategia, seguridad y participación de los jugadores.",
      "actitudinal": "Respeto a las normas y decisiones de árbitros y entrenadores.\nValoración de la importancia del cumplimiento de las normas deportivas como herramienta para la convivencia, la seguridad y el juego limpio.",
      "indicadores": "Aplica correctamente el reglamento básico y adaptado en situaciones de práctica deportiva.\nPropone ajustes o mejoras a las reglas adaptadas para incrementar la participación y la seguridad.\nDemuestra respeto y cooperación durante la aplicación de las normas, reconoce la importancia del juego limpio y la seguridad de todos los participantes.",
      "actividades": "Simula un partido donde se usa una app de registro de jugadas o plataforma interactiva y los estudiantes marcan las acciones correctas e incorrectas según las reglas básicas y adaptadas del deporte.\nDiseña una propuesta de reglamento adaptado para un deporte de su elección, presenta un plan de implementación que incluya recursos, roles y estrategias para garantizar la participación de todos los jugadores.\nOrganiza un torneo en el que se asigne roles de árbitro y jugador y se asegura el respeto de las normas y el fomento de habilidades de comunicación, resolución de conflictos y colaboración.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Condición física general",
      "conceptual": "Resistencia.\nVelocidad.\nFuerza.\nFlexibilidad.",
      "procedimental": "Identificación de los componentes de la condición física general (resistencia, velocidad, fuerza y flexibilidad) y su influencia en el desempeño físico.\nEjecución de ejercicios específicos para mejorar resistencia, velocidad, fuerza y flexibilidad, mediante la aplicación correcta de la técnica y el ritmo adecuado.\nAnálisis de los resultados obtenidos en pruebas de condición física para interpretar fortalezas y áreas de mejora en cada componente.",
      "actitudinal": "Compromiso con su progreso personal y el cuidado del cuerpo.\nValoración de la práctica sistemática de la condición física general como herramienta para el cuidado integral de la salud y la mejora del rendimiento personal.",
      "indicadores": "Identifica correctamente los componentes de la condición física general y su función en el rendimiento físico, utilizando herramientas tecnológicas.\nAplica de manera efectiva ejercicios de resistencia, velocidad, fuerza y flexibilidad, a partir de un plan personal de mejora física.\nInterpreta los resultados de pruebas de condición física y establece estrategias de mejora, donde demuestra autoconocimiento y manejo emocional ante retos físicos.",
      "actividades": "Elabora una presentación digital interactiva que explique los componentes de la condición física general.\nDiseña un plan semanal de entrenamiento personalizado con metas concretas, recursos disponibles y registro de avances.\nAnaliza los resultados individuales de las pruebas físicas y comparte en un foro de grupo las reflexiones sobre fortalezas y debilidades, donde incluye metas personales de mejora y estrategias para superar obstáculos.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Juego limpio",
      "conceptual": "Valores deportivos.\nResolución de conflictos.",
      "procedimental": "Identificación de los valores deportivos y normas del juego limpio, así como de estrategias para la resolución adecuada de conflictos en contextos deportivos y recreativos.\nImplementación de los valores deportivos y principios de juego limpio en actividades físicas y deportivas, mediante estrategias para la resolución de conflictos y la cooperación entre participantes.\nInterpretación de situaciones de conflicto durante la práctica deportiva, relacionando la actitud de respeto, la comunicación efectiva y la aplicación de los valores del juego limpio para proponer soluciones adecuadas.",
      "actitudinal": "Valoración del juego limpio y la resolución de conflictos como prácticas esenciales para la convivencia respetuosa, la cooperación y el desarrollo integral de los participantes.",
      "indicadores": "Identifica y aplica herramientas digitales para la promoción de valores deportivos y la enseñanza del juego limpio.\nDiseña estrategias para promover la práctica del juego limpio y la resolución de conflictos en proyectos deportivos o recreativos.\nAnaliza situaciones de conflicto en el deporte y propone soluciones que reflejen respeto, empatía y cooperación.",
      "actividades": "Crea un video educativo o una infografía digital que explique los valores deportivos y estrategias de resolución de conflictos.\nElabora un plan de microproyecto deportivo en el que se incluyan actividades que fomenten el juego limpio y la resolución de conflictos.\nExpone en equipo un caso de conflicto deportivo simulado y argumenta una solución basada en los valores del juego limpio para promover la escucha activa, la negociación y la toma de decisiones colaborativa.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Educación Física",
  "grado": "9°",
  "horas": "2",
  "bachiller": "",
  "programa": "Educación Física 9° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Aprender a aprender",
   "Autonomía e iniciativa personal"
  ],
  "areas": [
   {
    "area": "Área 1. Recreación y vida al aire libre",
    "objetivos": "Analiza críticamente la influencia recíproca entre las prácticas corporales como juegos, danzas y deportes, el contexto sociocultural y la salud integral para argumentar sobre cómo las dinámicas sociales tales como la equidad, género, cultura, entre otras, impactan la participación y el bienestar individual y colectivo.\nDiseña propuestas innovadoras para la modificación o creación de actividades físicas como juegos, danzas o deportes, que incorporen ajustes y reglas específicas que garantizan la inclusión, la participación equitativa y la adaptación efectiva a diversos entornos, recursos y necesidades individuales o grupales.\nDemuestra liderazgo y autonomía al facilitar y dirigir prácticas corporales inclusivas, a partir de los principios de adaptación y modificación para responder a las necesidades específicas del grupo, y promover un entorno de respeto, cooperación y participación equitativa entre todos los integrantes.",
    "temas": [
     {
      "tema": "Teoría del juego adaptado e inclusivo",
      "conceptual": "Diferencia entre adaptación y modificación.",
      "procedimental": "Identificación de diferencias entre adaptación y modificación de juegos, considerando las necesidades de todos los participantes y el contexto del entorno.\nImplementación de juegos adaptados e inclusivos en situaciones reales, ajustando reglas y materiales según las capacidades de los participantes.\nInterpretación de resultados y dinámicas de juegos adaptados e inclusivos para determinar la efectividad de las modificaciones realizadas y su impacto en la participación de todos.",
      "actitudinal": "Solidaridad y tolerancia como valores esenciales, mostrando empatía y responsabilidad social en la modificación de actividades.\nValoración de la inclusión y equidad en los juegos, promoviendo respeto, cooperación y participación de todos los integrantes del grupo.",
      "indicadores": "Identifica correctamente diferencias entre adaptación y modificación de juegos, aplica criterios de seguridad y uso adecuado del espacio y materiales.\nAplica juegos adaptados e inclusivos para fomentar la participación activa, cooperación y respeto entre todos los miembros del grupo.\nInterpreta los resultados de los juegos adaptados para identificar fortalezas y áreas de mejora en la aplicación de modificaciones inclusivas.",
      "actividades": "Diseña un circuito de juegos adaptados, utiliza el espacio y los materiales disponibles en el aula o patio y asegura que todos los estudiantes puedan participar de manera segura.\nOrganiza un mini-torneo de juegos adaptados en equipos mixtos, donde los estudiantes negocien reglas y roles para garantizar la inclusión de todos los participantes.\nRegistra en un cuaderno de análisis las observaciones sobre la participación de cada estudiante en juegos adaptados y propone ajustes para mejorar la equidad y efectividad en futuras sesiones.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Concepto de Condición Física Específica (CFE)",
      "conceptual": "Relación con la salud integral y la vida cotidiana.\nLas capacidades físicas condicionales.",
      "procedimental": "Autoevaluación de la CFE y diseño de un plan personal para la mejora de las capacidades físicas condicionales.\nAplicación de estrategias de adaptación y modificación en juegos para permitir la participación de todos los estudiantes, considerando las diferencias de habilidades.\nInterpretación de situaciones de juego inclusivo para identificar las necesidades y características de los participantes.",
      "actitudinal": "Sensibilización por el autocuidado a través de la CFE.\nValoración de la inclusión y equidad en los juegos, promoviendo la participación activa de todos los estudiantes.",
      "indicadores": "Relaciona los resultados de su CFE con hábitos de vida saludables.\nAplica correctamente estrategias de adaptación y modificación en juegos, asegurando la participación de todos los estudiantes en diferentes contextos físicos.\nExplica las decisiones de adaptación y modificación utilizadas durante los juegos inclusivos, utiliza un lenguaje claro.",
      "actividades": "Elabora un portafolio de CFE: Documento con prueba inicial, análisis de resultados y plan de mejora personal.\nDiseña un circuito de juegos adaptados al espacio del patio o gimnasio, ajustando las reglas, materiales y distancias según las capacidades de los participantes.\nPresenta un informe oral o escrito sobre los ajustes realizados en los juegos, justifica las modificaciones con base en las necesidades de los participantes y utiliza vocabulario preciso.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Roles",
      "conceptual": "De Liderazgo.\nGestión.",
      "procedimental": "Comprensión de los diferentes roles que los individuos pueden asumir en actividades grupales, reconociendo sus responsabilidades, derechos y aportes en el contexto social y educativo.\nAplicación de roles asignados en actividades grupales, organizando tareas y colaborando con los demás para alcanzar objetivos comunes de manera efectiva.\nPlanificación y liderazgo de un evento recreativo inclusivo o juegos cooperativos, para la comunidad.",
      "actitudinal": "Colaboración en la resolución de conflictos y en la toma de decisiones.\nValoración de la importancia de asumir roles con responsabilidad y respeto, reconoce la diversidad de funciones y aportes en la interacción grupal.",
      "indicadores": "Reconoce distintos roles en la realización de actividades artísticas o culturales, mediante la integración de la colaboración y creatividad en el grupo.\nDiseño de un plan recreativo inclusivo que integra diversas habilidades motrices y gestiona su ejecución mediante un liderazgo asertivo y mediación efectiva.\nDemuestra habilidades de cooperación, empatía y responsabilidad al asumir y respetar su rol dentro de un grupo en la resolución de tareas colectivas.",
      "actividades": "Participa en la organización y ejecución de una obra de teatro o presentación artística, asignando roles específicos a cada estudiante.\nRealiza un juego de roles mediante la simulación de situaciones de la vida cotidiana o escolar.\nElabora un plan recreativo que incluya al menos tres juegos o actividades físicas adaptadas para distintos niveles de habilidad motriz.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Fisiología e higiene para la salud y la actividad física",
    "objetivos": "Analiza los mecanismos fisiológicos de adaptación del cuerpo al ejercicio, en el contexto de los sistemas cardiorrespiratorio y neuromuscular, para diseñar estrategias que optimicen el rendimiento físico y prevengan enfermedades no transmisibles.\nElabora planes personalizados de higiene y cuidado físico, mediante la integración de pautas avanzadas de nutrición, hidratación, descanso y manejo del estrés, para gestionar de manera autónoma la salud integral según el estilo de vida de cada estudiante.\nEvalúa los riesgos asociados a diferentes prácticas corporales, mediante la aplicación de técnicas de calentamiento, vuelta a la calma y procedimientos básicos de primeros auxilios, para promover el autocuidado y garantizar la seguridad propia y de los demás.",
    "temas": [
     {
      "tema": "Fisiología del Esfuerzo",
      "conceptual": "Mecanismos de adaptación de los sistemas.\nCardiorrespiratorio.\nNeuromuscular.\nLa actividad física regular.",
      "procedimental": "Precisión en la toma y registro de la frecuencia cardíaca (en reposo, máximo y de recuperación) para determinar la intensidad del ejercicio.\nAplicación de los mecanismos de adaptación de los sistemas cardiorrespiratorio y neuromuscular en programas de actividad física regular para optimizar el rendimiento y la salud.\nComprensión de los efectos fisiológicos del esfuerzo físico sobre los sistemas cardiorrespiratorio y neuromuscular, y del impacto de la actividad física regular en el bienestar integral.\nImplementación de programas de actividad física regular que optimicen los mecanismos de adaptación cardiorrespiratoria y neuromuscular, considerando las necesidades individuales de los participantes.\nAnálisis de los mecanismos de adaptación de los sistemas cardiorrespiratorio y neuromuscular ante distintos tipos de esfuerzo físico, evaluando su efecto en el rendimiento y la salud.",
      "actitudinal": "Valoración de la importancia de la prevención (calentamiento, hidratación, técnica) para evitar lesiones a corto y largo plazo.\nMuestra interés por la práctica regular de actividad física como herramienta para la salud integral, la mejora del rendimiento físico y el desarrollo de hábitos responsables.\nMuestra interés hacia la práctica física regular, se reconoce la diversidad de capacidades y condiciones fisiológicas de los compañeros.",
      "indicadores": "Explica con detalle las adaptaciones fisiológicas del cuerpo a distintos tipos de esfuerzo: aeróbico vs. anaeróbico.\nAplica cuidadosamente los conocimientos sobre la fisiología del esfuerzo para diseñar propuestas creativas de actividades físicas.\nAnaliza cómo la actividad física regular influye en la salud física y emocional, y demuestra actitudes de respeto y motivación hacia la práctica constante.\nDiseña propuestas de actividad física que integren conocimientos sobre adaptación cardiorrespiratoria y neuromuscular, en un contexto que atienda la diversidad cultural y corporal de los participantes.\nReflexiona sobre el impacto de la actividad física regular en la salud y bienestar propio y de los demás, demuestra empatía y consideración por las capacidades individuales.",
      "actividades": "Práctica de toma de frecuencia cardíaca y cálculo de zonas de entrenamiento, con registro en bitácora.\nElabora una secuencia de expresión corporal o danza que refleje los efectos del esfuerzo físico sobre el cuerpo, incorpora movimientos que representen adaptaciones cardiorrespiratorias y neuromusculares.\nExpone un plan personal de actividad física semanal y argumenta cómo el plan promueve la adaptación fisiológica, la salud integral y el bienestar emocional, así como la autoeficacia y la responsabilidad personal.\nCrea una secuencia de movimiento o rutina física inspirada en danzas tradicionales o expresiones culturales locales, donde se aplican los principios de adaptación fisiológica de manera segura y eficiente.\nExpone en equipo un informe sobre los beneficios de la actividad física regular para la salud cardiorrespiratoria y neuromuscular, e incluye propuestas para apoyar a compañeros con diferentes niveles de condición física.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Sistemas que intervienen durante la actividad física",
      "conceptual": "Aeróbica.\nAnaeróbica.\nAplicación práctica.",
      "procedimental": "Elaboración de un plan de calentamiento específico y una rutina de vuelta a la calma de acuerdo con la actividad principal y los objetivos.\nAplicación de los sistemas energéticos aeróbico y anaeróbico en ejercicios y rutinas físicas específicas, considerando su influencia en el rendimiento y la adaptación del cuerpo.\nComprensión de las características, diferencias y funciones de los sistemas aeróbico y anaeróbico en la actividad física.",
      "actitudinal": "Disponibilidad para asistir a compañeros en caso de accidente o malestar físico, a partir de los protocolos de seguridad.\nValoración de la importancia del conocimiento de los sistemas energéticos para la práctica segura, eficiente y responsable de la actividad física.",
      "indicadores": "Diseña un plan de higiene integral, que incluye nutrición, sueño y actividades físicas que se ajusta a sus necesidades y estilo de vida.\nAplica los sistemas energéticos aeróbico y anaeróbico en la creación de rutinas de movimiento que integren expresiones culturales o artísticas.\nAnaliza cómo la selección adecuada de sistemas energéticos influye en el bienestar físico y emocional.",
      "actividades": "Entrega de un diario nutricional y un plan que proponga mejoras de higiene: sueño, nutrición, manejo de estrés, etc., con justificación fisiológica.\nDiseña una coreografía o secuencia de movimiento que combine ejercicios aeróbicos y anaeróbicos, con la incorporación de elementos musicales y culturales de la región.\nExpone en equipo un caso práctico en el que se comparen los efectos del ejercicio aeróbico y anaeróbico sobre la energía.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Higiene Integral",
      "conceptual": "Profundización en la pirámide nutricional.\nImportancia de macronutrientes y micronutrientes para el rendimiento y la recuperación.\nImpacto del descanso, el sueño y el manejo del estrés en la salud hormonal y física.",
      "procedimental": "Análisis crítico de la propia dieta e identificación de necesidades de ajuste nutricional e hidratación.\nInterpretación de la pirámide nutricional, el papel de los macronutrientes y micronutrientes, y la influencia del descanso y manejo del estrés en la salud hormonal y física.\nImplementación de hábitos de alimentación equilibrada, planificación de descanso adecuado y estrategias de manejo del estrés para mejorar el rendimiento físico y la recuperación.",
      "actitudinal": "Adopción de una actitud crítica y responsable frente a modas dietéticas y el consumo de suplementos sin supervisión.\nValoración de la higiene integral como práctica fundamental para la salud, el rendimiento físico y el bienestar emocional.",
      "indicadores": "Evalúa la propia dieta e identifica de manera fundamentada los ajustes necesarios en alimentación e hidratación para mejorar el rendimiento físico y la salud integral.\nAnaliza y aplica los principios de la pirámide nutricional y la importancia de los nutrientes, incorporando prácticas culturales y artísticas en la preparación de alimentos saludables.\nEvalúa la relación entre el descanso, el sueño y el manejo del estrés con la salud física y hormonal, proponiendo estrategias personales para mejorar el bienestar integral.",
      "actividades": "Elabora un registro detallado de la alimentación y consumo de líquidos durante una semana, analiza los resultados con base en la pirámide nutricional y los requerimientos personales, y presenta un plan de ajustes nutricionales e hidratación que optimice el bienestar físico.\nElabora un mural o afiche ilustrativo que represente una dieta equilibrada basada en la pirámide nutricional, donde integre elementos culturales locales y técnicas artísticas, para ser presentado a la clase.\nDiseña un plan de hábitos diarios que incluya rutinas de sueño, descanso y manejo del estrés, y expone ante sus compañeros cómo estas prácticas contribuyen a la salud física y emocional.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Seguridad y Prevención",
      "conceptual": "Clasificación de lesiones deportivas comunes.\nAgudas.\nCrónicas.\nProtocolo RICE.\nVendaje.\nReposo.\nHielo.\nCompresión.\nElevación.\nPrimeros auxilios básicos para lesiones menores.",
      "procedimental": "Protocolo de Emergencia:\nSimulación de aplicación del protocolo RICE y de manejo de emergencias básicas (deshidratación, calambres).\nComprensión de la clasificación de lesiones deportivas (agudas y crónicas), los protocolos de atención inmediata (RICE: reposo, hielo, compresión, elevación, vendaje) y los primeros auxilios básicos para lesiones menores.\nAplicación de protocolos de primeros auxilios y RICE en la atención de lesiones deportivas comunes, considerando la naturaleza de la lesión y la prevención de complicaciones.",
      "actitudinal": "Reconocimiento de la seguridad, prevención y tratamiento de lesiones para el bienestar durante la actividad física.\nValoración de la seguridad personal y de los demás durante la práctica deportiva, promoviendo la prevención de lesiones y la responsabilidad en la atención de emergencias.",
      "indicadores": "Demuestra la aplicación correcta del protocolo RICE y de las técnicas de calentamiento específicas para una actividad física.\nAplica correctamente los protocolos de RICE y primeros auxilios en situaciones simuladas de lesiones deportivas, integra elementos visuales o creativos para representar los procedimientos.\nDemuestra responsabilidad, empatía y autocontrol en la atención de lesiones deportivas menores durante prácticas simuladas o reales.",
      "actividades": "Presentación de un estudio de caso sobre una lesión deportiva común, explicando su mecanismo, prevención y aplicación del protocolo RICE.\nElabora un mural o póster artístico que represente los pasos del protocolo RICE y primeros auxilios básicos para diferentes lesiones y se explica su importancia ante la clase.\nExpone en parejas un caso de lesión deportiva simulada, donde se describa cómo aplicarían los primeros auxilios y cómo manejarían la situación para apoyar al compañero de forma segura y emocionalmente adecuada.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Educación corporal y del movimiento",
    "objetivos": "Analizar la relación entre los hábitos posturales cotidianos y las posibles desviaciones corporales (escoliosis, cifosis, lordosis), mediante la aplicación de principios de ergonomía en el diseño y ejecución de rutinas de ejercicios correctivos y compensatorios, con la finalidad de favorecer la salud postural a largo plazo.\nAplicar técnicas de control corporal, respiración consciente y relajación profunda, en contextos de actividad física o situaciones de estrés escolar, con la finalidad de aumentar la conciencia corporal, gestionar emociones y mejorar la concentración.\nCrear secuencias de movimientos complejos (gimnásticas o expresivas) que integren equilibrio, ritmo y expresión de ideas o emociones, en actividades de lenguaje corporal o expresión artística, con la finalidad de comunicar ideas y emociones mediante el movimiento.",
    "temas": [
     {
      "tema": "Esquema Corporal y Postura Avanzada",
      "conceptual": "Análisis de las principales desviaciones posturales.\nEscoliosis.\nCifosis.\nLordosis.\nRelación con los hábitos cotidianos (uso de mochilas, pantallas).\nConcepto de Ergonomía Corporal.\nAplicación en el aula y el trabajo.",
      "procedimental": "Ejecución de ejercicios específicos de corrección postural y fortalecimiento del core (zona media) para compensar desequilibrios.\nAplicación de técnicas de control respiratorio para la concentración y la reducción del estrés.\nAnálisis de las principales desviaciones posturales (escoliosis, cifosis, lordosis) y su relación con hábitos cotidianos como el uso de mochilas y pantallas, identificando factores de riesgo y estrategias de prevención.",
      "actitudinal": "Reconocimiento de la importancia de la salud postural para el bienestar a largo plazo, más allá de la apariencia física.\nAceptación de la propia imagen corporal y de la de los demás, a partir de la comprensión de la diversidad corporal.\nConcentración durante las prácticas de relajación y conciencia corporal.",
      "indicadores": "Identifica las desviaciones posturales comunes y propone rutinas de ejercicios para su prevención o mejora.\nAplicación de técnicas de respiración profunda para regular su estado de ánimo antes y después del esfuerzo físico.\nAnaliza las desviaciones posturales presentes en situaciones cotidianas y propone medidas correctivas o preventivas basadas en la relación entre hábitos diarios y postura corporal.",
      "actividades": "Elabora un informe sobre el propio esquema y hábitos posturales, a partir de un plan de mejora ergonómica para su entorno de estudio.\nObserva de forma guiada la aplicación de una técnica de relajación (escaneo corporal) y autoevaluación de sus efectos.\nElabora un informe visual mediante infografía o cartel que describa las desviaciones posturales más comunes, sus causas relacionadas con hábitos diarios y estrategias de prevención.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Conciencia y Expresión",
      "conceptual": "El cuerpo como medio de comunicación emocional (lenguaje no verbal).\nBases de las técnicas de relajación profunda y respiración consciente (mindfulness corporal).",
      "procedimental": "Implementación de secuencias de movimiento complejas que integren elementos gimnásticos, expresivos y de equilibrio, respetando la coherencia temática y la fluidez en la ejecución corporal.\nAnálisis de la ejecución de movimientos complejos para identificar fortalezas, debilidades y oportunidades de mejora en coordinación, equilibrio y expresión corporal.\nIntegración de técnicas de comunicación corporal y relajación profunda, a partir de la aplicación del lenguaje no verbal y la respiración consciente.",
      "actitudinal": "Valoración y respeto por la expresión cultural y personal, donde se muestre entusiasmo al practicar diferentes expresiones culturales y ritmos.\nMuestra interés por la expresión emocional a través del cuerpo y la práctica consciente de técnicas de relajación.",
      "indicadores": "Aplica correctamente elementos gimnásticos, expresivos y de equilibrio en la creación y ejecución de una secuencia de movimiento coherente y fluida.\nPropone ajustes a la secuencia de movimiento basada en la identificación de aspectos de coordinación, equilibrio y expresión corporal que requieren mejora.\nIntegra la comunicación no verbal y técnicas de respiración consciente para expresar emociones de manera efectiva y reflexionar sobre su impacto en el bienestar personal y grupal.",
      "actividades": "Crea una coreografía temática que integre movimientos gimnásticos, expresivos y de equilibrio, utilizando música o elementos culturales, y presenta la secuencia a sus compañeros.\nExpone un informe grupal para evaluar la ejecución de la coreografía, destacar fortalezas y proponer mejoras, para promover la retroalimentación respetuosa y la colaboración entre compañeros.\nCrea una presentación corporal en la que combine posturas, gestos y respiración consciente para expresar una emoción específica, y explica ante el grupo cómo estas técnicas contribuyen al bienestar físico y emocional.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Expresión corporal a través de diferentes ritmos musicales",
      "conceptual": "Salsa.\nMerengue.\nBachata.\nHip Hop.\nVals.\nOtros ritmos.",
      "procedimental": "Ejecución de movimientos rítmicos mediante secuencias básicas de pasos y figuras coreográficas de los ritmos propuestos, respetando la coordinación, el tempo y la musicalidad.\nAdaptación de la expresión corporal de los movimientos rítmicos a variaciones de velocidad, intensidad y carácter de la música, ajusta la ejecución a diferentes estilos y dinámicas musicales.\nIntegración de técnicas de lenguaje corporal y expresión emocional con técnicas de relajación profunda y respiración consciente, para generar secuencias de comunicación no verbal que reflejen estados emocionales y bienestar físico.",
      "actitudinal": "Valoración de la expresión emocional a través del cuerpo y de la práctica de técnicas de relajación y respiración consciente como herramientas para la gestión del bienestar personal y la empatía hacia los demás.\nSensibilidad hacia las emociones propias y ajenas, reconociendo la importancia del lenguaje no verbal y las técnicas de relajación para mejorar la comunicación interpersonal y la gestión emocional.",
      "indicadores": "Ejecuta correctamente secuencias básicas de pasos y figuras coreográficas siguiendo el ritmo, la coordinación y la musicalidad de la música propuesta.\nAdapta la expresión corporal de la secuencia coreográfica a cambios en velocidad, intensidad y carácter de la música, mediante la coherencia y fluidez del movimiento.\nSintetiza estrategias de comunicación emocional no verbal y técnicas de relajación, aplicándolas en actividades que demuestren control corporal, conciencia emocional y respeto hacia las emociones propias y ajenas.",
      "actividades": "Presenta una secuencia de pasos básicos de un ritmo asignado (ej. salsa, hip-hop o danza folclórica), destaca la precisión en la coordinación y la relación con la música.\nExpone en grupo la misma secuencia coreográfica, modifica la velocidad, intensidad y carácter de la música, y reflexiona sobre cómo estos cambios afectan la expresión y la comunicación con los compañeros.\nCrea una secuencia de movimientos o una breve dramatización que combine lenguaje corporal expresivo y técnicas de respiración consciente, y presenta la propuesta al grupo y explica la intención emocional y los efectos en el bienestar personal.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Bailes y danzas folclóricas",
    "objetivos": "Analizar el origen, significado y evolución de las danzas y bailes folklóricos regionales de mayor complejidad dentro del patrimonio nacional, con la finalidad de comprender su valor histórico y cultural.\nEjecutar coreografías folklóricas complejas con precisión, ritmo y fluidez con la finalidad de expresar auténticamente el sentimiento de la danza.\nValorar la importancia de las danzas y bailes folklóricos como manifestación de identidad cultural, a partir de proyectos o eventos escolares y comunitarios que promuevan su preservación y enriquecimiento, con la finalidad de fomentar el sentido de pertenencia y la participación activa en la vida cultural de la comunidad.",
    "temas": [
     {
      "tema": "Origen, evolución e influencia de las danzas folklóricas regionales más complejas",
      "conceptual": "La Danza del Gran Diablo.\nZaracunde.\nBullerengue.\nCongo.\nOtras, según el enfoque regional, en contraste con la pollera básica.",
      "procedimental": "Ejecución avanzada y dominio técnico de los pasos, figuras y desplazamientos de las danzas complejas seleccionadas (giros, zapateos y manejo de implementos con precisión).\nAplicación de la expresión corporal y facial para transmitir el sentimiento o la narrativa de la danza.\nSíntesis de la información sobre el origen, evolución e influencia de danzas folklóricas regionales complejas (Danza del Gran Diablo, Zaracunde, Bullerengue, Congo y otras) en contraste con la pollera básica, integrando aspectos históricos, culturales y expresivos.",
      "actitudinal": "Participación en la práctica continua para alcanzar la precisión técnica y la sincronización grupal.\nValoración del patrimonio cultural y la diversidad regional de las danzas folklóricas, reconociendo su importancia en la identidad cultural y el respeto por las tradiciones.",
      "indicadores": "Ejecuta la coreografía grupal con un alto nivel de precisión técnica, sincronización y expresión.\nAplica de manera efectiva la expresión corporal y facial para comunicar emociones, sentimientos o la narrativa de la danza durante la ejecución de una secuencia coreográfica.\nSintetiza información sobre las danzas folklóricas regionales complejas, identificando sus características, evolución histórica e influencia cultural, y comunica su relevancia comparativa con la pollera básica.",
      "actividades": "Evaluación de la ejecución grupal de la danza compleja, a partir de la técnica, el ritmo, la expresión y la sincronización.\nCrea una breve coreografía individual o en pareja que refleje una historia o emoción específica, utiliza movimientos corporales y expresiones faciales, y presenta la interpretación al grupo.\nElabora un recurso multimedia o mural comparativo que muestre las características, origen y evolución de las danzas regionales más complejas y su contraste con la pollera básica.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Clasificación de los elementos musicales",
      "conceptual": "Instrumentación y ritmo.\nVestuario (simbolismo de la indumentaria).\nEscenografía asociada al baile.",
      "procedimental": "Identificación de los elementos musicales (instrumentación, ritmo), vestuario y escenografía asociados a distintos bailes folclóricos y su simbolismo.\nImplementación de los elementos musicales y escenográficos en la preparación de una presentación folclórica, se integra descripción oral y escrita de su función y significado.\nInterpretación de la relación entre los elementos musicales, vestuario y escenografía y la expresión de emociones y valores culturales en los bailes.",
      "actitudinal": "Actitud de aprecio y reconocimiento hacia las distintas manifestaciones folclóricas como patrimonio cultural y símbolo de identidad nacional.\nCompromiso con la conservación y promoción de las tradiciones folclóricas, demuestra respeto por las diferencias culturales y el legado histórico de la comunidad.",
      "indicadores": "Identifica correctamente los elementos musicales, vestuario y escenografía en diferentes manifestaciones de baile.\nAplica los elementos musicales, vestuario y escenografía en la presentación de un baile folclórico.\nAnaliza la influencia de los elementos musicales, vestuario y escenografía en la expresión de emociones y valores culturales.",
      "actividades": "Clasifica diferentes bailes folclóricos panameños según instrumentación, ritmo, vestuario y escenografía y lo presenta en un mural en Canva.\nElabora un guion descriptivo y una presentación oral sobre un baile folclórico asignado, donde detalla instrumentación, ritmo, vestuario y escenografía.\nExpone en equipo un análisis crítico de un baile folclórico, donde señala cómo la instrumentación, ritmo, vestuario y escenografía comunican emociones y fomentan la cooperación y el respeto entre participantes.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Análisis del significado ritual, histórico y social de la danza en la identidad panameña",
      "conceptual": "Análisis del significado ritual, histórico y social de la danza en la identidad panameña.",
      "procedimental": "Reconocimiento de los elementos rituales, históricos y sociales presentes en distintas danzas panameñas y su relación con la identidad cultural del país.\nAplicación de los conocimientos sobre danzas panameñas en la elaboración de material explicativo que comunique su significado histórico, ritual y social a distintos públicos.\nSíntesis de los aspectos rituales, históricos y sociales de las danzas panameñas para proponer una actividad cultural que integre la identidad nacional y la participación estudiantil.",
      "actitudinal": "Sensibilización por el sentido de pertenencia y orgullo por las tradiciones folklóricas de Panamá.\nValoración de la danza panameña como expresión cultural que fortalece la identidad nacional, promueve el respeto, apreciación y compromiso con la preservación de las tradiciones locales.",
      "indicadores": "Identifica correctamente los elementos rituales, históricos y sociales presentes en las danzas panameñas y explica su vínculo con la identidad cultural.\nAplica la información sobre la danza panameña para crear recursos que expliquen su significado histórico, ritual y social de manera clara y coherente.\nSintetiza los elementos culturales de las danzas panameñas y propone una actividad que refleje la identidad nacional y fomente la participación colectiva.",
      "actividades": "Organiza un foro comunitario o en clase donde los estudiantes presenten y comparen danzas panameñas, destaca su significado social y promueve el respeto y la valoración de la diversidad cultural.\nElabora un folleto, cartel o presentación digital que describa las danzas panameñas, utiliza un lenguaje adecuado para distintos públicos y demuestra dominio de la expresión escrita y visual.\nDiseña y presenta una actividad cultural (como una muestra o representación de danza) que promueva la cooperación, la empatía y la valoración de la diversidad cultural entre los estudiantes.",
      "obj": [
       0,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 5. Educación deportiva",
    "objetivos": "Analizar sistemas de juego, estrategias tácticas avanzadas y el reglamento oficial de deportes colectivos populares en Panamá (fútbol, baloncesto o voleibol), aplicándolos en situaciones de alta competencia, con la finalidad de optimizar la toma de decisiones y el rendimiento del equipo.\nAsumir roles de liderazgo, arbitraje y gestión en la organización de eventos o torneos deportivos escolares, a partir de los principios de juego limpio, inclusión y respeto a la diversidad, con la finalidad de demostrar autonomía en la resolución de conflictos deportivos.\nValorar la función del deporte y la educación física en el contexto social panameño (por ejemplo, impacto de atletas nacionales, uso de infraestructura pública o prevención del sedentarismo), mediante su aporte al desarrollo comunitario, con la finalidad de fomentar la práctica deportiva y mejorar la calidad de vida.",
    "temas": [
     {
      "tema": "Sistemas de juego en los deportes colectivos",
      "conceptual": "Fútbol.\nBaloncesto.\nBalonmano.\nVolibol.\nOtros que se puedan enseñar de acuerdo a la infraestructura, materiales y espacio escolar.",
      "procedimental": "Identificación de los sistemas de juego y posiciones en deportes colectivos como fútbol, baloncesto, balonmano, voleibol y otros adaptados al contexto escolar.\nImplementación de los sistemas de juego en ejercicios y partidos de deportes colectivos, aplicando reglas, roles y estrategias según la disciplina y el espacio disponible.\nExamen de la eficacia de distintos sistemas de juego durante la práctica deportiva, evalúa fortalezas, debilidades y oportunidades de mejora en el desempeño colectivo.",
      "actitudinal": "Adopción constante de los principios del Juego Limpio y la ética deportiva.\nValoración de la cooperación, la responsabilidad y el respeto hacia compañeros y adversarios durante la práctica de deportes colectivos.",
      "indicadores": "Identifica correctamente los sistemas de juego y posiciones en diferentes deportes colectivos y coordina roles con los compañeros durante la práctica.\nExplica las reglas, roles y estrategias de un sistema de juego seleccionado, utiliza un vocabulario técnico adecuado y comunicándose claramente con los compañeros.\nAnaliza la eficacia de los sistemas de juego y propone ajustes que toman en cuenta la cooperación, la motivación y la resolución de conflictos dentro del equipo.",
      "actividades": "Organiza equipos y asigna posiciones a cada jugador según el sistema de juego correspondiente, coordina estrategias de forma colaborativa para un mini-torneo escolar.\nRedacta y presenta un plan de juego para un partido de voleibol o baloncesto, describe posiciones, movimientos y estrategias, y explica oralmente las instrucciones al equipo antes de la práctica.\nEvalúa un partido simulado de balonmano, registra observaciones sobre la coordinación y comunicación del equipo, y propone mejoras para optimizar la ejecución y el trabajo grupal.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Conceptos tácticos básicos",
      "conceptual": "De ataque.\nDe defensa.\nLectura del juego.\nOtros de acuerdo al nivel de captación de los estudiantes.",
      "procedimental": "Ejecución de transiciones ataque-defensa rápidas y efectivas, demostrando lectura del juego para anticipar acciones del rival.",
      "actitudinal": "Adopción de los conceptos del juego.",
      "indicadores": "Puede aplicar conceptos básicos de táctica y estrategias.",
      "actividades": "Evaluación sobre los principios básicos de juego según el deporte.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Deportes Individuales",
      "conceptual": "Atletismo.\nEventos de pista.\nEventos de campo.\nFundamentos técnicos del atletismo (carrera, salto, lanzamiento).\nOtros deportes individuales.\nTenis y bádminton.\nNatación.\nGimnasia.\nOtros que se puedan enseñar de acuerdo al espacio, materiales e infraestructuras del colegio.",
      "procedimental": "Identificación de los fundamentos técnicos de los eventos de pista y campo del atletismo y de otros deportes individuales, considera normas básicas y aspectos de seguridad.\nImplementación de técnicas básicas en atletismo, tenis, bádminton, natación y gimnasia, aplicando instrucciones, reglas y estrategias comunicadas por el docente.\nAnálisis de la propia ejecución y la de los compañeros en deportes individuales, identifica fortalezas, debilidades y oportunidades de mejora en coordinación, precisión y control técnico.",
      "actitudinal": "Asume roles de liderazgo (capitán, árbitro, organizador) con responsabilidad, promueve la cooperación y el apoyo mutuo dentro del juego en equipo o individual.\nValoración de la práctica de deportes individuales como medio para el desarrollo físico, la disciplina personal, la cooperación y la mejora continua de habilidades motrices.",
      "indicadores": "Identifica correctamente los fundamentos técnicos de los deportes individuales y explica las normas básicas de seguridad en coordinación con sus compañeros.\nAplica correctamente las técnicas básicas de los deportes individuales siguiendo instrucciones y describe de manera oral o escrita los movimientos y estrategias.\nAnaliza de manera reflexiva su desempeño y el de sus compañeros, propone mejoras concretas y reconoce los logros de los demás.",
      "actividades": "Realiza un mapa conceptual en equipo que relacione los fundamentos técnicos de cada deporte individual y sus normas de seguridad, comparte y discute los hallazgos con los compañeros para fomentar la colaboración.\nExpone un manual de técnicas básicas de un deporte individual seleccionado, incluye ilustraciones y descripciones precisas, utiliza vocabulario técnico adecuado para comunicar los pasos y reglas a sus compañeros.\nElabora un registro de observación individual y grupal durante la práctica deportiva, identifica fortalezas y aspectos a mejorar, y realiza un debate en grupo que fomenta la empatía, la escucha activa y el respeto hacia los demás.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Reglamentación y Arbitraje",
      "conceptual": "Profundización en las reglas oficiales de al menos dos deportes populares.\nUno de invasión.\nUno de cancha dividida o red.\nDos deportes individuales.\nConocimiento de la señalización y funciones del árbitro principal y asistentes.",
      "procedimental": "Implementación de las reglas oficiales y la señalización de al menos dos deportes (colectivo e individual) en la función de árbitro principal o asistente.\nEvaluación de situaciones de juego para tomar decisiones correctas y garantizar el cumplimiento de las normas durante encuentros deportivos simulados o reales.",
      "actitudinal": "Reconocimiento de la importancia de la objetividad y el respeto a las normas al desempeñar el rol de árbitro.\nCompromiso con la correcta aplicación de las reglas y la resolución justa de conflictos durante la actividad deportiva.",
      "indicadores": "Aplica correctamente las reglas y señalización de dos deportes, demuestra imparcialidad y respeto durante los encuentros deportivos.\nEvalúa situaciones de juego y toma decisiones justas, evidencia responsabilidad y conocimiento de las normas oficiales.",
      "actividades": "Desempeña el rol de árbitro principal o asistente en un encuentro simulado de dos deportes seleccionados, registra decisiones y justificaciones para asegurar la correcta aplicación de las reglas.\nElabora un informe que describa las situaciones de juego observadas, las decisiones tomadas y su justificación basada en las reglas, reflexiona sobre la imparcialidad y la responsabilidad en la función de árbitro.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Gestión Deportiva",
      "conceptual": "Roles de organización.\nElaboración de accesorios.\nLogística y promoción.\nPrincipios del Juego Limpio y la ética deportiva.",
      "procedimental": "Diseño de un plan de organización para un mini-torneo, considera montaje, logística y materiales necesarios para su desarrollo.\nImplementación de estrategias para la promoción y desarrollo del mini-torneo, asegura la correcta asignación de tareas y coordinación de recursos.",
      "actitudinal": "Valoración del trabajo colaborativo y la responsabilidad en la organización de actividades deportivas o recreativas.\nCompromiso con la eficacia y la calidad en la planificación y ejecución de eventos deportivos.",
      "indicadores": "Diseña un plan de organización completo para un mini-torneo, incluye montaje, logística y materiales, con criterios de funcionalidad y eficiencia.\nImplementa estrategias de promoción y coordinación de tareas en un mini-torneo, garantiza la participación efectiva de los involucrados y el logro de los objetivos.",
      "actividades": "Elabora un plan escrito del mini-torneo que detalle montaje, logística y materiales, y lo presenta al grupo para recibir retroalimentación y mejoras.\nOrganiza y ejecuta la promoción del mini-torneo, utiliza recursos disponibles (carteles, anuncios, redes escolares) y coordina las tareas del equipo para garantizar el desarrollo exitoso del evento.",
      "obj": [
       1
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Educación Física",
  "grado": "10°",
  "horas": "2",
  "bachiller": "Ciencias",
  "programa": "Educación Física 10° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Aprender a aprender",
   "Autonomía e iniciativa personal"
  ],
  "areas": [
   {
    "area": "Área 1. Recreación y vida al aire libre",
    "objetivos": "Compara tipos de campamento escolar para seleccionar el más adecuado al planificar salidas recreativas durante excursiones organizadas por la escuela.\nElige distintas técnicas de ubicación para orientarse con precisión durante recorridos en entornos naturales cercanos.\nEstablece prácticas seguras y responsables para preservar el ambiente al participar en actividades recreativas al aire libre.\nElabora un plan de excursión que incluya los elementos básicos de primeros auxilios, con el fin de guiar de manera segura y organizada una salida educativa.",
    "temas": [
     {
      "tema": "Excursiones",
      "conceptual": "Definición.\nOrganización.\nProgramación.\nCondiciones higiénicas.\nEducación Ambiental.",
      "procedimental": "Organización de excursiones escolares con criterios higiénicos y ambientales.",
      "actitudinal": "Valoración de la importancia de las excursiones como medio de educación ambiental.",
      "indicadores": "Describe los pasos básicos de organización, programación y condiciones higiénicas de una excursión mediante la elaboración de un esquema.",
      "actividades": "Organizar una micro-simulación de planificación de un campamento (roles: coordinador, logístico, seguridad y recreación).",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "Campamentos",
      "conceptual": "Definición.\nTipos de campamentos.\nOrganización.\nProgramación.\nCondiciones higiénicas.",
      "procedimental": "Elaboración de cronogramas para campamentos escolares según tipos y objetivos.",
      "actitudinal": "Compromiso con la planificación responsable de actividades de campamento.",
      "indicadores": "Organiza un plan básico de campamento escolar, aplicando normas higiénicas y ambientales en contextos simulados o reales.",
      "actividades": "Proyecto grupal: Diseñar un plan de campamento escolar que especifique tipo de campamento, cronograma de actividades, condiciones higiénicas y ambientales.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Carreras de orientación",
      "conceptual": "Definición.\nBrújula.\nSombra.\nMapas.",
      "procedimental": "Interpretación de mapas y uso de brújula para la localización en carreras de orientación.",
      "actitudinal": "Interés por la aplicación de técnicas básicas de orientación en el entorno natural.",
      "indicadores": "Identifica técnicas básicas de orientación utilizando mapas, brújula o referencias naturales en prácticas escolares.",
      "actividades": "Práctica de orientación en el patio escolar aplicando sombra, brújula y puntos de referencia.\nJuego grupal de búsqueda de puntos marcados mediante pistas de orientación.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Primeros auxilios",
      "conceptual": "Importancia.\nComponentes del botiquín.",
      "procedimental": "Identificación de componentes del botiquín básico para atención de emergencias menores.",
      "actitudinal": "Conciencia de la importancia de contar con un botiquín en actividades al aire libre.",
      "indicadores": "Nombra los componentes básicos de un botiquín escolar y los integra en una propuesta sencilla de excursión en el aula.",
      "actividades": "Construcción colaborativa de un botiquín escolar explicando el uso de cada elemento.\nDiseño de un cartel o infografía con pasos básicos de atención en emergencias menores.",
      "obj": [
       3
      ]
     }
    ]
   },
   {
    "area": "Área 2. Fisiología e higiene para la salud y la actividad física",
    "objetivos": "Compara las respuestas del sistema cardiovascular, respiratorio y nervioso para comprender cómo responde el organismo al hacer ejercicio durante actividades físicas dirigidas.\nEvalúa la relación entre alimentación, metabolismo y actividad física para optimizar su rendimiento personal en clases prácticas.\nRecomienda hábitos saludables antes y después del ejercicio para cuidar su cuerpo de lesiones y fatiga en la práctica de actividades físicas, deportivas y recreativas.",
    "temas": [
     {
      "tema": "Capacidades físicas",
      "conceptual": "Definición.\nPruebas de aptitud física.\nCondicionales.\nCoordinativas.",
      "procedimental": "Aplicación de pruebas de capacidades físicas condicionales y coordinativas.",
      "actitudinal": "Interés por la mejora personal de las capacidades físicas básicas a través de las actividades físicas.",
      "indicadores": "Identifica las capacidades físicas (condicionales y coordinativas) y sus pruebas básicas durante la práctica de actividad física.",
      "actividades": "Elaboración de una ficha donde clasifique ejemplos de capacidades físicas.\nRealización de pruebas físicas simples (salto, carrera corta, equilibrio).",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Sistemas del cuerpo humano y su rol con",
      "conceptual": "Sistemas del cuerpo humano y su rol con.",
      "procedimental": "Contraste de la relación entre los sistemas corporales.",
      "actitudinal": "Valoración de los beneficios de la actividad física para.",
      "indicadores": "Describe las respuestas básicas del sistema cardiovascular.",
      "actividades": "Registro de frecuencia cardíaca y respiración antes y después de un ejercicio.",
      "obj": [
       0
      ]
     },
     {
      "tema": "La actividad física",
      "conceptual": "Conceptos.\nCardiovascular.\nCaminar y otros.\nCardiopulmonar.\nSistema nervioso.\nSistema endocrino.\nBeneficios y riesgos.",
      "procedimental": "Y el rendimiento físico.",
      "actitudinal": "Los sistemas corporales.",
      "indicadores": "Respiratorio y nervioso al participar en una actividad física guiada.",
      "actividades": "Presentación breve en grupo explicando los beneficios y riesgos de ejercitar cada sistema.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Metabolismo, nutrición y actividad física",
      "conceptual": "Conceptos, tipos y función del metabolismo.\nRelación metabolismo-actividad física.\nAportes energéticos.\nRelación nutrición-actividad física.",
      "procedimental": "Descripción de la relación entre nutrición, metabolismo y actividad física.",
      "actitudinal": "Conciencia de la importancia del metabolismo, la nutrición balanceada y actividad física.",
      "indicadores": "Explica la relación entre metabolismo, nutrición y actividad física mediante el análisis de un caso práctico en clase.",
      "actividades": "Elaboración de un menú sencillo que relacione nutrientes y energía para una sesión deportiva.\nMapa conceptual sobre tipos de metabolismo y su relación con el ejercicio.",
      "obj": [
       1
      ]
     },
     {
      "tema": "La relajación técnica",
      "conceptual": "Concepto.\nRespiratoria.\nEmocional.\nMuscular.",
      "procedimental": "Aplicación de técnicas de relajación muscular, respiratoria y emocional post actividad física.",
      "actitudinal": "Interés por la incorporación de ejercicios de relajación para el bienestar físico y mental.",
      "indicadores": "Demuestra técnicas básicas de relajación (respiratoria, emocional y muscular) en ejercicios guiados al cierre de la clase.",
      "actividades": "Ejecución de una rutina de respiración consciente en grupo.\nJuego de roles donde un estudiante guía al grupo en una técnica de relajación.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Desarrollo humano",
      "conceptual": "Cambios hormonales.\nFunción y efecto.",
      "procedimental": "Interpretación de los efectos hormonales en las etapas del desarrollo humano y su influencia en el ejercicio físico.",
      "actitudinal": "Aceptación de los cambios hormonales como parte natural del desarrollo humano.",
      "indicadores": "Identifica los principales cambios hormonales y sus efectos en el desarrollo físico mediante la lectura de un material explicativo.",
      "actividades": "Debate breve sobre cómo los cambios hormonales influyen en el rendimiento físico.\nLínea de tiempo ilustrada de los cambios hormonales en la adolescencia.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Tecnología aplicada a la actividad física",
      "conceptual": "Uso de apps móviles de monitoreo de actividad física básica (por ejemplo: Google Fit, Samsung Health, Adidas Training, otras).",
      "procedimental": "Utilización de tecnologías móviles para el seguimiento y control de la condición física.",
      "actitudinal": "Interés por el uso responsable de apps tecnológicas para mejorar la condición física.",
      "indicadores": "Registra datos básicos de actividad física (frecuencia cardíaca, calorías, tiempo) utilizando una aplicación móvil supervisada en clase.",
      "actividades": "Uso de una app gratuita para monitorear actividad física y presentar captura de resultados.\nGráfico digital sencillo con los datos recolectados durante la práctica.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Educación corporal y del movimiento",
    "objetivos": "Compara ritmos tradicionales y modernos para identificar su efecto en la coordinación y expresión corporal al participar en actividades musicales.\nSelecciona diferentes ritmos en juegos motrices para aplicarlos con mayor control en los desplazamientos.\nElabora secuencias rítmicas con implementos para presentar una composición motriz organizada durante actividades grupales.",
    "temas": [
     {
      "tema": "La educación del ritmo",
      "conceptual": "Concepto y origen.\nEvolución histórica.\nEfectos del ritmo sobre la actividad física.",
      "procedimental": "Evaluación de los efectos del ritmo sobre el rendimiento físico en sesiones escolares.",
      "actitudinal": "Valoración de la influencia del ritmo en la motivación y expresión corporal.",
      "indicadores": "Describe el concepto, origen y efectos del ritmo en la actividad física mediante una exposición breve o ficha comparativa en clase.",
      "actividades": "Exposición grupal sobre el origen y evolución del ritmo con ejemplos musicales.\nPráctica guiada donde los estudiantes experimenten diferentes ritmos y comenten sus efectos en la coordinación.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Enfoques múltiples del ritmo",
      "conceptual": "Habilidades motoras básicas.\nLocomoción.\nManipulación.\nEquilibrio.\nJuegos.\nJuegos competitivos simples.\nActividades físicas con música.",
      "procedimental": "Elaboración de esquemas rítmicos con desplazamientos en actividades grupales.",
      "actitudinal": "Interés por la participación en actividades físicas, musicales y lúdicas.",
      "indicadores": "Demuestra habilidades básicas de locomoción, manipulación y equilibrio a través de juegos motrices con música en clase.",
      "actividades": "Participación en juegos competitivos simples que integren desplazamientos al ritmo de la música.\nVideo corto grabado en clase donde muestre desplazamientos y manipulaciones con música.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Coordinación motriz",
      "conceptual": "Concepto.\nTipos.\nGeneral.\nEspecífica.\nEquilibrio.",
      "procedimental": "Realización de secuencias motrices para fortalecer la coordinación general y específica.",
      "actitudinal": "Interés por el mejoramiento y desarrollo de la coordinación corporal en ambientes colaborativos.",
      "indicadores": "Clasifica los tipos de coordinación (general, específica y equilibrio) en dinámicas prácticas de aula.",
      "actividades": "Ejercicios de coordinación guiados (saltos con aros, juegos de precisión) con retroalimentación del docente.",
      "obj": [
       0,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Bailes y danzas folclóricas",
    "objetivos": "Reconoce las diferencias culturales regionales a través de las danzas folclóricas panameñas durante actividades escolares.\nValora el significado social del baile tradicional para enmarcar su rol en la identidad nacional al representar danzas en clase.\nJustifica el rescate del folclore para mantener viva la tradición en muestras artísticas institucionales.\nElabora una presentación escénica de un baile típico para compartir la riqueza cultural en eventos escolares.",
    "temas": [
     {
      "tema": "El folclore",
      "conceptual": "Definición.\nBailes.\nTamboritos (por región y estilo).\nCumbias (por región y estilo).\nAtravesao (por región y estilo).\nPunto (por región).\nDanzas autóctonas y otros bailes tradicionales.",
      "procedimental": "Comparación de bailes folclóricos panameños según región y estilo para su representación artística.\nEjecuta pasos básicos característicos de las danzas autóctonas y tradicionales en actividades guiadas en clase.",
      "actitudinal": "Muestra interés por el folclore nacional como expresión cultural y símbolo de identidad.\nDemuestra orgullo y compromiso en la preservación de las tradiciones folclóricas al participar en presentaciones y proyectos culturales.",
      "indicadores": "Identifica las características básicas de los bailes folclóricos panameños por región y estilo.\nReconoce las principales danzas autóctonas y bailes tradicionales panameños en actividades dirigidas en clase.",
      "actividades": "Elaboración de una ficha comparativa con región, estilo y características de cada baile.\nEjecución de pasos básicos de un tamborito o cumbia en clase.\nPráctica grupal de movimientos característicos de una danza tradicional.\nPresentación de un mural o afiche con ilustraciones de danzas autóctonas y su procedencia.",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "El folclore material o ergológico",
      "conceptual": "Artesanía.\nIndumentaria.",
      "procedimental": "Selección de vestuario tradicional adecuado para acompañar danzas folclóricas escolares.",
      "actitudinal": "Interés por conservar las tradiciones culturales del folclore panameño.",
      "indicadores": "Describe los elementos del folclore material (artesanía e indumentaria) mediante un registro gráfico y práctico en clase.",
      "actividades": "Elaboración de un portafolio gráfico con imágenes de artesanía e indumentaria.\nPresentación oral en clase de una pieza de artesanía o vestimenta típica (real o en imagen).",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Folclore social",
      "conceptual": "Fiestas y Tradiciones.",
      "procedimental": "Documentación de fiestas y tradiciones locales para contextualizar danzas folclóricas.",
      "actitudinal": "Compromiso con la preservación del folclore social como patrimonio cultural panameño.",
      "indicadores": "Clasifica las principales fiestas y tradiciones folclóricas de Panamá en dinámicas grupales.",
      "actividades": "Dramatización de una fiesta típica en grupo.\nDebate en clase sobre la importancia de las tradiciones para la identidad cultural panameña.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 5. Educación deportiva",
    "objetivos": "Usa sus habilidades técnicas en distintos deportes con el fin de identificar la disciplina en la que obtiene mejor rendimiento en clases.\nEvalúa el cumplimiento del reglamento y la actitud en el juego para mejorar su desempeño en actividades físicas y deportivas en clases.\nDefiende el juego limpio y el respeto entre compañeros para fortalecer el espíritu deportivo durante partidos y torneos escolares.\nDescubre estrategias de juego basadas en su rol para contribuir al trabajo del equipo en clases de deportes colectivos.",
    "temas": [
     {
      "tema": "Las disciplinas deportivas",
      "conceptual": "Definición.\nFútbol.\nBaloncesto.\nBéisbol.\nBéisbol 5.\nVoleibol.\nAjedrez.\nBádminton.\nKorfball.\nTenis.\nTenis de mesa.\nFútsal.\nBalonmano.\nAtletismo (pista / campo).\nGimnasia (básica, artística y rítmica).",
      "procedimental": "Progresión en los fundamentos técnicos básicos en diversas tácticas de las disciplinas deportivas escolares.",
      "actitudinal": "Autocontrol del desarrollo técnico en las disciplinas deportivas a través del esfuerzo y la constancia.",
      "indicadores": "Identifica las características básicas de distintas disciplinas deportivas en prácticas dirigidas en clase.",
      "actividades": "Elaboración de un cuadro comparativo sobre reglas y fundamentos de cada disciplina.\nPráctica rotativa en estaciones para ejecutar movimientos básicos de varias disciplinas.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Otros deportes conocidos",
      "conceptual": "Reglas.\nArbitraje elemental.",
      "procedimental": "Aplicación de reglamentos deportivos y funciones básicas del arbitraje en juegos escolares.",
      "actitudinal": "Valoración del respeto por las reglas, el adversario y la figura arbitral como parte del juego limpio.",
      "indicadores": "Reconoce las reglas elementales de diferentes deportes en dinámicas de juego o actividad deportiva.",
      "actividades": "Actividad deportiva donde se apliquen reglas simples con retroalimentación del docente.",
      "obj": [
       1,
       2,
       3
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Educación Física",
  "grado": "11°",
  "horas": "2",
  "bachiller": "Ciencias",
  "programa": "Educación Física 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Aprender a aprender",
   "Autonomía e iniciativa personal"
  ],
  "areas": [
   {
    "area": "Área 1. Recreación y vida al aire libre",
    "objetivos": "Localiza rutas con herramientas tecnológicas (GPS, coordenadas) para mejorar su orientación espacial durante caminatas de campo con supervisión docente.\nCompara tipos de señalización y refugios temporales para aplicar el más funcional en simulacros de campamento escolar.\nAsume acciones inmediatas ante lesiones y emergencias para actuar con responsabilidad durante ejercicios de primeros auxilios.\nDiseña un campamento sostenible para aplicar criterios ecológicos y de seguridad en jornadas de vida al aire libre organizadas por el centro educativo.",
    "temas": [
     {
      "tema": "Excursiones y campamentos",
      "conceptual": "Construcción de refugios.\nSeñalización.\nPurificación de agua.",
      "procedimental": "Construcción de estructuras provisionales para campamentos escolares.",
      "actitudinal": "Compromiso con la práctica segura y colaborativa en entornos al aire libre.",
      "indicadores": "Identifica las formas básicas de construcción de refugios, señalización y purificación de agua en el marco de una práctica guiada de campamento escolar.",
      "actividades": "Elaborar una lista ilustrada o ficha de registro donde clasifique ejemplos de refugios, señalización y purificación.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Orientación avanzada",
      "conceptual": "Lectura de coordenadas.\nUso de GPS.\nOrientación nocturna.",
      "procedimental": "Interpretación de coordenadas mediante el uso de GPS en contextos naturales.",
      "actitudinal": "Interés por el uso de herramientas tecnológicas en procesos de orientación avanzada.",
      "indicadores": "Reconoce la lectura de coordenadas y el uso inicial del GPS durante ejercicios de orientación dirigidos por el docente.",
      "actividades": "Participar en un ejercicio práctico donde identifique correctamente puntos marcados en el terreno usando coordenadas y GPS.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Primeros auxilios nivel II",
      "conceptual": "Manejo de heridas.\nLesiones.\nFracturas.\nReanimación cardiopulmonar (RCP básica).",
      "procedimental": "Aplicación de técnicas básicas de RCP y atención primaria en emergencias escolares.",
      "actitudinal": "Valoración de la preparación ante emergencias como responsabilidad colectiva.",
      "indicadores": "Describe los pasos básicos para atender heridas, fracturas y realizar RCP en un ejercicio práctico de simulación supervisada.",
      "actividades": "Simulación en la que explique verbalmente y realice las acciones básicas de primeros auxilios y RCP.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Rutas y planificación de campamentos sostenibles",
      "conceptual": "Selección del terreno, trazado con brújula, mapas o GPS.\nEvaluación del nivel de dificultad, señalización y puntos de referencia.\nOrganización del grupo, roles, cronograma y equipamiento esencial.\nGestión de riesgos, primeros auxilios básicos y reflexión post-campamento.",
      "procedimental": "Planificación de rutas y actividades para campamentos sostenibles con criterios ecológicos y de seguridad.",
      "actitudinal": "Conciencia de la importancia de la autogestión y sostenibilidad en actividades al aire libre.",
      "indicadores": "Clasifica los elementos esenciales de la planificación de un campamento (terreno, rutas, roles, equipamiento) mediante un análisis grupal de un caso práctico.",
      "actividades": "Diseñar un esquema o mapa conceptual grupal a partir de un caso planteado por el docente, donde se clasifiquen terreno, rutas, roles y equipamiento.",
      "obj": [
       3
      ]
     }
    ]
   },
   {
    "area": "Área 2. Fisiología e higiene para la salud y la actividad física",
    "objetivos": "Integra los principios del entrenamiento físico para aplicarlos según sus capacidades en sesiones planificadas por el docente.\nEvalúa su progreso físico usando indicadores básicos (FC, IMC, VO2 estimado) para ajustar su rutina con precisión en su programa de actividad física.\nEstima la prevención de lesiones como parte esencial del entrenamiento para mantener la continuidad del esfuerzo físico durante el año escolar.\nDiseña una rutina de ejercicios físicos para alcanzar objetivos personales según sus datos fisiológicos al cierre del trimestre.",
    "temas": [
     {
      "tema": "Capacidades físicas",
      "conceptual": "Entrenamiento de capacidades físicas específicas según deportes.",
      "procedimental": "Aplicación de entrenamientos específicos para el desarrollo de capacidades físicas por disciplina deportiva.",
      "actitudinal": "Constancia en el entrenamiento para la superación personal mediante ejercicios adecuados a cada disciplina deportiva.",
      "indicadores": "Identifica las capacidades físicas específicas presentes en distintas disciplinas deportivas.",
      "actividades": "Elaboración de una ficha comparativa donde clasifique qué capacidad física predomina en cada deporte.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Principios del entrenamiento físico",
      "conceptual": "Individualización.\nSobrecarga.\nContinuidad.\nOtros.",
      "procedimental": "Estructuración de los principios del entrenamiento para la planificación personalizada del ejercicio físico.",
      "actitudinal": "Valoración de los procesos individuales de entrenamiento y progresión física.",
      "indicadores": "Reconoce los principios básicos del entrenamiento físico en rutinas propuestas por el docente.",
      "actividades": "Análisis de un video de entrenamiento y discusión grupal para identificar los principios aplicados.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Prevención de lesiones y recuperación física",
      "conceptual": "Identificación de causas comunes (sobrecarga, mala técnica, falta de calentamiento).\nAplicación de rutinas preventivas: calentamiento, estiramiento y uso correcto del equipo.\nTécnicas de recuperación postejercicio (hidratación, descanso, estiramiento, crioterapia).",
      "procedimental": "Formulación de estrategias de prevención y recuperación física en contextos de entrenamiento escolar.",
      "actitudinal": "Conciencia sobre la importancia del autocuidado y la prevención de lesiones durante la actividad física.",
      "indicadores": "Describe las causas más comunes de lesiones y las rutinas preventivas básicas durante la práctica de actividad física y sus fases.",
      "actividades": "Simulación práctica en la que ejecute ejercicios de calentamiento y estiramiento.\nElaboración de un póster informativo sobre hábitos preventivos de lesiones.\nJuego de roles: un grupo simula ser entrenadores que indican a sus compañeros las técnicas correctas de recuperación postejercicio.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Sistema musculoesquelético en movimientos deportivos",
      "conceptual": "Identificación de músculos y articulaciones involucrados en gestos deportivos.\nPrincipales grupos musculares y tipos de articulaciones por disciplina.\nRelación entre estructura ósea y eficiencia del movimiento.",
      "procedimental": "Identificación de estructuras músculo-articulares implicadas en movimientos técnicos deportivos.",
      "actitudinal": "Interés por conocer el cuerpo humano como base para una ejecución técnica eficiente.",
      "indicadores": "Localiza los principales músculos y articulaciones involucrados en un gesto deportivo.",
      "actividades": "Señalamiento en láminas o modelos anatómicos de músculos y articulaciones.\nPresentación breve donde explique qué músculos intervienen en un movimiento asignado.",
      "obj": [
       0,
       1,
       2,
       3
      ]
     },
     {
      "tema": "Diseño de sesiones básicas de entrenamiento según objetivo",
      "conceptual": "Fuerza.\nResistencia.\nFlexibilidad.",
      "procedimental": "Diseño de rutinas de entrenamiento físico orientadas a fuerza, resistencia o flexibilidad.",
      "actitudinal": "Disposición para aplicar entrenamientos con objetivos definidos y progresivos.",
      "indicadores": "Clasifica los componentes de una sesión básica de entrenamiento de acuerdo con su objetivo (fuerza, resistencia, flexibilidad).",
      "actividades": "Taller práctico en el que organicen una mini-sesión dirigida a sus compañeros.",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "Tecnología aplicada a la actividad física",
      "conceptual": "Aplicación de test físicos usando cronómetro o sensores básicos del celular.\nUso de gráficos digitales para mostrar ritmo cardíaco, frecuencia respiratoria, etc.\nAnálisis de datos fisiológicos recolectados (FC, VO₂ estimado, calorías, IMC, etc.).",
      "procedimental": "Análisis de datos fisiológicos con apoyo tecnológico para el seguimiento del rendimiento físico.",
      "actitudinal": "Valoración del uso de la tecnología como herramienta de mejora y control del entrenamiento físico.",
      "indicadores": "Registra datos fisiológicos básicos (FC, VO₂ estimado, IMC) mediante el uso de aplicaciones móviles o cronómetro en una práctica supervisada.",
      "actividades": "Aplicación práctica midiendo la frecuencia cardíaca y graficando resultados.\nUso de una app gratuita para registrar datos de un test físico y compartir captura de pantalla como evidencia.\nAnálisis en Excel o tabla manual de los resultados obtenidos en un test simple.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 3. Educación corporal y del movimiento",
    "objetivos": "Compara los tipos de coordinación (visomotriz, intersegmentaria) para relacionarlos en el desempeño de actividades físicas.\nEvalúa las capacidades motrices mediante herramientas digitales para conocer su progreso en el desarrollo técnico y físico.\nDefiende el uso de tecnología para mejorar precisión y ritmo en prácticas de actividades físicas.\nCrea una coreografía o producción audiovisual para integrar música, expresión y técnica corporal en proyectos integradores.",
    "temas": [
     {
      "tema": "La educación del ritmo",
      "conceptual": "Análisis comparado de ritmos tradicionales, modernos y urbanos.\nEl ritmo como elemento en la mejora de coordinación, motivación y rendimiento deportivo (uso de frecuencia musical para entrenamiento de carrera, boxeo, etc.).",
      "procedimental": "Análisis de la influencia del ritmo musical en el rendimiento y la coordinación durante entrenamientos específicos.",
      "actitudinal": "Valoración del ritmo como recurso para mejorar la motivación y el rendimiento deportivo.",
      "indicadores": "Identifica las diferencias básicas entre ritmos tradicionales, modernos y urbanos.\nExplica cómo el ritmo musical influye en la coordinación y rendimiento durante actividades físicas.",
      "actividades": "Ejercicio práctico de identificación de ritmos escuchando fragmentos musicales.\nPráctica dirigida de ejercicios físicos (ej. carrera, boxeo, saltos) con diferentes frecuencias musicales.\nAnálisis grupal de un video deportivo en el que se utilice música como apoyo al entrenamiento.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Enfoques múltiples del ritmo",
      "conceptual": "Habilidades motoras básicas.\nEvaluación funcional: desplazamientos con ritmos variables, integrando manipulación de implementos.\nDiseño colaborativo de coreografías o esquemas con implementos (aros, balones y cintas).\nProducción audiovisual con justificación coreográfica y selección de música según métrica y emoción.",
      "procedimental": "Diseño de coreografías rítmicas con uso de implementos y acompañamiento musical en producciones escolares.",
      "actitudinal": "Interés por la integración del arte y la expresión corporal en proyectos creativos con otros saberes.",
      "indicadores": "Demuestra desplazamientos básicos siguiendo variaciones de ritmo musical.\nDiseña en grupo una secuencia motriz con implementos (aros, balones, cintas) integrando ritmo y coordinación.\nElabora una producción audiovisual corta que integre música, expresión corporal y justificación del montaje coreográfico.",
      "actividades": "Circuito de estaciones donde realice desplazamientos con cambios de ritmo.\nJuego grupal de “sigue el ritmo” con implementos sencillos (aros, balones).\nPresentación grupal de una mini-coreografía en clase.\nCreación de un video grupal con coreografía y explicación de la música seleccionada.",
      "obj": [
       3
      ]
     },
     {
      "tema": "Coordinación motriz",
      "conceptual": "Análisis de coordinación intersegmentaria vs. visomotriz, y su transferencia a deportes.\nUso de test digitales o rúbricas participativas; práctica con apps que midan precisión, velocidad y ritmo.",
      "procedimental": "Control de la coordinación motriz mediante pruebas digitales y rúbricas.",
      "actitudinal": "Disposición para aplicar tecnologías como apoyo al desarrollo de habilidades motrices complejas.",
      "indicadores": "Compara las características básicas de la coordinación intersegmentaria y visomotriz en actividades físicas.\nRegistra su precisión, velocidad y ritmo mediante el uso de aplicaciones o rúbricas digitales.",
      "actividades": "Mapa conceptual comparativo elaborado en clase.\nDebate grupal sobre qué coordinación es más determinante en deportes específicos.\nAplicación de un test digital (ej. app de coordinación o ritmo) y registro de resultados.",
      "obj": [
       0,
       1
      ]
     }
    ]
   },
   {
    "area": "Área 4. Bailes y danzas folclóricas",
    "objetivos": "Categoriza las danzas afrocoloniales y antillanas para comprender su influencia histórica en la cultura nacional durante clases prácticas.\nEvalúa la autenticidad del vestuario y la música para representar con respeto la tradición en presentaciones escolares.\nDefiende el folclore como patrimonio cultural vivo para conservarlo en contextos educativos y comunitarios.\nDiseña una puesta en escena que integre danza, música y vestuario para presentarla en eventos cívico-culturales.",
    "temas": [
     {
      "tema": "El folclore",
      "conceptual": "Definición.\nBailes.\nTamboritos (por región y estilo).\nCumbias (por región y estilo).\nAtravesao (por región y estilo).\nPunto (por región).\nDanzas autóctonas y otros bailes tradicionales.",
      "procedimental": "Identificación de bailes tradicionales según región y estilo para su puesta en escena folclórica.",
      "actitudinal": "Hábito de preservar las expresiones folclóricas tradicionales como parte de la identidad nacional.",
      "indicadores": "Identifica las características básicas de los bailes tradicionales panameños (por región y estilo) en clases teóricas y prácticas.",
      "actividades": "Elaborar una tabla comparativa de bailes con región, estilo y características.\nPráctica grupal de pasos básicos representativos de cada baile y danza folclórica.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Folclore afrocolonial y antillano",
      "conceptual": "Bailes.\nCachimba.\nCongo Atravesado.\nTambor Congo.\nZaracundé.\nCucúa y otros.\nInstrumentos.\nVestuario.",
      "procedimental": "Interpretación de bailes afrocoloniales y antillanos en montajes escénicos integradores.",
      "actitudinal": "Valoración de la diversidad cultural afrodescendiente en las expresiones folclóricas nacionales.",
      "indicadores": "Clasifica los bailes afrocoloniales y antillanos junto con sus instrumentos y vestuario.",
      "actividades": "Presentación en grupo sobre un baile afrocolonial con su vestuario e instrumentos.\nExhibición de vestuario o afiche ilustrado con los elementos distintivos de cada danza.",
      "obj": [
       0,
       3
      ]
     },
     {
      "tema": "El folclore material o ergológico",
      "conceptual": "Artesanía.\nIndumentaria.",
      "procedimental": "Selección de vestuario e instrumentos tradicionales en actividades artísticas escolares.",
      "actitudinal": "Apreciación del legado artesanal como símbolo tangible de la cultura panameña.",
      "indicadores": "Describe las principales artesanías e indumentarias folclóricas nacionales en una exposición.",
      "actividades": "Muestra de artesanías (fotos, reproducciones) y explicación de su significado cultural.\nElaboración de un portafolio gráfico con imágenes de indumentaria típica y su descripción.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Folclore social",
      "conceptual": "Fiestas y Tradiciones.",
      "procedimental": "Planificación de actividades folclóricas que integren danza, tradición oral y expresión comunitaria.",
      "actitudinal": "Participación en el rescate cultural como medio para fortalecer el diálogo intergeneracional.",
      "indicadores": "Reconoce las principales fiestas y tradiciones folclóricas panameñas.",
      "actividades": "Línea de tiempo con fechas y descripciones de fiestas tradicionales.\nPresentación grupal dramatizando una festividad específica.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 5. Educación deportiva",
    "objetivos": "Analiza jugadas tácticas ofensivas y defensivas para comprender la dinámica del deporte que practica en clase.\nEvalúa su rendimiento individual y colectivo para tomar decisiones que mejoren el funcionamiento del equipo en partidos escolares.\nArgumenta la inclusión de tecnologías deportivas (VAR, sensores) para garantizar la justicia en el juego durante actividades evaluadas.\nPlanea un torneo escolar reglamentado para fomentar la participación, el liderazgo y la planificación en su comunidad educativa.",
    "temas": [
     {
      "tema": "Las disciplinas deportivas",
      "conceptual": "Definición.\nFútbol.\nBaloncesto.\nBéisbol.\nBéisbol 5.\nVoleibol.\nAjedrez.\nBádminton.\nKorfball.\nTenis.\nTenis de mesa.\nFútsal.\nBalonmano.\nAtletismo (pista / campo).\nGimnasia (básica, artística y rítmica).",
      "procedimental": "Realización de disciplinas deportivas tradicionales y emergentes.",
      "actitudinal": "Valoración de la diversidad deportiva como medio de desarrollo motriz.",
      "indicadores": "Identifica las características básicas de las principales disciplinas deportivas durante clases teórico-prácticas.",
      "actividades": "Elaborar un cuadro comparativo con reglas y características de cada deporte.\nPráctica guiada en la que ejecute los fundamentos técnicos de distintos deportes.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Sistemas tácticos ofensivos y defensivos según disciplina",
      "conceptual": "Estrategias ofensivas adaptadas a diferentes deportes.\nOrganización del ataque según el tipo de juego (colectivo o individual).\nRoles, desplazamientos y patrones ofensivos básicos por disciplina (fútbol, baloncesto, voleibol, etc.).\nPrincipios defensivos y sistemas de cobertura.\nTipos de defensa (zona, hombre a hombre, combinada).\nCoordinación colectiva para recuperar la posesión.",
      "procedimental": "Interpretación de estrategias ofensivas y defensivas aplicadas al juego.\nExplica los tipos de defensa y la coordinación colectiva en actividades deportivas.",
      "actitudinal": "Responsabilidad en la toma de decisiones tácticas respetando el juego limpio.\nDemuestra disposición para cooperar con sus compañeros en la aplicación de sistemas defensivos, mostrando respeto por los roles asignados dentro del equipo.",
      "indicadores": "Describe las estrategias ofensivas y defensivas básicas en actividades deportivas.\nExplica los tipos de defensa (zona, hombre a hombre, combinada) y la importancia de la coordinación colectiva durante la práctica de juegos reducidos en clase.",
      "actividades": "Diseño de esquemas gráficos representando organización ofensiva y defensiva.\nJuegos deportivos en cancha aplicando los sistemas tácticos ofensivos y defensivos.\nSimulación práctica con roles defensivos en mini-partidos.\nDebate en clase sobre ventajas y desventajas de cada sistema defensivo.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Entrenamiento por roles y posiciones en equipos",
      "conceptual": "Funciones y responsabilidades específicas por posición.\nCaracterísticas técnicas, tácticas y físicas según el rol (portero, defensa, armador, atacante, etc.).\nAdaptación del entrenamiento a las exigencias de cada posición en diferentes disciplinas.\nDiseño de ejercicios específicos por rol dentro del equipo.\nRutinas de entrenamiento focalizadas en habilidades clave según la posición.\nIntegración de roles en tareas colectivas para fortalecer la cohesión táctica.",
      "procedimental": "Análisis de principios defensivos y cobertura táctica según disciplina deportiva.\nDiseña rutinas de entrenamiento enfocadas en las habilidades clave de cada posición (portero, defensa, armador, atacante, etc.) en diferentes disciplinas deportivas.",
      "actitudinal": "Aceptación del rol táctico individual en función del objetivo colectivo.\nMuestra disposición para colaborar en la ejecución de rutinas adaptadas a diferentes roles, respetando las características y funciones de cada compañero.",
      "indicadores": "Clasifica las características técnicas, tácticas y físicas según la posición en distintos deportes.\nAplica ejercicios focalizados en las habilidades de una posición determinada.",
      "actividades": "Rellenar fichas de posición con características clave.\nObservación en partido real o video para identificar funciones de cada rol.\nTaller práctico donde cada grupo diseñe y ejecute un ejercicio para una posición.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Arbitraje intermedio y reglamento actualizado",
      "conceptual": "Uso de tecnología (VAR, sensores, etc.).",
      "procedimental": "Planificación de entrenamientos según funciones específicas de cada rol.",
      "actitudinal": "Participación activa en el desarrollo de competencias individuales y colectivas según la posición de juego.",
      "indicadores": "Reconoce las reglas básicas de arbitraje y el uso de tecnología (VAR, sensores) en actividades prácticas.",
      "actividades": "Simulación de arbitraje en partidos escolares con reglamento básico.",
      "obj": [
       2,
       3
      ]
     },
     {
      "tema": "Organización de torneos escolares",
      "conceptual": "Planificación y estructura del torneo escolar.\nTipos de torneos (eliminación directa, todos contra todos, mixtos).\nElaboración de reglamento, cronograma y logística básica (sedes, equipos, materiales).\nGestión operativa y roles durante el evento.\nAsignación de funciones: árbitros, anotadores, coordinadores, delegados.\nEvaluación, premiación y cierre del evento con enfoque educativo y participativo.",
      "procedimental": "Elaboración de rutinas técnico-tácticas para fortalecer la cohesión por roles.\nEjecuta la asignación de funciones de árbitros, anotadores, coordinadores y delegados durante la simulación o desarrollo de un torneo escolar.",
      "actitudinal": "Disposición para la mejora continua mediante la práctica específica y colaborativa.\nAsume con responsabilidad y compromiso el rol asignado (árbitro, anotador, coordinador o delegado) mostrando respeto por el reglamento y la equidad en el juego.",
      "indicadores": "Identifica los pasos básicos para organizar un torneo escolar en dinámicas de planificación grupal.\nClasifica los tipos de torneos y elabora cronogramas básicos en talleres de planificación.\nDescribe las funciones principales de árbitros, anotadores, coordinadores y delegados en un torneo escolar.",
      "actividades": "Lluvia de ideas grupal para listar los elementos de un torneo.\nCreación de un esquema o póster con pasos de la organización.\nResolución de casos: elegir el tipo de torneo más adecuado para un grupo dado.\nElaboración de un cronograma simple en clase.\nSimulación de roles durante un mini-evento deportivo.\nLista de cotejo evaluando el cumplimiento de funciones asignadas.",
      "obj": [
       3
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Redes de Computadoras",
  "grado": "12°",
  "horas": "3",
  "bachiller": "Tecnología Informática",
  "programa": "Redes de Computadoras 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Hardware de comunicación de datos",
    "objetivos": "Analiza la importancia, función y beneficios de las redes de comunicación en distintos entornos organizacionales, valorando su impacto en los procesos de intercambio de datos.\nEvalúa el funcionamiento y las características de los diferentes medios de transmisión, explicando su influencia en la propagación y calidad de las señales.\nDiseña un esquema básico de red acorde con las necesidades de una organización, seleccionando el hardware de comunicación adecuado y justificando su elección.",
    "temas": [
     {
      "tema": "Introducción a los equipos de comunicación",
      "conceptual": "Descripción general.\nFuncionamiento.\nCaracterísticas.\nEstaciones de trabajo.\nServidores.\nImpresoras en red.\nEquipos de conectividad básica.\nSwitch.\nRouter.\nBridge.\nGateway.\nRepetidor.\nEquipos de seguridad.\nFirewall.\nProxy server.\nIDS (sistema de detección de intrusos).\nIPS (sistema de prevención de intrusos).\nEquipos de acceso inalámbrico.\nAccess point (punto de acceso).\nWireless controller.\nRange extender.\nEquipos de red empresarial.\nCore switch.\nDistribution switch.\nAccess switch.\nMultilayer switch.\nLoad balancer.\nNetwork attached storage (NAS).",
      "procedimental": "Descripción de las características generales de los diferentes equipos utilizados en la comunicación.\nIdentificación de los equipos básicos que intervienen en los diferentes procesos de comunicación de las redes.",
      "actitudinal": "Interés por las características y funcionamiento individual de los diferentes equipos utilizados en comunicación.\nCuriosidad por la funcionalidad de los equipos de conectividad básica que intervienen en la seguridad de los equipos.",
      "indicadores": "Describe de forma escrita la función y característica de cada equipo utilizado en la comunicación.\nExpone de forma oral cada uno de los equipos de conectividad básicos, tomando en cuenta su funcionalidad y característica.",
      "actividades": "Elabora en el aula de clase un organizador gráfico en CANVA, mediante variedad de imágenes o elementos reales, la función y característica de los equipos de comunicación.\nDiseña una presentación en CANVA o PowerPoint donde muestra los equipos básicos de conectividad con sus funciones y características y lo presenta en el aula de clase.\nDiseña una red LAN físicamente simulada en Packet Tracer o representa a través de un esquema confeccionado en Canva, otra IA de interés utilizando los equipos de conectividad básicos.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Protocolos de red y dirección IP",
    "objetivos": "Demuestra cómo su computadora usa una dirección IP para enviar una solicitud a un servidor web.\nDefine los protocolos de red, garantizando que la información enviada y recibida esté completa y correcta.\nObserva, de manera crítica, cómo los protocolos de red (como HTTP, HTTPS) y las direcciones IP hacen posible la comunicación en Internet.",
    "temas": [
     {
      "tema": "Modelos de referencia de red",
      "conceptual": "Explicación del modelo OSI (7 capas).\nExplicación del modelo TCP/IP (4 capas).\nComparación y relación entre ambos modelos.\nFunciones principales de cada capa.",
      "procedimental": "Aplicación de los diferentes tipos de enrutamiento para la clasificación y gestión eficiente de los protocolos de red.",
      "actitudinal": "Interés por los diferentes modelos de referencia de red para una mejor comprensión de las funciones de cada capa.",
      "indicadores": "Describe de forma escrita, los diferentes modelos de referencia de red para una mejor comprensión de las funciones de cada capa.",
      "actividades": "Construye un cuadro comparativo en Canva donde se relacionan los modelos de referencia de red para una mejor comprensión de cada capa.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Protocolos de red esenciales",
      "conceptual": "TCP y UDP.\nCaracterísticas de TCP (orientado a conexión, confiable).\nCaracterísticas de UDP (sin conexión, no confiable).\nCasos de uso de TCP y UDP.\nFuncionamiento del apretón de manos de tres vías de TCP.\nProtocolo de configuración dinámica de host (DHCP).\nDNS (domain name system).\nPropósito de DNS.\nProceso de resolución de nombres.\nTipos de registros DNS (A, CNAME, MX, NS).\nServidores DNS recursivos y autoritativos.\nHTTP y HTTPS.\nProtocolo HTTP (hypertext transfer protocol).\nMétodos HTTP (GET, POST).\nImportancia de HTTPS (seguridad, cifrado).\nCertificados SSL/TLS.",
      "procedimental": "Visualización de cómo los diferentes protocolos de red esenciales funcionan al momento de configurar los equipos de comunicación en la red.\nDiseño de una página Web en un servidor local y configuración de un dominio propio en el servidor DNS.",
      "actitudinal": "Colaboración responsable y de respeto en el trabajo en equipo, al configurar los diferentes protocolos esenciales de red.\nValoración de la disponibilidad y confiabilidad de los servidores DNS como esenciales para el buen funcionamiento de Internet.",
      "indicadores": "Demuestra, de forma escrita, cómo los diferentes protocolos de red esenciales funcionan al momento de configurar los equipos de comunicación en la red.\nAplica procedimientos de configuración y verificación básicas de DNS en un entorno de red escolar o simulación, comprobando su impacto en la resolución de nombres de dominio.",
      "actividades": "Realiza un cuadro comparativo sobre los protocolos de red esenciales, tomando en cuenta sus características al momento de configurar los equipos de comunicación en la red, preséntelo en Canva.\nSimula en Packet Tracer una pequeña red para ver los procedimientos y verificación básicas de DNS, comprobando su impacto en la resolución de nombres de dominio.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Rutas estáticas predeterminadas",
      "conceptual": "Enrutamiento estático.\nRutas estáticas con direcciones de siguiente salto.\nRutas estáticas con interfaces de salida.\nEnrutamiento dinámico.\nIntroducción a los protocolos de enrutamiento dinámico.\nClasificación de los protocolos de enrutamiento.\nDinámico.\nMétricas.",
      "procedimental": "Manejo de los diferentes enrutamientos orientados a su clasificación de los protocolos.",
      "actitudinal": "Colaboración activa en el trabajo en equipo, al momento del manejo de los diferentes enrutamientos, orientados a la clasificación de los protocolos.",
      "indicadores": "Identifica por medio de un diagrama los diferentes enrutamientos.\nDiferencia entre los tipos de enrutamiento y su clasificación de los protocolos.",
      "actividades": "Construye con Packet Tracer una red para configurar y verificar los diferentes tipos de enrutamientos.\nRealiza un cuadro comparativo en Canva, tomando en cuenta los diferentes enrutamientos orientados a su clasificación de los protocolos.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Direccionamiento IPv4",
      "conceptual": "Estructura de una dirección IPv4 (bits, octetos).\nClases de direcciones IP (A, B, C, D, E).\nDirecciones IP públicas vs. privadas.\nProtocolo de configuración dinámica de host (DHCP).",
      "procedimental": "Identificación y asignación correcta de direcciones IPv4, según su estructura, clases y rangos establecidos.",
      "actitudinal": "Responsabilidad y precisión al asignar direcciones IPv4 para evitar fallos de conectividad.",
      "indicadores": "Identifica por medio de una estructura gráfica, la estructura y clases de direcciones IPv4, distinguiendo adecuadamente entre redes y hosts.",
      "actividades": "Simula en Packet Tracer direcciones manuales en PCs y routers utilizando IPv4 para verificar su conectividad.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Direccionamiento IPv6",
      "conceptual": "Necesidad y ventajas de IPv6.\nEstructura de una dirección IPv6.\nTipos de direcciones IPv6 (unicast, multicast, anycast).\nTransición de IPv4 a IPv6.",
      "procedimental": "Clasifica y reconoce los tipos de direcciones IPv6 (unicast, multicast, anycast), tomando en cuenta sus necesidades y ventajas.",
      "actitudinal": "Interés por los tipos de direcciones IPv6 (unicast, multicast, anycast), tomando en cuenta sus necesidades y ventajas.",
      "indicadores": "Crea un cuadro comparativo de direccionamiento IPv6 (unicast, multicast, anycast), tomando en cuenta sus necesidades y ventajas.",
      "actividades": "Diseña un cuadro comparativo en Canva entre IPv4 vs IPv6 tomando en cuenta su longitud, notación, espacio, necesidades y ventajas.",
      "obj": [
       0,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Configuración de medios de comunicación",
    "objetivos": "Identifica los componentes esenciales de una red de área local, describiendo la ubicación de cada punto dentro de la red.\nDistingue el proceso de transmisión de datos en una red inalámbrica, configurando cada punto de red.\nDiseña una topología básica de red de área amplia, configurando en un entorno de simulación, implementando protocolos de enrutamiento.",
    "temas": [
     {
      "tema": "Funcionamiento de redes LAN",
      "conceptual": "Funcionamiento y características técnicas de las redes LAN.\nDiseño y configuración de redes LAN.\nTopología de estrella.\nTopología de estrella extendida.\nTopología de árbol.\nConfiguración en Windows.\nAmbiente gráfico y ambiente CLI (Interfaz de Línea de Comandos).\nConfiguración en Linux.\nAmbiente gráfico y ambiente CLI.\nProblemas básicos de las redes LAN.\nConceptos generales.\nResolución de problemas.\nFísicos y lógicos.\nHerramientas básicas de diagnóstico (ping, ipconfig/ifconfig, otros).\nConfiguración de VLAN (Red de Área Local Virtual).\nConceptos generales.\nConfiguración VLAN.",
      "procedimental": "Construcción de una red LAN utilizando la topología según su diseño, señalando su importancia en cada punto de red (switches, asignando direcciones IP estáticas).\nIdentificación gráfica de los diseños de red y su configuración desde la línea de comandos (CLI).\nAnálisis del uso adecuado de las herramientas de diagnóstico para la comprobación de protocolos, examinando el tráfico de la red y resumiendo posibles problemas de comunicación.\nDefinición de VLAN, estructurando su propósito y utilidad, segmentando una red física en múltiples redes lógicas independientes (segmentación, seguridad, gestión de tráfico).",
      "actitudinal": "Interés y disposición para participar activamente en el diseño y construcción de una red LAN, demostrando responsabilidad y precisión al configurar cada punto de la red según su topología.\nParticipación y resolución de problemas básicos de configuración de red, presentando las herramientas de diagnóstico utilizadas en la red.\nInterés por la utilidad de las VLANs para mejorar la seguridad y su gestión de tráfico, detallando el rendimiento de la red, valorando su segmentación.",
      "indicadores": "Crea una red LAN, describiendo todos sus componentes, puntos de red y topologías incluyendo el sistema operativo utilizado.\nAplica herramientas de diagnóstico para resolver problemas básicos (físicos y lógicos).\nDiagnostica incidencias comunes en la configuración de los dispositivos de red VLAN, utilizando herramientas de monitoreo de red.",
      "actividades": "Dibuja una Red LAN utilizando Packet Tracer y configura las IP y el gateway y muestra si están configurados correctamente.\nSimula con herramientas de diagnóstico usando ping, ipconfig/ifconfig para probar la conectividad, entre dos equipos conectados en red.\nConfigura las direcciones IP en al menos dos PCs usando la CLI de Windows (netsh) o Linux (ip addr add).\nCaptura las imágenes de menú de configuración y genera una presentación con IA para exponer en clase.\nPresenta los diagnósticos y soluciones de problemas, identificando y solucionando fallas físicas y lógicas en una red LAN, confeccionando un resumen en Word señalando de menor a mayor su importancia en cada problema presentado.\nUtiliza comandos específicos (en equipos reales o simuladores como Cisco Packet Tracer o GNS3) para mostrar la lista de VLANs creadas, diseñando un plano en EDRAWMax para mostrar los puertos asignados a cada una.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Funcionamiento de redes WLAN",
      "conceptual": "Funcionamiento de redes inalámbricas.\nDiseño y configuración de redes WLAN.\nTopología WLAN.\nTopología híbrida (LAN/WLAN).\nEstándares Wi-Fi.\nEvolución de los estándares 802.11.\nBandas de frecuencia (2.4 GHz, 5 GHz).\nVelocidades y alcances.\nSelección del estándar adecuado.\nDiseño y configuración de redes Wi-Fi.\nSSID (service set identifier).\nContraseñas WPA, WPA2, WPA3.\nFiltrado MAC (concepto y limitaciones).\nOcultar SSID (concepto y limitaciones).\nSolución de problemas básicos de Wi-Fi.\nProblemas de conectividad físicos y lógicos.\nInterferencias de señal.\nConfiguración de canales.\nHerramientas básicas de diagnóstico (ping, ipconfig/ifconfig, otros).",
      "procedimental": "Creación de una red WLAN que incluya los elementos principales de una red inalámbrica, mostrando su configuración básica y su topología.\nDescripción de los estándares resumiendo el conjunto de normas para implementaciones de redes inalámbricas, incluyendo su cronología, banda de frecuencia, velocidades.\nReconocimiento de un SSID en una red inalámbrica de otra, mostrando los protocolos de seguridad, contraseñas, restricción de acceso y su desactivación en la red, a través de su configuración básica.\nReconocimiento de fallos físicos y lógicos a nivel de red y de protocolo, señalando las principales fuentes que degradan la señal Wi-Fi, su calidad y cómo el ruido afecta el rendimiento de la red y la utilización de herramientas de diagnóstico.",
      "actitudinal": "Curiosidad por diseñar topologías inalámbricas adaptadas a necesidades específicas utilizando los parámetros de configuración de cada elemento de red.\nCuriosidad por la evolución de los estándares, evaluando cómo ha mejorado la conectividad inalámbrica en base a cada banda de frecuencia, velocidad.\nPreocupación por identificar y configurar un SSID, implementando y evaluando las medidas de seguridad en su filtrado.\nValoración para seguir un proceso ordenado de diagnóstico (físico/lógico) para encontrar fallas recurrentes como ruido, logrando enumerar posibles soluciones al utilizar herramientas de diagnóstico en una secuencia lógica.",
      "indicadores": "Configura una red con topología WLAN segura y funcional, integrada en una topología híbrida (LAN/WLAN), usando estándares Wi-Fi, y técnicas de diagnóstico, para resolver problemas básicos de conectividad.\nDistingue los principales estándares, comparando las bandas de frecuencia, resumiendo las ventajas y desventajas, en una tabla comparativa.\nConfigura correctamente los parámetros básicos de una red Wi-Fi, incluyendo SSID los protocolos de seguridad, implementando medidas de seguridad adicionales como filtrado MAC y ocultamiento de SSID.\nIdentifica problemas de conectividad Wi-Fi físicos y lógicos, clasificando las interferencias de señal y mostrando soluciones, utilizando herramientas de diagnóstico para analizar y resolver problemas básicos.",
      "actividades": "Diseña y configura una red híbrida LAN/WLAN funcional y segura para una pequeña empresa, utilizando un simulador, proporcionado por el docente y aplicando los conocimientos sobre estándares, seguridad e integración.\nDibuja un diagrama de topología híbrida que incluya:\nUn router con módem integrado.\nUn switch para conectar los dispositivos cableados.\nUn Access Point (AP) que soporte doble banda (2.4 GHz y 5 GHz).\nDispositivos finales (PCs cableados, laptops, teléfonos inteligentes).\nSimula y configura con Packet Tracer para:\nRed Cableada (LAN):\nAsignar IPs estáticas a los dispositivos.\nRed Inalámbrica (WLAN):\nPresenta capturas de pantallas o fotografías de los diferentes menús de los dispositivos inalámbricos para su discusión en clases, utiliza la IA de preferencia.\nConfigura una red WAN simulada, utilizando Packet Tracer y que interconecte tres sucursales mediante enrutamiento estático y dinámico (RIP), permitiendo la comunicación total entre ellas.\nConfigura interfaces de los routers (direcciones IP en interfaces seriales y Ethernet) luego verifica conectividad entre routers adyacentes con ping, captura cada imagen de configuración y confecciona en Word un manual.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Funcionamiento de redes WAN (simulación si no hay equipo)",
      "conceptual": "Funcionamiento de redes de área abierta (WAN).\nTecnologías WAN.\nGeneralidades.\nDiseño y configuración de redes WAN (simulación).\nConfiguración básica de un router.\nConfiguración de las rutas.\nEstática.\nDinámica.\nConfiguración de enlaces.\nSolución de problemas básicos de WAN.\nProblemas de conectividad físicos y lógicos.\nHerramientas básicas de diagnóstico (ping, ipconfig/ifconfig, otros).",
      "procedimental": "Identificación de los elementos clave de una red WAN, definiendo sus roles en la interconexión de redes en áreas dispersas, mostrando las principales tecnologías MPLS, Ethernet WAN, redes SD-WAN.\nDescripción de los componentes de una WAN, estableciendo las diferencias entre redes LAN y WAN, mostrando la función e identificación de los dispositivos (router) mediante su configuración y enrutamiento.\nReconocimiento de los problemas de una red WAN, categorizando los problemas de conectividad para utilizar las herramientas de diagnóstico en su solución.",
      "actitudinal": "Atención al diseño de una red WAN y su configuración y enrutamiento comprendiendo la importancia de la sintaxis exacta.\nInterés por la configuración de las rutas y enlaces realizados a través de los menús de configuración del router.\nAutovaloración para el proceso de solución de problemas, elaborando un resumen para evaluar las ventajas, utilizando los comandos de diagnóstico.",
      "indicadores": "Soluciona y configura problemas básicos en una red WAN simulada, aplicando protocolos de enrutamiento estático y dinámico, y utilizando herramientas de diagnóstico para garantizar la conectividad entre redes remotas.\nConfigura interfaces WAN en Routers y establece rutas estáticas y dinámicas.\nEvalúa el protocolo de enrutamiento adecuado según el escenario de red en base a su diseño.\nDiagnostica problemas de conectividad en enlaces de la red WAN, resolviendo problemas básicos de conectividad en un escenario simulado, aplicando un método, utilizando herramientas de diagnóstico para identificar y corregir fallos físicos y lógicos.",
      "actividades": "Captura y presenta, utilizando IA de preferencia las pantallas de las tablas de enrutamiento y así evidenciar la conectividad exitosa entre todos los dispositivos.\nUtiliza ping y Packet Tracer para identificar puntos de fallo.\nUsa show ip interface brief para verificar estados de interfaces.\nEmplea show ip route para verificar tablas de enrutamiento.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Seguridad en redes",
    "objetivos": "Define los principales conceptos de seguridad, estableciendo un manual en las redes que ayuden a evitar ataques y amenazas que afecten la vulnerabilidad.\nReconoce los tipos de amenazas más comunes que afectan la seguridad en las redes, utilizando software de detección y bloqueo de intrusión.\nConfigura de manera básica un firewall para evitar anomalías, definiendo los parámetros de seguridad en el sistema operativo, políticas de contraseñas seguras que ayuden a evitar ataques y amenazas que afecten la vulnerabilidad en la seguridad de las redes.",
    "temas": [
     {
      "tema": "Seguridad en redes de computadoras",
      "conceptual": "Concepto de seguridad.\nAmenazas comunes en redes.\nMalware (virus, gusanos, troyanos).\nAtaques de denegación de servicio (DoS/DDoS).\nPhishing y suplantación de identidad.\nIngeniería social.\nFirewalls y antivirus.\nFuncionamiento y tipos de firewalls.\nReglas de firewall.\nSoftware antivirus y antimalware.\nImportancia de las actualizaciones.\nPrácticas de seguridad en redes.\nPolíticas de contraseñas fuertes.\nActualizaciones de software y firmware.\nCopias de seguridad.\nConciencia de seguridad para el usuario final.\nSeguridad en redes inalámbricas.\nVulnerabilidades comunes de Wi-Fi.\nAtaques de desautenticación.\nImportancia de WPA3.\nConsejos para asegurar una red Wi-Fi doméstica.\nCriptografía y protección de datos.\nFundamentos de encriptación.\nAlgoritmos de cifrado.\nImplementación de cifrado en redes.\nCifrado de datos en tránsito (TLS/SSL).\nVPN (virtual private networks).\nIPsec y protocolos de tunelado.\nGestión de claves criptográficas.",
      "procedimental": "Definición de seguridad en redes de computadoras, clasificando según su relevancia, los conceptos de \"Amenaza\", \"Vulnerabilidad\" y \"Riesgo\".\nExplicación sobre los firewalls y antivirus utilizados en la red, y el funcionamiento y actualización del dispositivo o software, resumiendo las incidencias de ataques.\nAplicación de seguridad de redes por medio de contraseñas y actualizaciones de los dispositivos y el software, realizando copias de seguridad periódicamente y educando al usuario final sobre seguridad.\nCreación de protocolos de seguridad que se presentan en una red inalámbrica / doméstica, explicando las prácticas de seguridad aprendidas.\nCreación de mecanismos criptográficos específicos, para proteger los datos en tránsito en distintos escenarios de comunicación, exponiendo la función del cifrado y la gestión de claves en cada caso.",
      "actitudinal": "Interés por desarrollar una actitud proactiva y preventiva, frente a las amenazas de seguridad detallando los ataques y las posibles acciones de seguridad.\nPreferencia por herramientas de seguridad como el firewall y antivirus, manteniendo una actualización constante y señalando las reglas a usar en la conectividad y seguridad de la red.\nPreferencia por normas y políticas de seguridad como la creación de contraseñas fuertes y la aplicación puntual de actualizaciones.\nPreocupación por las vulnerabilidades de una configuración de red Wi-Fi doméstica, detallando puntos de acción para asegurarla.\nValoración de tecnologías de cifrado, para proponer una arquitectura de seguridad integral, comparando los algoritmos de cifrado simétrico, mostrando las ventajas de cada uno y sus casos.",
      "indicadores": "Identifica las principales amenazas a la seguridad en la red, resumiendo su impacto y las medidas de seguridad necesarias para prevenirlas.\nConfigura reglas básicas de firewall y antivirus en un entorno simulado, aplicando software de protección y dispositivos, para reducir amenazas y proteger la seguridad de las redes locales e Internet.\nDiseña un plan de prácticas de seguridad, para un entorno de red, implementando contraseñas, instalando actualizaciones y gestionando copias de seguridad (backups).\nEvalúa los niveles de seguridad de una red inalámbrica, identificando sus vulnerabilidades potenciales, aplicando un conjunto de configuraciones robustas para proteger una red Wi-Fi doméstica contra accesos no autorizados y ataques comunes.\nDiseña estrategias de protección de datos mediante técnicas criptográficas, aplicando protocolos de seguridad para garantizar la confidencialidad e integridad de la información.",
      "actividades": "Redacta un decálogo de buenas prácticas de seguridad de la red y amenazas comunes en Canva.\nElabora un MC en Canva, CmapTools, Mindomo donde presenta algunas amenazas comunes y respuestas recomendadas.\nDiseña una infografía en Canva sobre prácticas de seguridad, actualizaciones y el uso de antivirus.\nConfigura en el simulador de Packet Tracer una contraseña segura en un router.\nDiseña un pequeño reglamento en Word de seguridad para laboratorios de Informática.\nFormula un manual de buenas prácticas en Word para el uso de redes Wi-Fi en casa, escuela y empresas.\nPresenta un caso donde hay pérdida de información y el estudiante debe identificar cuáles fueron las vulnerabilidades presentadas y los medios de protección que deben usar para evitar esta situación, utiliza la IA de preferencia para la presentación del caso.\nElabora una Infografía en Canva donde represente los principales métodos de criptografía y las técnicas de protección de datos, tomando en cuenta sus ventajas y desventajas.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Desarrollo Lógico y Algoritmo",
  "grado": "10°",
  "horas": "5",
  "bachiller": "Tecnología Informática",
  "programa": "Desarrollo Lógico y Algoritmo 10° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Razonamiento lógico-matemático",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Conceptos de programación",
    "objetivos": "Identifica habilidades de pensamiento lógico y estructurado de forma eficiente mediante técnicas de algoritmos y diagramas de flujo, para representar datos de manera organizada.\nAnaliza los tipos de lenguajes de programación, su historia y clasificación según su utilidad, para comprender su aplicación en el desarrollo de software y facilitar la selección del lenguaje adecuado según el problema a resolver.\nExamina el funcionamiento de los traductores de lenguaje (compiladores, ensambladores e intérpretes) y los tipos de programas (fuente, objeto e interpretados) para comprender el proceso de conversión y ejecución de código, garantizando la correcta implementación de soluciones informáticas.",
    "temas": [
     {
      "tema": "Introducción a la lógica y el razonamiento",
      "conceptual": "Análisis y diseño de Algoritmos.\nRepresentación de los algoritmos en diagramas de flujo.\nManejo de datos (variables, constantes, tipos de datos).",
      "procedimental": "Aplicación de la lógica de razonamiento en la resolución de problemas algorítmicos.\nConfección de la secuencia de pasos de soluciones algorítmicas para problemas actuales.\nConfección de algoritmos y diagramas de flujo para la representación de pseudocódigos.",
      "actitudinal": "Valoración del pensamiento lógico como herramienta fundamental para el análisis crítico de problemas algorítmicos.",
      "indicadores": "Describe problemas computacionales que pueden resolverse mediante algoritmos.\nIdentifica y describe correctamente la función de los símbolos de un diagrama de flujo.\nReconoce el concepto de variable y constante en la resolución de problemas simples.",
      "actividades": "Elabora una ficha gráfica que muestre los pasos de un algoritmo para la solución de un problema.\nConstruye un esquema representativo de los conceptos de codificación, compilación y ejecución de un programa.\nEscribe los principales símbolos y sus funciones de un diagrama de flujo en el cuaderno.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Lenguajes informáticos o códigos fuente",
      "conceptual": "Concepto.\nHistoria y tipos de lenguajes.\nClasificación de lenguajes según su utilidad.\nLenguajes de cuarta generación (4GL).\nLenguajes naturales.",
      "procedimental": "Clasificación de la diversidad de lenguajes de programación para su aplicación en problemas computacionales.",
      "actitudinal": "Tolerancia de actitudes proactivas, responsables y éticas en el uso y desarrollo de lenguajes informáticos y códigos fuente.",
      "indicadores": "Identifica cronológicamente la evolución y los hitos principales en la evolución de los lenguajes de programación.",
      "actividades": "Lee el material proporcionado por el docente e incorpora variables y constantes en la solución algorítmica.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Traductores de lenguaje",
      "conceptual": "Compiladores.\nEnsambladores.\nIntérpretes.",
      "procedimental": "Comparación de traductores de lenguajes de programación para seleccionar el más adecuado en la ejecución de programas.",
      "actitudinal": "Apreciación de la utilidad de las etapas para la resolución de problemas.",
      "indicadores": "Comprende los conceptos básicos de los compiladores, ensambladores e intérpretes.",
      "actividades": "Confecciona una línea de tiempo donde se resalten los diversos hitos de los lenguajes de programación.\nConfecciona un cuadro comparativo sobre los diferentes tipos de lenguajes de programación, con la ayuda de material de apoyo.\nElabora una infografía que represente la función de los traductores de lenguajes.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Programas",
      "conceptual": "Fuentes.\nObjetos.\nInterpretados.",
      "procedimental": "Diferenciación de los conceptos de programa fuente, objeto e interpretado mediante el análisis de ejemplos prácticos.",
      "actitudinal": "Valoración de una actitud crítica y colaborativa en el diseño, uso y evaluación de programas informáticos.",
      "indicadores": "Propone una estrategia de desarrollo y distribución de software basada en las características de los programas fuente, objeto e intérprete.",
      "actividades": "Construye un Padlet que refleje la importancia y aportes de los programas según su clasificación (fuente, objeto e interpretado) y comparte el enlace.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Etapas para el desarrollo de problemas utilizando el computador",
    "objetivos": "Identifica las características del problema planteado y reconoce sus datos de entrada, proceso y salida, para aplicar un análisis eficiente en la resolución de problemas.\nUtiliza símbolos estandarizados para representar algoritmos mediante diagramas de flujo, con el fin de evidenciar la secuencia de instrucciones de manera clara.\nDesarrolla soluciones informáticas mediante la programación, incluyendo codificación, compilación, ejecución, prueba de escritorio y documentación de los programas, aplicando técnicas de algoritmos y diagramas de flujo para garantizar la correcta resolución y evaluación de problemas.",
    "temas": [
     {
      "tema": "Definición del problema",
      "conceptual": "Análisis, diseño y desarrollo del problema.\nPrueba de escritorio.\nProgramación.\nCodificación.\nCompilación.\nEjecución del programa.\nEvaluación de los resultados.\nDocumentación de los programas.\nAplicación de software de diagramación de flujo.",
      "procedimental": "Identificación de la secuencia de etapas en la resolución de problemas.",
      "actitudinal": "Apreciación de la utilidad de las etapas para la resolución de problemas.",
      "indicadores": "Reconoce las etapas para la solución de un problema mediante un lenguaje de programación.",
      "actividades": "Analiza las etapas de un problema, utilizando el computador como herramienta para reflejar el desarrollo de las fases de la solución.\nConstruye una matriz sobre los conceptos de codificación, compilación y ejecución de un programa.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Técnicas para el desarrollo lógico de problemas",
      "conceptual": "Algoritmos.\nDiagrama de flujo.",
      "procedimental": "Aplicación de las etapas de resolución de problemas para ejecutar soluciones de manera organizada.",
      "actitudinal": "Argumentación de los procesos para la solución de un problema.",
      "indicadores": "Evalúa la correcta aplicación de las etapas de solución de un problema mediante el uso de un lenguaje de programación y herramientas informáticas.\nDescribe y aplica las diversas técnicas utilizadas para plantear una solución de problemas correctamente.\nEscribe el nombre y la función de los diferentes símbolos de los diagramas de flujo presentados.",
      "actividades": "Aplica técnicas de algoritmos a partir de un problema para desarrollar lógicamente el enunciado de forma grupal.\nA partir de una lista de símbolos, escribe el nombre y la función del ideograma correspondiente.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Elementos básicos de un algoritmo",
    "objetivos": "Analiza los elementos básicos de algoritmos y pseudocódigos para comprender su estructura e importancia, con el fin de resolver problemas de manera eficiente mediante sistemas informáticos.\nAplica tipos de datos, variables, constantes, expresiones aritméticas y operadores lógicos en la construcción de algoritmos, con el fin de representar información de manera precisa y ejecutar operaciones correctamente dentro de un programa.\nDesarrolla sentencias básicas de asignación, lectura y escritura, realizando pruebas de escritorio para verificar la correcta ejecución de los programas y garantizar resultados confiables en la resolución de problemas informáticos.",
    "temas": [
     {
      "tema": "Pseudocódigo",
      "conceptual": "Definición.\nCaracterísticas.",
      "procedimental": "Comprensión del concepto de pseudocódigo para interpretar y aplicar algoritmos en la resolución de problemas.",
      "actitudinal": "Valoración del uso del pseudocódigo como una herramienta fundamental para el desarrollo lógico de soluciones computacionales.",
      "indicadores": "Analiza y crea algoritmos de la vida cotidiana, identificando entradas, procesos y salidas.",
      "actividades": "Investiga ejemplos de algoritmos de la vida cotidiana e identifica las entradas, procesos y salidas, reflejándolos en una presentación para su discusión.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Tipos de Datos",
      "conceptual": "Básicos.\nNuméricos.\nCarácter.\nLógico.\nDatos compuestos.\nArreglos.\nCadenas.\nVariables.\nConstantes.\nExpresiones aritméticas.\nOperadores aritméticos.\nOperadores lógicos.\nPrecedencia de operadores.",
      "procedimental": "Clasificación de los tipos de datos y su utilización para representar información de manera correcta en algoritmos.\nAplicación de los datos compuestos para organizar y manipular información dentro de algoritmos.\nSimulación de operadores aritméticos para realizar cálculos y resolver problemas en algoritmos.",
      "actitudinal": "Apreciación del uso de las sentencias de entrada y salida de un algoritmo.\nDemostración de interés por los elementos básicos de un algoritmo.",
      "indicadores": "Clasifica diversos tipos de datos y los utiliza en algoritmos.\nDescribe el concepto de datos compuestos, variables y constantes.\nEvalúa expresiones tomando en cuenta el orden de precedencia de los operadores.",
      "actividades": "Observa una lista de datos proporcionada por el docente y los clasifica de acuerdo con su tipo.\nInvestiga el concepto de datos compuestos, variables y constantes en un problema.\nDesarrolla problemas proporcionados por el docente tomando en cuenta el orden de precedencia de los operadores.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Sentencias básicas",
      "conceptual": "Asignación.\nLectura.\nEscritura.\nPrueba de escritorio.",
      "procedimental": "Aplicación de sentencias de entrada y salida y realización de prueba de escritorio para verificar la correcta ejecución de un problema.",
      "actitudinal": "Valoración de la importancia de reconocer los elementos de entrada y salida para la solución efectiva de un problema.",
      "indicadores": "Analiza problemas aplicando sentencias básicas de entrada y salida, variables, asignaciones, operadores y tipos de datos mediante la prueba de escritorio.",
      "actividades": "Desarrolla algoritmos o pseudocódigos utilizando sentencias de entrada y salida, variables, asignaciones, operadores y tipos de datos, comprobando los resultados mediante la prueba de escritorio.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Estructuras básicas",
    "objetivos": "Aplica estructuras condicionales y repetitivas para construir algoritmos eficientes, con la finalidad de resolver problemas de programación utilizando la sintaxis adecuada.\nAnaliza las estructuras condicionales (decisión simple, doble y múltiple) para identificar su funcionamiento y determinar la lógica más adecuada en la solución de problemas de programación.\nExamina las estructuras repetitivas (contadores, acumuladores y sentencias Sentencia “mientras” y “para”) para evaluar la eficiencia de los bucles en la resolución de problemas y optimizar la ejecución de algoritmos.",
    "temas": [
     {
      "tema": "Estructuras condicionales",
      "conceptual": "Decisión simple.\nDecisión doble.\nDecisión múltiple.",
      "procedimental": "Aplicación de sentencias en estructuras de control para la toma de decisiones en la resolución de problemas.",
      "actitudinal": "Valoración del uso adecuado de los elementos básicos del algoritmo.",
      "indicadores": "Construye la estructura, su funcionalidad y flujo de ejecución de una sentencia condicional.",
      "actividades": "Diseña algoritmos y diagramas de flujo eficientes que integren estructuras de decisión simples, dobles y múltiples.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Estructuras repetitivas",
      "conceptual": "Contadores.\nAcumuladores.",
      "procedimental": "Aplicación de la sintaxis de estructuras de control para resolver problemas de programación de manera eficiente.",
      "actitudinal": "Apreciación de la importancia del desarrollo de algoritmos en la solución de problemas.",
      "indicadores": "Diseña diagramas de flujo que representen adecuadamente las decisiones que requieren el uso de sentencias condicionales.",
      "actividades": "Resuelve algoritmos mediante diagramas de flujo y pseudocódigos para dar solución a problemas utilizando diferentes estructuras condicionales.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Sentencias repetitivas",
      "conceptual": "Sentencia “mientras”.\nSentencia “para”.",
      "procedimental": "Clasificación y aplicación de las diferentes sentencias repetitivas para controlar la ejecución de bucles en algoritmos.",
      "actitudinal": "Toma de conciencia del uso adecuado de sentencias para la solución de problemas.",
      "indicadores": "Identifica la ejecución de un diagrama de flujo utilizando las variables de forma clara y un uso adecuado de los contadores y acumuladores para la solución de un problema.\nConstruye programas sencillos utilizando ciclos Sentencia “mientras” y “para”, con el uso de contadores y acumuladores.",
      "actividades": "Comprueba los resultados mediante la prueba de escritorio, codificación y ejecución del problema.\nRepresenta en diagramas de flujo y pseudocódigo las sentencias repetitivas controladas por contador y acumulador.",
      "obj": [
       0,
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Configuración y Administración de Sistemas Operativos",
  "grado": "10°",
  "horas": "3",
  "bachiller": "Tecnología Informática",
  "programa": "Configuración y Administración de Sistemas Operativos 10° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos, instalación y configuración de los sistemas operativos",
    "objetivos": "Describe los fundamentos de los sistemas operativos desarrollando habilidades prácticas para su instalación y configuración básica, con el fin de garantizar su funcionamiento eficiente y seguro en distintos entornos informáticos.\nEjecuta la instalación y configuración de diversos sistemas operativos con calidad utilizando tecnologías emergentes para mejorar la funcionalidad de los sistemas informáticos, en entornos reales y virtuales.\nValora la importancia de los sistemas operativos en el funcionamiento de los equipos informáticos, reconociendo su rol en la gestión de recursos, mediante el análisis comparativo de sus características, para sus usos y contribución al entorno tecnológico.",
    "temas": [
     {
      "tema": "Generalidades de los sistemas operativos (SO)",
      "conceptual": "Concepto y antecedentes.\nEstructura general de un S.O.\nTipos de sistemas operativos.\nFunciones básicas.\nGestión de procesos.\nGestión de memoria.\nGestión de dispositivos de entrada / salida.\nGestión de archivos.\nInterfaz de usuarios.",
      "procedimental": "Descripción de conceptos, antecedentes, estructura y tipos de los Sistemas Operativos, así como sus funciones básicas.",
      "actitudinal": "Valora la importancia de los sistemas operativos y sus funciones básicas, como parte esencial para el funcionamiento eficiente y seguro de los dispositivos tecnológicos.",
      "indicadores": "Define de manera oral y escrita los conceptos fundamentales de SO y sus antecedentes históricos.\nIdentifica los aspectos sobresalientes de los SO, estructura y las funciones básicas, en el computador.",
      "actividades": "Investiga los conceptos y antecedentes históricos de los SO y los plasma en una línea de tiempo utilizando herramientas digitales, para compartir en clase.\nElabora un cuadro comparativo acerca de los SO, tipos, características, estructura y funciones básicas, apoyado con el uso de herramientas emergentes.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Instalación de un sistema operativo (SO)",
      "conceptual": "Tipos de instalación.\nLimpia (desde cero).\nActualización (sobre una versión anterior).\nDual boot (dos sistemas operativos diferentes en un mismo equipo).\nRequisitos y dispositivos de arranque.\nMínimo y recomendado (hardware).\nBIOS / UEFI, arranque desde USB, CD, otros medios.\nCreación de particiones para la instalación de un sistema.\nInstalación de sistemas operativos.\nInstalación de Linux (Ubuntu, Mint, Debian, etc.).\nInstalación de Windows.\nInstalación y configuración de controladores.",
      "procedimental": "Ejecución de la Instalación del Sistema Operativo, según los diferentes tipos, requisitos y dispositivos de arranque, con apoyo de las diversas tecnologías emergentes.\nIdentificación y comparación de los requisitos mínimos y recomendados para instalar distintos sistemas operativos.\nVerificación del equipo para ver si cumple con los requisitos necesarios antes de proceder con una instalación.\nEjecución del proceso de instalación de sistemas operativos Linux (Ubuntu, Mint, Debian) y Windows, siguiendo los pasos técnicos, requisitos y configuraciones básicas del sistema.\nConfiguración de parámetros iniciales del sistema operativo durante la instalación (idioma, zona horaria, usuario, particiones y tipo de instalación), asegurando su correcto funcionamiento.\nAplicación de los procedimientos básicos de la Configuración del Sistema Operativo y los controladores requeridos para el funcionamiento del equipo.",
      "actitudinal": "Fomenta una actitud de curiosidad y exploración hacia la estructura y funcionamiento interno de los SO, con el interés de comprender cómo gestionan los recursos del sistema.\nMuestra responsabilidad y cuidado durante el proceso de instalación y configuración de sistemas operativos asegurando la protección de la información y la integridad del equipo.\nResponsabilidad en la manipulación de dispositivos de arranque y durante el proceso de instalación del sistema operativo, orientada a la prevención de errores y pérdida de información.\nDisposición para seguir procedimientos técnicos establecidos durante la instalación de sistemas operativos, demostrando orden, cuidado y respeto por las normas de seguridad informática.\nValoración de la importancia de la instalación correcta del sistema operativo como base para el rendimiento, estabilidad y seguridad del equipo.\nMuestra responsabilidad y cuidado durante el proceso de instalación y configuración de sistemas operativos, asegurando la protección de la información y la integridad del equipo.",
      "indicadores": "Maneja los procedimientos básicos para la instalación del SO, identificando los tipos de instalación y requisitos básicos del sistema para un SO determinado.\nValora la importancia de verificar los requisitos mínimos y recomendados de hardware antes de instalar un sistema operativo, demostrando responsabilidad en la preparación del equipo.\nAsume una actitud responsable y cuidadosa en la configuración del BIOS/UEFI y en el uso de dispositivos de arranque, respetando los procedimientos técnicos y normas de seguridad.\nRealiza la instalación de un sistema operativo Linux o Windows en un equipo físico o virtual, siguiendo correctamente las etapas del proceso.\nConfigura adecuadamente los parámetros básicos del sistema operativo durante la instalación, evidenciando comprensión del procedimiento.\nVerifica el correcto funcionamiento del sistema instalado mediante pruebas básicas de inicio, acceso de usuario y reconocimiento de dispositivos.\nManeja los procedimientos básicos en la instalación y configuración del SO en distintos dispositivos de arranque y verifica la compatibilidad de controladores y requisitos de red, aplicando tecnologías emergentes.",
      "actividades": "Investiga sobre los procedimientos, tipos de instalación y requisitos de los SO; y elabora una lista de cotejo con los pasos y requerimientos para la instalación del SO, y comparte en grupo.\nInstala un SO en la computadora con el apoyo de las tecnologías emergentes y elabora un acta de verificación de instalación de SO, que confirma su buen funcionamiento y configuración.\nPráctica de laboratorio.\nRealiza la instalación de un sistema operativo Linux o Windows en un equipo físico o máquina virtual, documentando el proceso paso a paso.\nInforme técnico de instalación:\nElaboración de un informe que incluya:\nTipo de sistema operativo instalado, requisitos del equipo, tipo de instalación realizada, capturas del antes y después, conclusiones y reflexión sobre la experiencia.\nLista de cotejo / rúbrica.\nEvaluación del proceso de instalación considerando el seguimiento de pasos, configuración correcta y uso responsable de los recursos.\nConfigura los componentes básicos de los Sistemas Operativos; y realiza un informe donde documenta el tipo de instalación, requisitos, dispositivos de arranque utilizados, configuración de controladores, así como registro de incidencias y soluciones para futuras instalaciones.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Administración de recursos y mantenimiento de los sistemas operativos",
    "objetivos": "Administra los recursos del sistema operativo, mediante el uso de tecnologías emergentes con la finalidad de optimizar el rendimiento y eficiencia de los recursos fundamentales del Sistema.\nAplica prácticas de mantenimiento con el apoyo de herramientas de diagnóstico y actualización que aseguren el funcionamiento óptimo del sistema operativo.\nValora la importancia de la administración y mantenimiento de los Sistemas Operativos, mediante la exploración de herramientas inteligentes (IA) con el propósito de comprender su impacto en la eficiencia, prevención de errores y evaluación de la administración de Sistemas.",
    "temas": [
     {
      "tema": "Administración de Recursos del sistema",
      "conceptual": "Organización del sistema.\nProcesos y multitarea.\nAdministración de dispositivos y periféricos.\nMonitoreo del rendimiento (CPU, disco).",
      "procedimental": "Administración de los recursos del SO y la organización del Sistema; incluyendo la instalación, configuración y control de dispositivos periféricos como impresoras, discos duros, y otros hardware, asegurando su correcto funcionamiento.\nConfiguración y gestión de procesos multitareas, aprendiendo a crear, suspender, reanudar y finalizar procesos, así como a entender la asignación de recursos en un entorno multitarea.",
      "actitudinal": "Fomenta una actitud de responsabilidad y cuidado en la gestión de los recursos del sistema operativo, reconociendo su importancia para el buen funcionamiento del equipo.",
      "indicadores": "Administra de manera eficiente los recursos del SO, identificando su estructura y organización, así como la correcta instalación, configuración y control de dispositivos periféricos garantizando su óptimo funcionamiento y disponibilidad para el usuario.\nManeja de manera efectiva la configuración y gestión de procesos multitarea del SO, como creación, suspensión, reanudación, finalización de procesos, y verificación de la asignación de recursos y monitoreo del SO.",
      "actividades": "Taller de instalación de dispositivos, donde verifica la compatibilidad del hardware y actualiza los controladores de los periféricos; además, elabora una bitácora de los dispositivos instalados, pasos de instalación, problemas encontrados y soluciones.\nRealiza práctica guiada sobre la configuración y gestión de procesos del SO (abrir, crear procesos, suspender, reanudar y finalizar), a su vez observa y registra el consumo de recursos de dos procesos distintos y compara cómo el sistema asigna CPU y memoria.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Administración del almacenamiento",
      "conceptual": "Sistemas de archivos.\nParticiones y formatos (FAT32, NTFS, EXT4, etc.).\nHerramientas de análisis de espacio.\nCompresión y limpieza de disco.",
      "procedimental": "Aplicación de herramientas de gestión eficiente de la administración del almacenamiento en sistemas operativos, incluyendo la creación y mantenimiento de particiones, sistemas de archivos, análisis de espacio, compresión y limpieza de disco, mediante el uso de herramientas inteligentes (IA), así como también buenas prácticas que le permitan optimizar el rendimiento del equipo aplicados en casos prácticos y resolución de problemas en el aula.",
      "actitudinal": "Valora la importancia de la actualización y aprendizaje continuo sobre nuevas tecnologías y mejores prácticas en la gestión de procesos del SO, para optimizar su uso y seguridad.",
      "indicadores": "Crea y gestiona particiones en un disco duro mediante herramientas del SO y además realiza análisis de espacio en disco con herramientas nativas e inteligentes, aplicaciones con IA de predicción de uso.",
      "actividades": "Realiza informe técnico sobre las acciones de creación de particiones, asignación de sistemas de archivos y análisis de espacio en disco con herramientas nativas e inteligentes; demostrando el trabajo realizado apoyado en capturas del antes y después, conclusiones y reflexión sobre las ventajas del análisis inteligente vs. tradicional.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Mantenimiento del Sistema Operativo",
      "conceptual": "Mantenimiento preventivo y correctivo.\nLiberación de espacio, limpieza de archivos temporales.\nHerramientas de reparación de sistemas.\nDesfragmentación y optimización de disco.\nDiagnóstico de hardware mediante software del sistema.\nCopias de seguridad (backup) y recuperación.\nScripts básicos de mantenimiento.",
      "procedimental": "Ejecución correcta de tareas de mantenimiento preventivo y correctivo (liberación de espacio, reparación, desfragmentación, diagnóstico y respaldo), aplicando buenas prácticas en el cuidado del sistema operativo.",
      "actitudinal": "Valorar la importancia de la prevención y la planificación en el mantenimiento del sistema, promoviendo prácticas que eviten fallas y prolonguen la vida útil del equipo.",
      "indicadores": "Ejecuta tareas de compresión, limpieza de disco, desfragmentación, reparación y otras acciones de mantenimiento utilizando los utilitarios del sistema operativo, y compara su efectividad con herramientas de optimización asistidas por IA.",
      "actividades": "Elabora una bitácora documentando las tareas de mantenimiento realizadas al SO como particiones creadas, sistemas de archivos implementados y resultados de optimización del SO.\nProyecto interdisciplinario.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Seguridad de los sistemas operativos",
    "objetivos": "Comprende los principios básicos de seguridad del Sistema Operativo, identificando los criterios de seguridad para la protección de los recursos del Sistema.\nAplica principios y prácticas de ciberseguridad en los Sistemas Operativos, mediante la configuración de contraseñas, permisos, copias de seguridad para prevenir accesos no autorizados y mantener la integridad del sistema.\nValora la importancia de la ética digital en la administración de Sistemas Operativos, analizando los principios de confidencialidad, integridad y disponibilidad de la información, para actuar con responsabilidad en el uso de los recursos.",
    "temas": [
     {
      "tema": "Introducción a la seguridad",
      "conceptual": "Tipos de cuenta de usuario.\nAdministración estándar, invitado.\nDiferencias en privilegios y permisos.",
      "procedimental": "Aplicación correcta de los privilegios y permisos en la creación y administración de cuentas de usuarios según los niveles establecidos.",
      "actitudinal": "Fomenta una actitud responsable y consciente al gestionar cuentas de usuario y sus privilegios, promoviendo el uso seguro, ético y adecuado de los recursos del sistema operativo.",
      "indicadores": "Identifica y utiliza correctamente los diferentes tipos de cuentas de usuario y sus privilegios, aplicando configuraciones básicas de seguridad para garantizar el uso adecuado del sistema operativo.",
      "actividades": "Cuestionario corto sobre conocimientos previos acerca de cuentas de usuario y privilegios.\nPráctica guiada:\nCrear una cuenta de usuario (administrador, estándar o invitado) en un ambiente simulado o máquina virtual.\nAnálisis de caso:\nPresentar un escenario ficticio (ej.: laboratorio de informática) y pedir al estudiante que asigne qué tipo de cuenta debe utilizar cada usuario.\nMiniproyecto:\nDiseñar una política básica de cuentas y permisos para “una pequeña empresa”.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Permisos y políticas de seguridad",
      "conceptual": "Lectura, escritura y ejecución.\nPolíticas de contraseñas seguras.\nCopias de seguridad.\nControl de acceso.",
      "procedimental": "Implementación de políticas de seguridad en el sistema, aplicando contraseñas seguras, control de acceso y copias de seguridad.",
      "actitudinal": "Fomenta una actitud responsable y preventiva en la aplicación de permisos, políticas de seguridad, contraseñas seguras y controles de acceso, valorando la protección de la información y el uso ético de los recursos del sistema.",
      "indicadores": "Configura y aplica de manera adecuada permisos, políticas de contraseñas, copias de seguridad y controles de acceso, demostrando comprensión de las medidas fundamentales para la protección de la información.",
      "actividades": "Proyecto práctico:\nConfigurar permisos, crear una contraseña segura, realizar un respaldo y aplicar una regla de control de acceso.\nEntregar evidencias (capturas + explicación).\nResolución de caso:\nSe presenta una situación de seguridad (por ejemplo, un usuario accedió a un archivo sin permiso) y el estudiante debe proponer soluciones aplicando los conceptos del tema.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Ciberseguridad Básica",
      "conceptual": "Identificación de Virus.\nPrevención de Ataques.\nUso de firewalls.",
      "procedimental": "Ejecución de acciones básicas de ciberseguridad y prácticas de protección contra amenazas comunes, como virus y ataques de red, promoviendo un uso responsable y seguro.",
      "actitudinal": "Muestra una actitud de conciencia y precaución ante los riesgos de la ciberseguridad, valorando la importancia de proteger la información personal y la de otros.",
      "indicadores": "Reconoce las amenazas más comunes de ciberseguridad y describe medidas de prevención y protección básicas; haciendo uso de prácticas de seguridad y además verifica la detección de virus o accesos sospechosos en red.",
      "actividades": "Estudio de caso:\nAnalizar un ejemplo real o simulado de una organización donde una mala asignación de permisos haya generado un problema de seguridad.\nElabora una bitácora de buenas prácticas de protección y prevención para la seguridad del equipo, mediante la instalación y actualización de antivirus, configuración de firewall y la creación de contraseñas seguras evaluadas con herramientas de verificación de fortaleza.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Ética digital",
      "conceptual": "Confidencialidad, integridad y disponibilidad.\nUso ético de cuentas y recursos compartidos.\nResponsabilidades del administrador del sistema.",
      "procedimental": "Análisis de situaciones relacionadas con la ética digital, resolviendo casos simulados de uso indebido de la información, aplicando principios éticos.",
      "actitudinal": "Valora la importancia de la aplicación de prácticas seguras y ética digital, para garantizar la integridad del sistema.",
      "indicadores": "Interioriza los principios de la ética digital y las normas relacionadas con el uso responsable de la información.",
      "actividades": "Revisa bibliografía sobre ética digital e identifica los principios más importantes, para elaborar un esquema con ejemplos concretos de su aplicación.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Tecnología de la Información",
  "grado": "11°",
  "horas": "4",
  "bachiller": "Humanidades",
  "programa": "Tecnología de la Información 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos de tecnología multimedia",
    "objetivos": "Explica la evolución de la tecnología multimedia y sus componentes, identificando su relación con los principios de diseño visual, el sonido y el video digital, para fundamentar la planificación de un proyecto multimedia.\nDiseña composiciones multimedia simples integrando texto, imagen, audio y video, aplicando los principios CARP y los formatos adecuados de medios digitales, con el fin de transmitir mensajes claros y atractivos que respondan a los objetivos comunicativos del proyecto.\nDesarrolla un proyecto multimedia básico, editando de forma creativa los elementos visuales y sonoros, y aplicando estrategias de pensamiento computacional para la descomposición de medios, considerando la correcta utilización de componentes visuales, auditivos y narrativos, así como la coherencia entre ellos, el cumplimiento de estándares técnicos y la adecuación al público objetivo.",
    "temas": [
     {
      "tema": "Introducción a la tecnología multimedia y sus componentes",
      "conceptual": "Definición.\nHistoria y evolución de los entornos multimedia.\nComponentes básicos: texto, imagen, audio, video, interacción.\nPensamiento computacional: descomposición de medios.",
      "procedimental": "Exploración de los conceptos clave de la tecnología multimedia desde la vida cotidiana del estudiante.\nReconocimiento de la evolución histórica de los entornos multimedia mediante análisis reflexivo.\nIdentificación de los componentes esenciales de un entorno multimedia con sentido práctico.\nDescomposición de medios digitales como estrategia básica del pensamiento computacional.",
      "actitudinal": "Valoración de la evolución de la tecnología multimedia y sus aplicaciones actuales.\nApreciación de los componentes multimedia como medios de comunicación digital.\nInteriorización de los principios del diseño visual como base de la expresión gráfica.",
      "indicadores": "Analiza cómo interactúan los componentes básicos de la tecnología multimedia (texto, imagen, audio, video, interacción), mediante ejemplos en clase y actividades prácticas.\nExplica la evolución de los entornos multimedia a través de una línea de tiempo digital.\nRelaciona el concepto de pensamiento computacional con la descomposición de medios en un cuadro comparativo escrito o digital.",
      "actividades": "Proyecto Interdisciplinario:\nMapeo y Documentación Multimedia del Patrimonio Histórico Local.\nConstruye una línea de tiempo digital sobre la evolución de la multimedia en un programa de presentaciones, aplicando abstracción al elegir los hitos más relevantes.\nClasifica los componentes de la multimedia (texto, imagen, audio, video, interacción), en un mapa mental digital, aplicando descomposición de medios.\nRelaciona el pensamiento computacional con la multimedia al analizar un recurso audiovisual y registrar en un documento digital cómo se descomponen sus elementos.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Diseño visual y comunicación digital",
      "conceptual": "Principios básicos de diseño gráfico (contraste, alineación, repetición, proximidad – CARP).\nTipos de imágenes: mapa de bits y vectoriales.\nIntroducción al diseño.",
      "procedimental": "Aplicación de los principios del diseño gráfico (CARP) en actividades escolares digitales.\nClasificación de imágenes digitales (mapa de bits y vectoriales) según su estructura.\nOrganización de los elementos visuales para mejorar la comunicación en entornos digitales.\nInterpretación de conceptos básicos del diseño para fortalecer la expresión gráfica.",
      "actitudinal": "Valoración entre tipos de imágenes y su función comunicativa.\nReflexión sobre la influencia del sonido y el video en la experiencia multimedia.\nInteriorización de los principios del diseño visual como base de la expresión gráfica.",
      "indicadores": "Aplica los principios CARP (contraste, alineación, repetición, proximidad) en la elaboración de un afiche digital simple.\nClasifica los tipos de imágenes (mapa de bits y vectoriales) a través de un ejercicio de análisis de ejemplos en formato digital.\nDiseña una composición digital utilizando softwares de diseño gráfico básicos.",
      "actividades": "Identifica patrones de uso de la multimedia en la vida escolar al elaborar un diagrama comparativo en un procesador de texto.\nExplica en un foro virtual educativo la importancia de la multimedia, ejemplificando con situaciones escolares y sociales.\nDiseña un afiche digital escolar en un programa de diseño gráfico aplicando los principios CARP, utilizando abstracción para priorizar información esencial.\nClasifica imágenes de mapa de bits y vectoriales en un ejercicio de análisis en un procesador de texto, justificando sus diferencias.\nAplica descomposición al planear un afiche para una campaña escolar: primero organiza el texto, luego selecciona imágenes, después colores y, finalmente, la disposición visual.\nEvalúa ejemplos de afiches en un documento digital colaborativo, identificando patrones repetitivos de errores o aciertos en su diseño.\nCrea un collage digital con imágenes relacionadas a la escuela en un programa de edición gráfica, aplicando contraste y proximidad, y explicando cómo estas decisiones comunican el mensaje.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Sonido y video como expresiones multimedia",
      "conceptual": "Elementos del sonido digital (frecuencia, canal, efectos).\nFormatos de video/audio, códecs y resolución.\nEdición de audio.",
      "procedimental": "Exploración de los elementos del sonido digital como medios de expresión.\nInterpretación de las propiedades de formatos de audio y video para su uso responsable.\nManipulación inicial de archivos de sonido con fines educativos.\nComparación de códecs y resoluciones básicas en la construcción de contenidos.",
      "actitudinal": "Valoración en el uso del sonido digital como una forma de enriquecer la comunicación educativa.\nAceptación de una actitud crítica al seleccionar formatos de audio y video adecuados al propósito comunicativo.\nValoración en la iniciativa al editar y mejorar archivos de sonido con fines académicos.\nComprensión sobre la importancia técnica de los códecs y resoluciones en la calidad del contenido multimedia.\nReflexión sobre la manera en que sonido e imagen influyen en la percepción de los mensajes digitales.",
      "indicadores": "Distingue los elementos del sonido digital (frecuencia, canal, efectos), mediante la escucha y análisis de fragmentos de audio.\nCompara diferentes formatos de audio y video (mp3, wav, mp4, avi, entre otros) en un cuadro comparativo elaborado en procesadores de texto.\nEdita un clip de audio con un programa básico disponible, aplicando al menos un efecto y una mejora de calidad.",
      "actividades": "Analiza un clip de audio escolar en un reproductor digital, identificando sus elementos técnicos: frecuencia, canal y efectos (descomposición).\nCompara diferentes formatos de audio y video en un cuadro comparativo elaborado en un procesador de texto, reconociendo patrones de ventajas y limitaciones.\nEdita un archivo de audio en un programa de edición de sonido, aplicando al menos un efecto y registrando el algoritmo de pasos seguidos.\nEvalúa un video educativo utilizando una rúbrica grupal en un documento digital compartido, valorando la coherencia entre imagen, sonido y narrativa.\nCrea un video corto escolar con apoyo de un programa de edición de video, aplicando abstracción para que el mensaje sea breve y claro.",
      "obj": [
       0,
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Producción digital",
    "objetivos": "Analiza los principios fundamentales de la producción digital, incluyendo las fases del proceso creativo, los tipos de contenidos multimedia y los conceptos básicos sobre derechos de autor y licencias digitales.\nAplica herramientas tecnológicas para diseñar y editar productos digitales como videos, podcast, infografías, imágenes y presentaciones interactivas, respetando los criterios técnicos y estéticos básicos.\nCrea productos digitales originales e integrados que combinen elementos visuales, sonoros y narrativos, empleando narrativas digitales y recursos multimedia con responsabilidad ética y respeto por la propiedad intelectual.",
    "temas": [
     {
      "tema": "Fundamentos de la Producción Digital",
      "conceptual": "Concepto de producción digital: definición, importancia y aplicaciones.\nTipos de contenidos digitales: audiovisuales, gráficos, sonoros, interactivos.\nFases de la producción digital: preproducción, producción y postproducción.\nHerramientas y plataformas comunes para la creación digital.",
      "procedimental": "Identificación y análisis del concepto de producción digital, valorando su importancia en distintos contextos y ejemplificando sus aplicaciones prácticas.\nClasificación y descripción de los distintos tipos de contenidos digitales (audiovisuales, gráficos, sonoros e interactivos), reconociendo sus características y funciones específicas.\nIdentificación, organización y descripción de las fases del proceso de producción digital (preproducción, producción y postproducción), reconociendo las actividades clave de cada etapa.\nExploración y utilización básica de herramientas y plataformas digitales destinadas a la creación de contenidos, reconociendo sus funciones y posibilidades en distintos contextos.",
      "actitudinal": "Valoración del proceso creativo como una secuencia estructurada y reflexiva en la producción digital.\nRespeto por los derechos de autor y las licencias digitales, reconociendo su importancia en la creación y distribución de contenidos.\nResponsabilidad en el uso de herramientas digitales, aplicando criterios técnicos y éticos adecuados al concepto.\nApreciación del diseño digital como una forma de comunicación visual significativa y funcional.",
      "indicadores": "Explica los tipos de contenidos digitales (audiovisuales, gráficos, sonoros e interactivos), mediante ejemplos en una presentación visual creada con una herramienta de diseño.\nAnaliza las fases del proceso de producción digital (preproducción, producción y postproducción), comparando sus funciones y objetivos en un organizador gráfico.\nUtiliza herramientas digitales de edición o creación de contenido para desarrollar una pieza digital básica durante la fase de producción de un proyecto grupal.",
      "actividades": "Realiza un mapa conceptual sobre los tipos de contenidos digitales y sus aplicaciones en contextos educativos.\nElabora un tutorial sencillo explicando una fase del proceso de producción digital con ejemplos visuales.\nCompara dos plataformas de creación digital y argumenta cuál es más adecuada para cada fase del proceso.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Diseño de contenidos narrativos",
      "conceptual": "Principios básicos de la narrativa digital.\nStorytelling visual y sonoro: estructura, guion y recursos expresivos.\nRedacción de guiones para diferentes medios (video, podcast, presentaciones).\nUso de herramientas digitales para la guionización y esquematización de ideas (mindmaps, guiones técnicos).",
      "procedimental": "Identificación y aplicación de los principios básicos de la narrativa digital, reconociendo su importancia en la creación de mensajes coherentes, atractivos y significativos.\nDiseño y estructuración de narrativas visuales y sonoras, mediante el uso de guiones y recursos expresivos, considerando la secuencia lógica y emocional del mensaje.",
      "actitudinal": "Responsabilidad en el uso de herramientas tecnológicas, aplicando criterios técnicos y estéticos adecuados al contexto.\nActitud crítica y ética frente al contenido que se crea, consume y comparte en entornos digitales.\nValoración de la narrativa digital como medio de comunicación significativo y responsable.\nCompromiso con la claridad y coherencia de los guiones narrativos.",
      "indicadores": "Describe los principios básicos de la narrativa digital a través de un resumen estructurado que destaque sus elementos esenciales.\nElabora un guion narrativo que integre recursos visuales y sonoros, adaptado a un medio específico como video, podcast o presentación.\nOrganiza ideas narrativas mediante esquemas o mapas conceptuales, estructurando la historia de forma lógica antes del proceso de guionización.",
      "actividades": "Resume los principios de la narrativa digital en una presentación multimedia comentada.\nEscribe y estructura un guion narrativo para un podcast o video educativo, integrando recursos visuales y sonoros.\nAnaliza la estructura de un guion narrativo ajeno e identifica sus recursos expresivos, secuencia lógica y emocional.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Producción de Videos Educativos y Promocionales",
      "conceptual": "Tipos de videos: informativos, educativos, promocionales, tutoriales.\nTécnicas de grabación con dispositivos móviles o cámaras básicas.\nEdición de video: cortes, transiciones, efectos, música y subtítulos.\nHerramientas de edición accesibles.",
      "procedimental": "Elaboración de guiones adaptados a distintos formatos narrativos (video, podcast, presentaciones), aplicando criterios de claridad, ritmo y adecuación al medio.\nUtilización de herramientas digitales para la planificación y esquematización de contenidos narrativos, mediante mapas mentales, guiones técnicos u organizadores gráficos.",
      "actitudinal": "Apreciación del diseño digital como una forma de comunicación visual significativa y funcional.\nResponsabilidad en el uso de herramientas tecnológicas, aplicando criterios técnicos y estéticos adecuados al contexto.\nCompromiso con la calidad comunicativa y ética de los productos audiovisuales.\nColaboración activa en proyectos de producción audiovisual en equipo.\nRespeto por los derechos de autor al incorporar música, imágenes y recursos en los videos.",
      "indicadores": "Identifica los tipos de videos digitales (informativos, educativos, promocionales, tutoriales) mediante una clasificación escrita con ejemplos reales.\nGraba un video breve con fines educativos o promocionales utilizando un dispositivo móvil o cámara básica, aplicando técnicas básicas de encuadre y sonido.\nEdita un video integrando cortes, transiciones, efectos, música y subtítulos, con una herramienta digital accesible, como parte de un proyecto colaborativo.",
      "actividades": "Clasifica los distintos tipos de video educativo según su propósito en una tabla comparativa con ejemplos.\nGraba un video educativo aplicando técnicas básicas de grabación y edición (encuadre, audio, iluminación).\nDesarrolla un video promocional completo para un producto o idea educativa, integrando narración, efectos y subtítulos.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Producción de podcast y audio narrativo",
      "conceptual": "Introducción al formato podcast: características, estructura, tipos.\nGrabación de voz: entonación, modulación, claridad.\nUso de software de edición de audio.\nPublicación y difusión en plataformas digitales.",
      "procedimental": "Identificación y análisis de las características, estructura y tipos de podcast.\nEjercitación de técnicas de grabación de voz (entonación, modulación, claridad).\nUtilización básica de programas de edición de audio para organizar y enriquecer grabaciones.\nAplicación de procedimientos para la publicación y difusión en plataformas digitales (formatos, metadatos, derechos de autor).",
      "actitudinal": "Respeto por los derechos de autor y las licencias digitales en la creación y distribución de contenidos.\nValoración de la claridad y expresividad en la comunicación oral para la audiencia.\nResponsabilidad en la publicación de materiales digitales, cuidando aspectos técnicos y legales.\nCompromiso con la autenticidad del mensaje y la creación de contenido original.\nApreciación del diseño digital como forma de comunicación visual significativa y funcional.",
      "indicadores": "Explica las características y estructura del formato podcast mediante una infografía descriptiva.\nGraba un audio narrativo empleando técnicas adecuadas de entonación, modulación y claridad en un entorno controlado.\nProduce un podcast con edición básica de audio y lo publica en una plataforma digital, considerando su formato y tipo de audiencia.",
      "actividades": "Elabora una infografía sobre la estructura de un podcast y sus elementos técnicos clave.\nGraba un fragmento de podcast con claridad y entonación adecuada para su público objetivo.\nEvalúa su propio podcast y el de un compañero usando una rúbrica que incluya aspectos técnicos, expresivos y de contenido.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Creación de infografías y material visual",
      "conceptual": "Fundamentos del diseño gráfico aplicados a la educación digital.\nTipos de infografías: comparativas, estadísticas, cronológicas, explicativas.\nPrincipios de diseño: contraste, alineación, repetición y proximidad.\nHerramientas digitales para infografías.",
      "procedimental": "Aplicación de los principios de contraste, alineación, repetición y proximidad en la construcción de material visual claro, atractivo y coherente.\nExploración y uso funcional de herramientas digitales para la creación de infografías, integrando textos, gráficos e íconos de manera estratégica.",
      "actitudinal": "Responsabilidad en el diseño de infografías educativas, priorizando la claridad y evitando la sobrecarga informativa.\nValoración de la estética y la precisión como componentes que refuerzan la comunicación efectiva.\nActitud crítica frente al uso de recursos gráficos, respetando licencias y evitando la desinformación.",
      "indicadores": "Distingue los tipos de infografías (comparativas, estadísticas, cronológicas, explicativas) mediante una tabla comparativa con ejemplos visuales.\nDiseña una infografía educativa aplicando principios de contraste, alineación, repetición y proximidad para comunicar información de manera clara.\nEvalúa la efectividad visual y comunicativa de una infografía educativa aplicando criterios de diseño gráfico en un ejercicio de retroalimentación grupal.",
      "actividades": "Clasifica distintos tipos de infografías según su propósito en una actividad de selección múltiple con justificación.\nDiseña una infografía educativa sobre un tema libre, aplicando los principios del diseño gráfico.\nParticipa en una sesión de crítica visual grupal, donde se analicen infografías de compañeros aplicando una rúbrica.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Presentaciones Interactivas",
      "conceptual": "Diferencias entre presentaciones tradicionales y presentaciones interactivas.\nDiseño de presentaciones que integren narrativas, multimedia e interactividad.\nHerramientas digitales.\nInserción de contenido multimedia (audio, video, formularios, enlaces, etc.).",
      "procedimental": "Análisis comparativo entre presentaciones tradicionales y presentaciones interactivas, identificando sus características, funcionalidades y objetivos comunicativos.\nDiseño estructurado de presentaciones interactivas que integren elementos narrativos, recursos multimedia y mecanismos de participación activa del usuario.\nAplicación de técnicas para la inserción de contenido multimedia en presentaciones digitales, utilizando herramientas interactivas para enriquecer la experiencia comunicativa.",
      "actitudinal": "Responsabilidad en el uso de herramientas tecnológicas, aplicando criterios técnicos y estéticos adecuados.\nActitud innovadora en la creación de presentaciones interactivas, explorando nuevas formas de comunicar.\nReflexión crítica sobre la experiencia del usuario en la interacción con la presentación.\nCompromiso con la claridad del mensaje y la accesibilidad de los recursos multimedia.",
      "indicadores": "Explica las diferencias entre presentaciones tradicionales e interactivas mediante una comparación estructurada en un cuadro sinóptico.\nCrea una presentación interactiva que integre narrativa, elementos multimedia y recursos interactivos para transmitir un mensaje educativo.\nRealiza una autoevaluación de su presentación utilizando una guía que contemple narrativa, interactividad y estética.",
      "actividades": "Elabora un cuadro comparativo sobre presentaciones tradicionales vs. interactivas, con ventajas y desventajas.\nDiseña una presentación interactiva con recursos multimedia e interactividad básica sobre un tema educativo.\nRealiza una autoevaluación de su presentación utilizando una guía que contemple narrativa, interactividad y estética.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Creación de imágenes y recursos gráficos",
      "conceptual": "Introducción al diseño de imágenes digitales: formatos, resolución, paletas de color.\nHerramientas para edición y creación gráfica.\nBanco de imágenes y recursos libres de derechos.",
      "procedimental": "Identificación y descripción de los elementos técnicos fundamentales del diseño de imágenes digitales, incluyendo formatos, resolución y paletas de color.\nExploración funcional de herramientas digitales para la creación y edición de imágenes, aplicando principios básicos de diseño visual.\nSelección y uso responsable de bancos de imágenes y recursos gráficos libres de derechos, respetando los criterios legales y éticos del uso de contenidos digitales.\nPrácticas responsables en la reutilización de contenido digital.",
      "actitudinal": "Compromiso con la originalidad y autenticidad en la creación de productos digitales, evitando el plagio.\nRespeto por los derechos de autor y licencias digitales al usar recursos gráficos.\nSensibilización estética en la selección de colores, formatos y recursos gráficos para mejorar la comunicación.\nResponsabilidad en la creación de imágenes educativas que combinen claridad visual y funcionalidad pedagógica.",
      "indicadores": "Reconoce los principales formatos, resoluciones y paletas de color utilizados en el diseño de imágenes digitales mediante una ficha técnica ilustrada.\nDiseña una imagen digital aplicando criterios de resolución, formato y armonía cromática para su uso en un recurso educativo.",
      "actividades": "Completa una ficha técnica sobre formatos, resolución y color en imágenes digitales con ejemplos ilustrativos.\nDiseña una imagen educativa utilizando una paleta de colores específica, cuidando la resolución final para su publicación.\nSelecciona imágenes libres de derechos desde bancos públicos y justifica su pertinencia para un recurso educativo.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Diseño y publicación de un sitio web",
    "objetivos": "Aplica los fundamentos, principios y herramientas de diseño web para crear sitios funcionales y atractivos, en entornos académicos o profesionales, mediante el uso de editores visuales y buenas prácticas de UX/UI.\nIncorpora criterios de accesibilidad, inclusión y diseño responsivo para garantizar una experiencia óptima para todos los usuarios, en el desarrollo de proyectos digitales, utilizando pruebas y ajustes en distintos dispositivos.\nRespeta la ética y los derechos en la publicación digital para producir y compartir contenido legal y responsable, en plataformas web, mediante la correcta aplicación de licencias y atribuciones.\nGestiona la publicación, mantenimiento y actualización de sitios web para asegurar su vigencia, seguridad y confiabilidad, en la administración de proyectos digitales, a través de revisiones periódicas.",
    "temas": [
     {
      "tema": "Fundamentos del diseño web",
      "conceptual": "Historia y evolución del diseño web.\nDefinición y propósito.\nElementos básicos del diseño: estructura, navegación, contenido, color, tipografía.\nPrincipios de diseño centrado en el usuario (UX/UI).\nTipos de páginas web: informativas, blogs, portafolios, tiendas, educativas.",
      "procedimental": "Reconocimiento de la historia y evolución del diseño web.\nIdentificación de la definición y propósito del diseño web en casos reales.\nAnálisis de elementos básicos del diseño web.\nEvaluación de principios de diseño centrado en el usuario.\nClasificación de tipos de páginas web según sus características y finalidades.",
      "actitudinal": "Valoración del diseño web como componente esencial del desarrollo tecnológico y cultural.\nComprensión del impacto y la aplicación del diseño web en diversos contextos reales.\nReflexión crítica sobre la composición visual y funcional de los sitios web.\nPromoción del respeto y la empatía hacia las necesidades del usuario final.\nOrganización y observación analítica de la diversidad de sitios web con criterio técnico.",
      "indicadores": "Identifica los principales hitos en la historia y evolución del diseño web a través de lecturas, líneas de tiempo y debates en clase.\nExplica el propósito y los elementos básicos de un sitio web (estructura, navegación, contenido, color y tipografía) mediante exposiciones orales y cuadros comparativos.\nAplica principios de UX/UI en la elaboración de páginas web sencillas utilizando editores visuales en prácticas de laboratorio.\nAnaliza la adecuación del tipo de página web (informativa, blog, portafolio, tienda, educativa) comparando ejemplos reales de sitios existentes.",
      "actividades": "Investiga la historia y evolución del diseño web y elabora una línea de tiempo digital con los principales hitos.\nDiseña un tríptico digital interactivo que explique un tema relacionado con diseño web o tecnologías digitales, integrando texto, imágenes, enlaces y multimedia para presentar la información de manera clara, atractiva y organizada.\nDiseña un wireframe digital incorporando elementos básicos de estructura, navegación, tipografía y color.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Ética y derechos en la publicación digital",
      "conceptual": "Uso responsable de imágenes, textos y recursos en línea.\nDerechos de autor, licencias libres y Creative Commons.\nResponsabilidad al crear y compartir contenidos en la web.",
      "procedimental": "Evaluación del uso responsable de imágenes, textos y recursos en línea.\nVerificación de derechos de autor y selección de licencias libres.\nAplicación de criterios de responsabilidad al crear y compartir contenidos en la web.",
      "actitudinal": "Concienciación ética y legal sobre el uso responsable de contenidos digitales.\nAdquisición de compromiso con la propiedad intelectual y el respeto a los autores.\nManifestación de responsabilidad y cuidado en la difusión de información en la web.\nPromoción del uso consciente de licencias digitales como medio para proteger y compartir responsablemente la producción propia y ajena.",
      "indicadores": "Reconoce los derechos de autor y licencias libres al revisar casos y recursos digitales en plataformas web.\nAplica correctamente licencias Creative Commons al publicar imágenes, textos o videos en proyectos grupales.\nDiferencia entre el uso legal y el uso indebido de recursos digitales mediante análisis de ejemplos en foros o talleres de discusión.\nJustifica la importancia de la ética y la responsabilidad digital en ensayos y presentaciones orales con casos prácticos.\nProduce y comparte recursos digitales de manera legal, segura y responsable al entregar proyectos académicos publicados en la web.",
      "actividades": "Analiza casos reales de uso indebido de imágenes o textos en la web y crea un informe digital que presente soluciones éticas y responsables, justificando cada propuesta y destacando buenas prácticas de publicación en línea.\nCrea un repositorio digital interactivo con tus propios recursos (imágenes, textos o presentaciones) y publica cada uno aplicando correctamente una licencia digital, explicando en un breve texto o video cómo funciona la licencia y su importancia en la protección de derechos de autor.\nParticipa en un debate virtual interactivo donde analiza casos reales de plagio digital y argumenta, utilizando evidencias y ejemplos concretos, la importancia de la ética en Internet, aplicando un programa open source para la discusión y documentación de argumentos.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Estructura de un sitio web",
      "conceptual": "Página de inicio, secciones, menús y pie de página.\nJerarquía visual y organización del contenido.\nBocetos (wireframe) y esquemas previos al diseño final.\nSitios estáticos y dinámicos.\nPrincipios de accesibilidad digital (diseño para todos).\nContrastes, lectura fácil, navegación intuitiva.",
      "procedimental": "Elaboración de la estructura base de un sitio web con página de inicio, secciones, menús y pie de página.\nOrganización jerárquica del contenido para mejorar la experiencia de navegación.\nComparación entre sitios dinámicos y estáticos.\nIntegración de principios de accesibilidad digital en el diseño de páginas web.\nOptimización de contraste, tipografía, navegación.",
      "actitudinal": "Demostración del compromiso y orden en la organización de contenidos digitales.\nValoración de la estética y funcionalidad como aspectos clave para la usabilidad web.\nExpresión de una actitud inclusiva al aplicar principios de accesibilidad digital para todos los usuarios.\nManifestación de responsabilidad al diferenciar y seleccionar estructuras adecuadas según el tipo de sitio (estático o dinámico).",
      "indicadores": "Identifica los componentes básicos de un sitio web: página de inicio, secciones, menús y pie de página en prácticas guiadas con sitios reales.\nOrganiza contenidos aplicando jerarquías visuales claras al diseñar esquemas de estructura en ejercicios de aula.\nElabora bocetos (wireframes) en papel o mediante herramientas digitales antes de la construcción final de un sitio.\nDiferencia entre sitios web estáticos y dinámicos a través de la observación y comparación de ejemplos en línea.\nImplementa principios de accesibilidad digital al diseñar páginas web de prueba.",
      "actividades": "Analiza páginas web reales para identificar sus componentes básicos (inicio, secciones, menús, pie de página) y elabora un esquema gráfico digital que muestre la estructura y organización del contenido.\nDiseña de manera colaborativa un wireframe digital aplicando jerarquía visual y lo comparte al grupo.\nAnaliza un sitio web real utilizando una herramienta de accesibilidad digital y elabora un informe con recomendaciones claras y fundamentadas para mejorar la accesibilidad, indicando cambios concretos en navegación, contraste, etiquetas y diseño inclusivo.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Herramientas para diseño web sin código",
      "conceptual": "Editores visuales.\nPersonalización de plantillas.\nImágenes, videos, enlaces y botones.\nDiseño responsive (adaptable a móvil/tablet/PC).",
      "procedimental": "Exploración de editores visuales.\nPersonalización de plantillas según el objetivo del sitio.\nInserción de elementos multimedia.\nConfiguración de diseño responsivo adaptable a diferentes dispositivos.",
      "actitudinal": "Manifestación de interés y disposición para aprender herramientas tecnológicas para diseño web sin código.\nExpresión de creatividad y proactividad en la aplicación del diseño digital utilizando plantillas de diseño web.\nValoración de la integración de recursos diversos para enriquecer la experiencia web.\nManifestación de compromiso con la usabilidad y coherencia visual al personalizar plantillas y recursos multimedia.\nDemostración de responsabilidad en la verificación de la compatibilidad en distintos dispositivos.",
      "indicadores": "Utiliza editores visuales para crear y personalizar plantillas de sitios web durante talleres prácticos en laboratorio.\nInserta imágenes, videos, enlaces y botones en el desarrollo de un proyecto digital de aula.\nAjusta diseños para que sean responsivos probando su funcionamiento en móviles, tablets y PC.\nEvalúa la usabilidad de un sitio web mediante pruebas de navegación entre compañeros en distintos dispositivos.\nCrea sitios web funcionales aplicando herramientas de diseño sin necesidad de programación en proyectos colaborativos presentados públicamente.",
      "actividades": "Elabora un cuadro comparativo digital sobre servicios de dominio y hosting con ventajas y limitaciones.\nPublica un sitio web básico en WordPress y explica el proceso en una presentación digital.\nDiseña una lista de verificación digital de seguridad web y la aplica a un sitio publicado, registrando hallazgos y mejoras.\nMantiene y actualiza un sitio web académico en equipo, asegurando funcionalidad y seguridad.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Publicación de sitios web",
      "conceptual": "Dominio, hosting y plataformas gratuitas vs. pagadas.\nProceso básico de publicación en WordPress o editores similares.\nActualización, mantenimiento y revisión del sitio.\nPrácticas seguras para publicar contenido confiable y seguro.",
      "procedimental": "Comparación de servicios de hosting y dominio.\nEjecución del proceso básico de publicación en WordPress o editores similares.\nActualización y mantenimiento del sitio web.\nAplicación de prácticas seguras de publicación de sitios web.",
      "actitudinal": "Elección responsable de los servicios adecuados para la publicación de sitios web.\nEjecución responsable y comprometida con el mantenimiento y actualización de un sitio web.\nDisposición ética y preventiva con relación a la seguridad y la protección del contenido que publica.\nDemostración de proactividad en la resolución de problemas técnicos durante la publicación y mantenimiento.\nValoración de la importancia de la confiabilidad y seguridad como pilares de la gestión de proyectos digitales.",
      "indicadores": "Reconoce los conceptos de dominio, hosting y las diferencias entre plataformas gratuitas y pagadas mediante comparaciones en cuadros de análisis.\nPublica sitios básicos en plataformas como WordPress u otros editores similares durante actividades prácticas de clase.\nAplica prácticas seguras en la publicación de contenidos digitales al configurar permisos y contraseñas en proyectos simulados.\nMantiene y actualiza periódicamente los sitios web, realizando revisiones programadas en clase o como tarea de seguimiento.\nGestiona la administración integral de proyectos digitales en equipos de trabajo, garantizando seguridad y confiabilidad en la entrega final.",
      "actividades": "Elabora un cuadro comparativo digital sobre servicios de dominio y hosting con ventajas y limitaciones.\nPublica un sitio web básico en WordPress y explica el proceso en una presentación digital.\nDiseña una lista de verificación digital de seguridad web y la aplica a un sitio publicado, registrando hallazgos y mejoras.\nMantiene y actualiza un sitio web académico, en equipo, asegurando funcionalidad y seguridad.",
      "obj": [
       3
      ]
     }
    ]
   },
   {
    "area": "Área 4. Proyecto integrador, interdisciplinario, bilingüe",
    "objetivos": "Crea un producto digital bilingüe e interdisciplinario que integre investigación académica, recursos multimedia y herramientas tecnológicas, demostrando dominio conceptual y técnico del tema seleccionado.\nAnaliza y evalúa una problemática desde perspectivas tecnológicas, sociales y culturales, fundamentando sus decisiones mediante fuentes confiables y evidencias organizadas de manera crítica.\nGestiona de forma colaborativa la planificación y ejecución del proyecto, asumiendo roles definidos, cumpliendo el cronograma establecido e incorporando procesos de retroalimentación para mejorar el producto final.",
    "temas": [
     {
      "tema": "Introducción y planificación",
      "conceptual": "Contexto y justificación.\nObjetivos generales.\nObjetivos específicos.\nRelevancia del proyecto para los estudiantes.",
      "procedimental": "Definición de objetivos generales y específicos claros y roles para el trabajo interdisciplinario.\nIdentificación, selección y evaluación de fuentes digitales y bibliográficas confiables.\nSíntesis de información relevante desde la tecnología y el contexto humanístico (social, cultural, histórico).",
      "actitudinal": "Valoración de la responsabilidad en la realización de tareas individuales y grupales.\nParticipación en la cooperación activa entre compañeros para alcanzar metas comunes.\nValoración y respeto por las ideas y aportes de los demás, promoviendo un ambiente inclusivo.\nManifestación de la capacidad para planificar y organizar el propio aprendizaje.\nValoración de la importancia del bilingüismo como herramienta para la comunicación global.\nFomento del interés por ampliar conocimientos más allá del aula.",
      "indicadores": "Describe el contexto y justificación del proyecto en un informe escrito usando procesador de texto.\nIdentifica los objetivos generales y específicos en un esquema elaborado con herramienta digital colaborativa.\nExplica la relevancia del proyecto para los estudiantes durante una presentación oral con apoyo visual (diapositivas).",
      "actividades": "Define el contexto y la justificación de un proyecto de investigación, elaborando un párrafo introductorio que explique claramente el problema a abordar y la necesidad de realizar el proyecto.\nFormula un objetivo general claro y medible para el proyecto, asegurándose de que sea alcanzable dentro del marco temporal establecido.\nDesglosa el objetivo general en al menos tres objetivos específicos, utilizando verbos de acción de la Taxonomía de Bloom y definiendo los resultados esperados para cada uno.\nArgumenta la relevancia del proyecto para los estudiantes, explicando cómo los conocimientos y habilidades adquiridos impactarán en su formación académica y/o personal, presentando esta justificación en un breve escrito.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Marco conceptual y antecedentes",
      "conceptual": "Enfoque interdisciplinario.\nAntecedentes del tema a investigar (teórico, proyectos previos, contextos sociales, culturales e históricos).",
      "procedimental": "Identificación, selección y evaluación de fuentes digitales y bibliográficas confiables.\nSíntesis de información relevante desde perspectivas tecnológicas, sociales, culturales e históricas.\nElaboración de mapas conceptuales y cuadros sinópticos interdisciplinarios.\nRedacción de informes críticos sobre antecedentes.",
      "actitudinal": "Fomento del interés por ampliar conocimientos más allá del aula.\nValoración de la importancia del bilingüismo como herramienta para la comunicación global.\nValoración de la interdisciplinariedad como medio para enriquecer la comprensión de los problemas sociales y tecnológicos.\nDemostración de la apertura y respeto hacia diferentes perspectivas culturales y académicas en el análisis de antecedentes.",
      "indicadores": "Resume el enfoque interdisciplinario en un mapa conceptual digital.\nAnaliza antecedentes relacionados y redacta un informe crítico usando procesador de texto.\nCompara diferentes perspectivas interdisciplinarias en una discusión guiada en clase, aportando ideas fundamentadas.",
      "actividades": "Identifica los conceptos clave relacionados con el tema del proyecto, buscando definiciones y explicaciones en fuentes académicas y organizándolas en un glosario.\nAnaliza la importancia de un enfoque interdisciplinario para abordar el tema del proyecto, explorando cómo diferentes áreas del conocimiento se relacionan con él y resumiendo estas conexiones en un cuadro sinóptico.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Planificación del proyecto",
      "conceptual": "Duración y cronograma.\nMetodología.\nRecursos necesarios.\nRoles y responsabilidades.",
      "procedimental": "Elaboración de cronogramas y planificación de actividades interdisciplinarias usando herramientas digitales (hojas de cálculo, apps colaborativas, calendarios).\nDefinición de la metodología seleccionada en un documento colaborativo en línea.\nIdentificación y listado de recursos necesarios para la ejecución del proyecto.\nDefinición y asignación de roles y responsabilidades en sesiones de trabajo grupal documentadas.",
      "actitudinal": "Responsabilidad en la realización de tareas individuales y colectivas.\nFomento de la cooperación activa para lograr metas comunes.\nDemostración del orden y compromiso en la organización del trabajo colaborativo digital.\nResponsabilidad en el liderazgo en la definición de roles y responsabilidades dentro del equipo.\nValoración de la importancia de la planificación como base para la eficiencia en proyectos interdisciplinarios y bilingües.",
      "indicadores": "Elabora un cronograma con duración y actividades utilizando una hoja de cálculo digital.\nDescribe la metodología seleccionada en un documento colaborativo en línea.\nAsigna roles y responsabilidades a los integrantes mediante una sesión de trabajo grupal documentada.",
      "actividades": "Investiga antecedentes relevantes sobre el tema, buscando estudios previos, proyectos similares o teorías relacionadas y sintetizando la información más importante en un resumen ejecutivo.\nExplica cómo la interdisciplinariedad enriquece la comprensión del tema, redactando un breve ensayo que ejemplifique esta relación con al menos dos disciplinas distintas.\nEstablece una duración realista para el proyecto y elabora un cronograma detallado, utilizando una herramienta de gestión de proyectos para visualizar las fases y los plazos.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Investigación y recopilación de contenido",
      "conceptual": "Búsqueda y recopilación de información en ambos idiomas.\nRecolección de imágenes, audios, videos y textos relacionados con el tema.\nElaboración de guion o esquema del producto final.",
      "procedimental": "Aplicación de técnicas de recopilación de datos (encuestas, entrevistas digitales).\nAnálisis crítico e integración interdisciplinaria de problemas o necesidades desde una visión tecnológica y humanística.\nIdentificación de conexiones entre conceptos técnicos y aspectos sociales o culturales.\nDiseño de soluciones que consideren ambas dimensiones.",
      "actitudinal": "Reconocimiento de la importancia del bilingüismo como herramienta para la comunicación global.\nResponsabilidad en la selección y organización de información confiable.\nValoración del respeto a los derechos de autor en la recolección y uso de materiales digitales.\nDemostración del rigor y compromiso en la validación de fuentes y recursos antes de integrarlos al proyecto.\nApertura para integrar recursos culturales diversos que enriquecen el producto final.",
      "indicadores": "Recopila información en español e inglés de fuentes confiables y la organiza en un documento digital.\nSelecciona imágenes, audios, videos y textos relacionados con el tema, respetando los derechos de autor.\nElabora un guion o esquema del producto final a partir de la información recopilada.",
      "actividades": "Aplica una encuesta o entrevista digital sobre el tema del proyecto y resume los resultados en una tabla o gráfico.\nCrea una carpeta digital compartida con los recursos recopilados (imágenes, audios, videos y textos), indicando la fuente de cada uno.\nRedacta en grupo el guion o esquema bilingüe del producto final y lo presenta para recibir retroalimentación.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Producción de contenido multimedia",
      "conceptual": "Selección y edición de imágenes y textos.\nGrabación de audios y videos en dos idiomas.\nEdición de videos y audios.",
      "procedimental": "Organización de los distintos recursos (textos, imágenes, audios, videos) en un solo producto multimedia.\nUso de herramientas de edición para integrar y dar cohesión al producto final.\nSelección del formato adecuado para exportar el producto según la plataforma de publicación.\nRevisión y ajuste de la coherencia técnica y narrativa antes de la presentación final.",
      "actitudinal": "Interés por reconocer la importancia del bilingüismo como herramienta para la comunicación global.\nResponsabilidad en la cooperación activa en la producción multimedia del proyecto.\nDemostración de responsabilidad en el uso de software y recursos digitales respetando licencias y derechos de autor.\nValoración de la calidad y coherencia del producto multimedia como parte del compromiso académico.\nDisposición creativa y crítica en la integración de recursos audiovisuales bilingües.",
      "indicadores": "Edita imágenes y textos mediante software básico de diseño.\nGraba audios y videos en ambos idiomas, utilizando dispositivos móviles o cámaras digitales.\nRealiza la edición de videos y audios con software apropiado para mejorar la calidad.\nCrea narraciones o subtítulos bilingües usando programas de edición de video.",
      "actividades": "Integra todos los recursos digitales del proyecto en un producto final usando un editor de montaje.\nExporta el producto en al menos dos formatos distintos y explica su pertinencia técnica.\nRealiza una revisión grupal con lista de verificación (checklist) para asegurar coherencia narrativa y técnica.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Integración y montaje",
      "conceptual": "Integración de textos, imágenes, audios y videos en un producto final.\nHerramientas de edición y montaje digital.\nFormatos de exportación y compatibilidad de archivos.\nPrincipios de coherencia narrativa y técnica en el montaje multimedia.",
      "procedimental": "Organización de los distintos recursos (textos, imágenes, audios, videos) en un solo producto multimedia.\nUso de herramientas de edición para integrar y dar cohesión al producto final.\nSelección del formato adecuado para exportar el producto según la plataforma de publicación.\nRevisión y ajuste de la coherencia técnica y narrativa antes de la presentación final.",
      "actitudinal": "Valoración de la importancia del trabajo colaborativo en la integración de recursos multimedia.\nResponsabilidad en la calidad final del producto integrado.\nDemostración de disposición crítica al revisar la coherencia narrativa y técnica del proyecto antes de su publicación.\nInterés por la importancia de la compatibilidad y accesibilidad de los productos digitales para llegar a distintas audiencias.\nResponsabilidad en la entrega del producto final, reconociendo el aporte de cada miembro del equipo.",
      "indicadores": "Prepara una presentación preliminar clara (anticipa preguntas).\nPresenta el producto preliminar (objetivos, proceso, resultados).\nParticipa en la retroalimentación entre grupos con sugerencias constructivas.\nIncorpora ajustes y socializa el producto final según lo definido.",
      "actividades": "Presenta un informe breve sobre la compatibilidad y accesibilidad del producto en distintas plataformas.\nPrepara una presentación preliminar del producto final, estructurando la exposición de manera clara y anticipando posibles preguntas de la audiencia.\nPresenta el producto preliminar a la clase, exponiendo los objetivos, el proceso de desarrollo y los resultados obtenidos, utilizando un lenguaje claro y efectivo.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Presentación y retroalimentación",
      "conceptual": "Presentación preliminar de los productos a la clase.\nRetroalimentación entre grupos para mejorar los proyectos.\nCorrecciones y ajustes finales.\nSocialización.",
      "procedimental": "Preparación de una presentación preliminar del producto final.\nPresentación del producto preliminar a la clase.\nParticipación en una sesión de retroalimentación entre grupos.\nIncorporación de correcciones y ajustes finales y socialización del proyecto terminado.",
      "actitudinal": "Responsabilidad en tareas individuales y grupales.\nParticipación en la cooperación activa entre compañeros.\nValoración y respeto por las ideas y aportes de los demás, promoviendo un ambiente inclusivo.\nPlanificación y organización del propio aprendizaje.",
      "indicadores": "Prepara una presentación preliminar clara (anticipa preguntas).\nPresenta el producto preliminar (objetivos, proceso, resultados).\nParticipa en la retroalimentación entre grupos con sugerencias constructivas.\nIncorpora ajustes y socializa el producto final según lo definido.",
      "actividades": "Participa en una sesión de retroalimentación entre grupos, analizando críticamente los proyectos de otros compañeros y proporcionando sugerencias constructivas para su mejora, basándose en criterios de calidad y cumplimiento de objetivos.\nIncorpora las correcciones y ajustes sugeridos durante la retroalimentación, realizando las modificaciones necesarias para perfeccionar el producto final, y socializa el proyecto terminado en el contexto académico o según se haya definido.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Programación de Computadoras",
  "grado": "11°",
  "horas": "4",
  "bachiller": "Tecnología Informática",
  "programa": "Programación de Computadoras 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Razonamiento lógico-matemático",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Introducción al lenguaje de programación",
    "objetivos": "Demuestra comprensión fundamental de los conceptos, la estructura y la lógica que rigen la programación, para resolver problemas de forma efectiva, aplicando estos conocimientos en proyectos prácticos sencillos.\nDesarrolla la capacidad de resolver problemas de forma lógica y creativa, para diseñar e implementar algoritmos eficientes, utilizando las herramientas y sintaxis de un lenguaje de programación específico.",
    "temas": [
     {
      "tema": "Características del lenguaje",
      "conceptual": "Historia.\nAspectos generales del lenguaje.",
      "procedimental": "Identificación de la historia y aspectos fundamentales de un lenguaje de programación.",
      "actitudinal": "Valoración de las características, hechos históricos y aspectos fundamentales de un lenguaje de programación.",
      "indicadores": "Analiza y explica en la Línea de Tiempo la relevancia histórica y la influencia de los principales lenguajes de programación en la tecnología actual y las tendencias futuras.",
      "actividades": "Crea una Línea de Tiempo colaborativa (física o digital) donde ubiquen los hitos históricos de la programación y lenguajes, explicando su impacto.\nInvestiga sobre diferentes lenguajes y sus aplicaciones, realizando un foro grupal y brindando sus aportes.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Ambiente de desarrollo del lenguaje",
      "conceptual": "Ambiente de desarrollo del lenguaje.",
      "procedimental": "Utilización del entorno del lenguaje de programación.",
      "actitudinal": "Interés por explorar las funcionalidades del ambiente de desarrollo del lenguaje de programación.",
      "indicadores": "Clasifica el lenguaje según su paradigma de programación principal.\nConfigura un entorno de desarrollo de programación.",
      "actividades": "Instala un lenguaje de programación en el computador.\nElabora un pequeño manual del ambiente de desarrollo elegido.",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Estructuras básicas del lenguaje",
    "objetivos": "Comprende las estructuras básicas del lenguaje de programación, incluyendo variables, tipos de datos, operadores y expresiones, para utilizarlas correctamente en la construcción de algoritmos.\nAplica estructuras de control de flujo (secuencias, decisiones y ciclos) para resolver problemas mediante programas funcionales y eficientes.\nAnaliza la estructura general de una aplicación de lenguajes de programación, para comprender la organización del código y sus componentes, mediante la creación, revisión y modificación de programas.",
    "temas": [
     {
      "tema": "Estructura general de una aplicación en el lenguaje",
      "conceptual": "Estructura general de una aplicación en el lenguaje.",
      "procedimental": "Investigación de la estructura general de una aplicación en lenguajes de programación.",
      "actitudinal": "Interés por comprender la lógica detrás de la estructura de un lenguaje de programación.\nValoración de la importancia de una estructura de código clara y ordenada en lenguajes de programación.",
      "indicadores": "Aplica las reglas generales para estructurar un programa básico en el lenguaje de programación.",
      "actividades": "Desarrolla laboratorios con programas sencillos y atractivos para los estudiantes (juego, actores, publicidad) en el que identifiquen y marquen la estructura general.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Elementos básicos del lenguaje",
      "conceptual": "Comentarios.\nIdentificadores.\nPalabras reservadas.\nExpresiones y operadores.\nVariables y constantes.\nExpresiones.\nTipos de datos.",
      "procedimental": "Identificación de los elementos básicos de los lenguajes de programación.\nComparación de la estructura de los componentes de los diferentes lenguajes de programación.",
      "actitudinal": "Apreciación de la importancia de las estructuras de los lenguajes de programación.\nResponsabilidad en la correcta asignación y manejo de variables.",
      "indicadores": "Utiliza los elementos básicos del lenguaje para la construcción de un lenguaje sencillo.\nDescribe el formato y la función de los elementos básicos del lenguaje y los aplica en ejemplos sencillos.",
      "actividades": "Identifica, clasifica y explica cada elemento básico del lenguaje, utilizando marcadores, pizarra o herramientas de edición.\nCrea programas sencillos con información en el que indican los elementos básicos del lenguaje (procesador de texto, pizarra, papel, entre otros).",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Sentencias Básicas",
      "conceptual": "Sentencias de asignación.\nSentencias de entrada y salida.",
      "procedimental": "Creación de sentencias de asignación, entradas y salida para la manipulación de datos e información.",
      "actitudinal": "Responsabilidad en la correcta asignación y manejo de variables.",
      "indicadores": "Aplica las sentencias de asignación, entrada y salida en la resolución de problemas simples, utilizando el lenguaje de programación.\nDiseña programas que involucren captura de datos, procesos mediante asignación y presentación de resultados utilizando formatos apropiados.",
      "actividades": "Desarrolla laboratorios que requieren la aplicación de sentencias de asignación, entrada y salida para resolver problemas.\nUtiliza simulador de consola, en papel o pizarra, de la ejecución de un programa paso a paso.\nDetecta y corrige fallos en programas con errores comunes en asignación o entrada y salida.\nCrea programas que realizan operaciones básicas, enfatizando la correcta entrada, salida y asignación de datos.\nDiseña y presenta un proyecto interdisciplinario que integre la programación con otras áreas del conocimiento.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 3. Estructuras de control",
    "objetivos": "Demuestra la capacidad de dirigir el flujo de ejecución de un programa, para resolver problemas de manera lógica y eficiente, utilizando sentencias condicionales y de repetición.\nAplica estructuras de control condicional y repetitiva para diseñar algoritmos que respondan correctamente a diferentes escenarios dentro de un programa.\nAnaliza situaciones problemáticas y selecciona la estructura de control más adecuada (if, switch, for, while, do-while) para optimizar la solución y mejorar el desempeño del programa.",
    "temas": [
     {
      "tema": "Estructuras de control de alternativas y repetitivas",
      "conceptual": "Alternativa, simple, doble y múltiple.",
      "procedimental": "Construcción y comparación de las estructuras de control alternativas para resolver problemas lógicos utilizando un lenguaje de programación.",
      "actitudinal": "Rigor en la construcción de programas con sentencias repetitivas, identificando y aplicando el bucle más adecuado para automatizar tareas y garantizar su correcto funcionamiento.",
      "indicadores": "Aplica principios de lógica de programación para diseñar soluciones que involucren decisiones y repetición.\nDiferencia entre estructuras alternativas y repetitivas, explicando su función en el flujo de un programa.\nResuelve problemas que incorporan estructura de control alternativa y repetitivas.",
      "actividades": "Crea diagramas de flujo o pseudocódigo en papel, pizarra o herramientas digitales que modelen soluciones utilizando estructuras de control alternativas y repetitivas.\nIdentifica y corrige fragmentos de códigos con errores lógicos con estructuras de control alternativas y repetitivas mal formuladas.\nRealiza laboratorios de desarrollo de programas cortos con estructuras alternativas y repetitivas.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Sentencias repetitivas FOR, WHILE",
      "conceptual": "Sentencias repetitivas FOR, WHILE.",
      "procedimental": "Identificación del tipo de sentencia repetitiva más adecuada para la solución de un problema.",
      "actitudinal": "Interés por la automatización de tareas a través de programas que contengan ciclos.",
      "indicadores": "Desarrolla programas que utilizan eficientemente las sentencias repetitivas FOR y WHILE.\nDiferencia correctamente las sentencias FOR y WHILE en el lenguaje de programación elegido para procesar datos.\nSoluciona problemas de programación utilizando sentencias repetitivas.",
      "actividades": "Crea algoritmos que utilizan bucles FOR y WHILE para resolver problemas con operaciones repetitivas.\nSimula en una tabla, pizarra o cuaderno la ejecución de un código, paso a paso anotando valores de variables en cada iteración utilizando FOR y WHILE.\nDiseña pequeños proyectos donde los bucles sean esenciales para una eficiente solución.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 4. Subprogramas",
    "objetivos": "Construir subprogramas para modularizar el código y reutilizar instrucciones, con el fin de mejorar la eficiencia y la legibilidad del programa, mediante la elaboración de programas que implementen llamadas a funciones con y sin parámetros.\nImplementar subprogramas que gestionen el paso de datos mediante parámetros por valor y por referencia, demostrando comprensión de su funcionamiento y aplicación en la resolución de problemas.",
    "temas": [
     {
      "tema": "Subprogramas y subrutinas",
      "conceptual": "Funciones.\nDefinición.\nDeclaración.\nTipos de funciones.",
      "procedimental": "Construcción de la estructura de un problema complejo, dividiéndolo en funciones o procedimientos más pequeños y manejables.",
      "actitudinal": "Valoración de la importancia e interés de la modularidad del código para un desarrollo eficiente en un programa.",
      "indicadores": "Define qué es una función, su propósito y los beneficios en programación.\nUtiliza correctamente funciones con y sin parámetros en el lenguaje de programación elegido.\nDesarrolla un problema sencillo y complejo utilizando funciones.",
      "actividades": "Investiga conceptos etimológicos de funciones.\nAnaliza ejemplos de funciones ya definidas y explica su funcionalidad y comportamiento.\nDeclara, implementa y llama funciones desde un programa principal.\nPractica en el laboratorio ejercicios en computadora o escritos en su cuaderno relacionados con funciones.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Subrutinas",
      "conceptual": "Subrutinas.",
      "procedimental": "Utilización de subrutinas para modularizar un código y verificar su correcto funcionamiento.",
      "actitudinal": "Interés en el trabajo en equipo para elaborar aplicaciones en donde utilice funciones y subrutinas.",
      "indicadores": "Depura programas que hacen uso de funciones, identificando errores en declaración, parámetros y valores de retorno.\nDiferencia entre funciones y subrutinas, identificando el propósito de cada una.\nDeclara y utiliza correctamente las subrutinas en el lenguaje de programación elegido.",
      "actividades": "Diseña e implementa subrutinas para tareas específicas que no necesitan devolver un valor, e intégralas en un programa principal.\nOrganiza problemas utilizando funciones y subrutinas para mostrar mensajes.\nUtiliza simulación de programas con varias llamadas a subrutinas y acciones que realizan dentro de ellas.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Herramientas de IA generativa de códigos",
      "conceptual": "Herramientas de IA generativa de códigos.",
      "procedimental": "Utilización de asistentes de códigos, para generar o completar fragmentos de códigos.",
      "actitudinal": "Desarrolla actitud de cuestionamiento frente a las respuestas de la IA.\nVerificación del código generado para ajustarlo a la resolución de problemas.",
      "indicadores": "Identifica las características del lenguaje de programación en comparación con el código generado por la IA.\nCompara el código generado por la IA con el código generado por el estudiante asegurando su funcionalidad.",
      "actividades": "Genera a través de la inteligencia artificial soluciones a problemas de programación.\nRevisa, corrige y comenta sobre el código generado por IA.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 5. Arreglos unidimensionales y bidimensionales",
    "objetivos": "Desarrolla la capacidad de estructurar y manipular colecciones de datos de manera organizada, para resolver problemas que requieren el almacenamiento y procesamiento de múltiples valores relacionados, utilizando arreglos (arrays) como herramienta principal.",
    "temas": [
     {
      "tema": "Arreglos unidimensionales y bidimensionales",
      "conceptual": "Definición.\nRepresentación de arreglos.\nDeclaración de una variable de tipo arreglo.\nAcceso a los elementos del arreglo.\nOperaciones con arreglo.\nLectura.\nEscritura.\nRecorrido.",
      "procedimental": "Aplicación del concepto de arreglos a dimensiones para representar, acceder y procesar datos estructurados en forma de tablas o matrices.",
      "actitudinal": "Valoración de la importancia en la declaración, representación, y acceso a los elementos de un arreglo unidimensional y bidimensional, en la organización de los datos en un lenguaje de programación.",
      "indicadores": "Desarrolla programas cortos que declaran, inicializan y manipulan arreglos unidimensionales y bidimensionales.\nDeclara, inicializa y accede correctamente los elementos de un arreglo unidimensional y bidimensional.\nImplementa programas con operaciones fundamentales en arreglos que incluyan recorrido, búsqueda y ordenamiento.\nSelecciona el tipo de arreglo adecuado para modelar, resolver y depurar un problema específico.",
      "actividades": "Define qué es un arreglo, su importancia en la programación y sus características principales.\nRealiza talleres para resolver problemas utilizando arreglos unidimensionales y bidimensionales.\nPresenta diferentes escenarios del mundo real, donde discutan el tipo de arreglo más adecuado para el procesamiento de los datos.\nDiseña y presenta un proyecto interdisciplinario que integre los contenidos técnicos con otras áreas del conocimiento.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Estructuras de datos abstractas",
      "conceptual": "Listas dinámicas.\nPila.\nDiccionario de datos.",
      "procedimental": "Utilización de las operaciones de las listas para manipular datos.\nAplicación de las operaciones de la pila para resolver problemas con lógica LIFO.\nAplicación de las operaciones del diccionario para su almacenamiento y acceso.",
      "actitudinal": "Reconocimiento de la necesidad de las estructuras abstractas para simplificar la lógica del código.\nAdopción de una actitud crítica para seleccionar las estructuras de datos más adecuadas.\nValoración en la eficiencia de búsqueda de datos al utilizar una clave.",
      "indicadores": "Implementa listas dinámicas para almacenar y manipular datos, utilizando operaciones básicas como inserción, eliminación y recorrido, demostrando comprensión de su estructura y funcionamiento.\nDiferencia conceptualmente un arreglo de una lista dinámica.\nModela problemas reales que requieren el uso de pila.\nImplementa un mapeo para el almacenamiento y acceso eficiente de la información.",
      "actividades": "Implementa mini proyecto que permita al estudiante añadir, insertar o remover elementos de una lista.\nSimula programas que utilizan la pila, como la función de deshacer.\nDesarrolla proyectos en donde se busque únicamente por clave utilizando el diccionario de datos.",
      "obj": [
       0
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Multimedia y Desarrollo Web",
  "grado": "11°",
  "horas": "4",
  "bachiller": "Tecnología Informática",
  "programa": "Multimedia y Desarrollo Web 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Fundamentos de la tecnología multimedia",
    "objetivos": "Describe las etapas del proceso creativo y las aplica en la elaboración de productos multimedia utilizando herramientas digitales.\nIdentifica y analiza los elementos y formatos que componen un producto multimedia para seleccionar los más adecuados en la realización de proyectos escolares.\nDesarrolla proyectos en entornos virtuales de aprendizaje para la creación y promoción de contenidos multimedia dentro de actividades académicas y colaborativas.",
    "temas": [
     {
      "tema": "Conceptos preliminares y evolución de la tecnología multimedia",
      "conceptual": "Multimedia.\nHipertexto.\nHipermedia.\nEvolución de la tecnología multimedia.",
      "procedimental": "Definición de conceptos fundamentales.\nSíntesis sobre la evolución de la tecnología multimedia.",
      "actitudinal": "Actitud crítica hacia la evolución de la multimedia como herramienta para comunicar ideas de forma creativa y efectiva.",
      "indicadores": "Distinguir entre los conceptos de multimedia, hipertexto e hipermedia, relacionándolos con ejemplos prácticos.\nDescribir la evolución de la multimedia con hechos históricos y su impacto en la educación.",
      "actividades": "Diseña un cuestionario que explique los conceptos preliminares de la multimedia.\nConstruye una línea de tiempo donde se clasifique la evolución de la multimedia.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Elementos y formatos de la multimedia",
      "conceptual": "Texto.\nImagen.\nAudio.\nVideo.\nAnimación.",
      "procedimental": "Preparación de un proyecto que contenga los distintos formatos digitales utilizados en multimedia.",
      "actitudinal": "Actitud de autorreflexión analítica sobre los formatos multimedia y de creatividad responsable en su integración.",
      "indicadores": "Reconoce y diferencia los distintos formatos digitales explicando sus ventajas y limitaciones.",
      "actividades": "Realiza un cuadro comparativo sobre los diferentes formatos de multimedia existentes en la actualidad y sus usos en proyectos multimedia.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Etapas del proceso creativo en proyectos multimedia",
      "conceptual": "Planificación.\nDiseño.\nProducción.\nEvaluación.",
      "procedimental": "Confección de una plantilla de planificación para idear un proyecto multimedia.",
      "actitudinal": "Fomenta una actitud creativa que abarca la planificación organizada, el diseño innovador, la producción colaborativa y evaluación reflexiva.",
      "indicadores": "Aplica técnicas y herramientas digitales para integrar los elementos multimedia de acuerdo con el diseño establecido.",
      "actividades": "Crea un portafolio digital donde evidencie el proceso de construcción de un producto multimedia con integración de actividades interdisciplinarias.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Contextos de uso",
      "conceptual": "Sistemas de información y documentación.\nEducación y formación.\nEntretenimiento.\nPublicidad, promoción y mercadeo.",
      "procedimental": "Diseño de una propuesta de aplicación multimedia según un contexto seleccionado.",
      "actitudinal": "Participación creativa para aplicar soluciones multimedia con enfoque educativo en los diferentes contextos de uso.",
      "indicadores": "Elabora una propuesta básica de producto publicitario multimedia con creatividad.",
      "actividades": "Crea un afiche digital para promocionar una actividad de emprendimiento escolar publicitario utilizando herramientas emergentes de multimedia.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Entornos virtuales de aprendizaje y promoción",
      "conceptual": "Conceptos.\nElementos que los componen.\nVentajas y desventajas.\nPlataformas emergentes más utilizadas.",
      "procedimental": "Elaboración de contenido multimedia a través de plataformas virtuales emergentes.",
      "actitudinal": "Disposición en el uso ético, inclusivo y responsable de las herramientas tecnológicas y recursos digitales.",
      "indicadores": "Reconoce las principales plataformas emergentes de aprendizaje y su impacto en la sociedad.",
      "actividades": "Diseña una presentación multimedia de un producto en la que los estudiantes analicen una plataforma emergente y su impacto en los procesos de comunicación, describiendo sus características, funciones, ventajas, limitaciones y posibles usos educativos.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Herramientas de desarrollo multimedia",
    "objetivos": "Identifica los distintos tipos de herramientas multimedia para la creación y edición de texto, imágenes, audio, video y animaciones, reconociendo sus características y formatos principales en actividades prácticas.\nSelecciona y utiliza las herramientas tecnológicas adecuadas para el tratamiento de un proyecto multimedia considerando la calidad del producto final.\nCombina diferentes herramientas multimedia en la producción de contenidos digitales, aplicando criterios de creatividad, coherencia y funcionalidad en el desarrollo de proyectos.",
    "temas": [
     {
      "tema": "Herramientas de desarrollo multimedia",
      "conceptual": "Texto: formatos, aplicaciones para creación de fuentes.\nGráficos e imágenes: formatos, aplicaciones de tratamiento de imágenes y vectorización.",
      "procedimental": "Creación y modificación de texto, imágenes, gráficos utilizando aplicaciones multimedia emergentes.",
      "actitudinal": "Responsabilidad en el uso de dispositivos y software multimedia, cuidando los recursos y equipos.",
      "indicadores": "Integra de manera creativa y coherente los diferentes elementos de la multimedia en un producto digital, utilizando herramientas emergentes básicas de diseño.",
      "actividades": "Diseña un producto multimedia utilizando herramientas emergentes actuales justificando la elección de los formatos utilizados.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Dispositivos de captura de imagen: escáner, cámaras fotográficas",
      "conceptual": "Video y animación: formatos, aplicaciones para edición de videos.\nDispositivos de captura de video: cámaras digitales.",
      "procedimental": "Manejo y edición de audio, videos y animación usando programas emergentes de multimedia.",
      "actitudinal": "Interés por el trabajo colaborativo, integrándose eficazmente en grupos, para la elaboración de proyectos multimedia.",
      "indicadores": "Aplica de manera práctica herramientas digitales de edición de video, animación y sonido, integrando recursos de multimedia.",
      "actividades": "Elabora un proyecto interdisciplinario de un clip multimedia utilizando dispositivo digital de captura, editando el video e integrando animación y sonido con el uso de aplicaciones emergentes.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Sonido: formatos, aplicaciones para dispositivos análogos y digitales",
      "conceptual": "Técnicas de compresión de sonido e imagen.",
      "procedimental": "Aplicación de técnicas de compresión de sonido e imagen, optimizando archivos para su uso en proyectos multimedia.",
      "actitudinal": "Conciencia sobre el uso ético y social de las herramientas tecnológicas en la comunicación visual y auditiva.",
      "indicadores": "Analiza críticamente recursos sonoros y visuales para identificar la calidad, claridad y pertinencia en proyectos multimedia.",
      "actividades": "En equipos, los estudiantes editan un fragmento de video aplicando mejoras básicas al audio (eliminación de ruido, nivelación de volumen) y a la imagen (ajuste de brillo, color, nitidez).",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Integración de herramientas multimedia",
    "objetivos": "Emplea las tendencias actuales en la construcción de proyectos interactivos al crear contenidos con inteligencia artificial, realidad virtual y aumentada, en el desarrollo de actividades prácticas de aprendizaje.\nSelecciona diferentes tipos de proyectos multimedia con la finalidad de aplicarlos en contextos educativos, comerciales y sociales en el marco de un trabajo colaborativo.\nDiseña y desarrolla un proyecto multimedia para demostrar competencias creativas, técnicas y funcionales, aplicando herramientas actuales, en un entorno grupal.",
    "temas": [
     {
      "tema": "IA para la creación y optimización de multimedia",
      "conceptual": "Realidad virtual y aumentada en proyectos.\nTipos de proyectos de multimedia.\nDesarrollo de proyectos multimedia.",
      "procedimental": "Investigación sobre el uso de IA generativa (texto, imagen, audio, video) en la creación multimedia.\nPlanificación, edición y publicación de un proyecto multimedia.",
      "actitudinal": "Interés por la innovación ética y el uso responsable de IA en las tecnologías multimedia modernas.",
      "indicadores": "Reconoce y explica las tendencias actuales de la multimedia, aplicando la Inteligencia Artificial, la realidad virtual y aumentada en distintos contextos.",
      "actividades": "Diseña un guion gráfico o cuento donde se detalle: objetivo, herramientas utilizadas, recursos de sonido e imagen, y fases de desarrollo en un proyecto interdisciplinario.",
      "obj": [
       0,
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Introducción a la World Wide Web",
    "objetivos": "Define los componentes fundamentales de la Web y su funcionamiento para comprender su estructura y aplicación en actividades académicas.\nIdentifica los principios básicos de ciberseguridad y ciudadanía digital para promover el uso responsable de la web, durante la elaboración de proyectos.\nDesarrolla un proyecto web utilizando herramientas de gestores de contenidos para diseñar sitios funcionales, en un entorno colaborativo y con recursos digitales disponibles.",
    "temas": [
     {
      "tema": "Conceptos básicos de Internet y el entorno web",
      "conceptual": "Servidores.\nDominios.\nProtocolos.\nNavegadores.",
      "procedimental": "Síntesis de cómo interactúan los servidores, dominios, protocolos y navegadores para mostrar una página web.",
      "actitudinal": "Participación en trabajos grupales sobre las nuevas tecnologías, protocolos y navegadores emergentes.",
      "indicadores": "Explica los conceptos básicos de Internet y el entorno web, con ejemplos de uso cotidiano.",
      "actividades": "Construye un mapa conceptual de los elementos básicos de Internet utilizando herramientas emergentes tecnológicas.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Páginas Web",
      "conceptual": "Tipos.\nCaracterísticas.",
      "procedimental": "Elaboración de una página Web, dirigida a una idea de emprendimiento.",
      "actitudinal": "Respeto por los derechos de autor y licencias al utilizar contenido en ejemplos o prototipos.",
      "indicadores": "Compara distintos navegadores y tipos de páginas web, evaluando sus ventajas y limitaciones para el usuario.",
      "actividades": "Realiza un debate a través de un foro sobre las ventajas y desventajas de los distintos navegadores.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Plataformas colaborativas y de trabajo en línea",
      "conceptual": "Definición.\nCaracterísticas.\nTipos de plataformas colaborativas.\nVentajas.\nImpacto en la educación y el mundo laboral.\nDesafíos y consideraciones.",
      "procedimental": "Realización de un proyecto grupal utilizando una plataforma colaborativa en gestión de contenidos multimedia.",
      "actitudinal": "Disposición de aprender y adaptarse a diferentes plataformas educativas.",
      "indicadores": "Utiliza de forma práctica una plataforma colaborativa para el desarrollo de un proyecto grupal, aplicando principios de organización, comunicación y cooperación.",
      "actividades": "Realiza un trabajo colaborativo e interdisciplinario en donde se evidencie la organización, roles, y el producto final.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Introducción a tecnologías emergentes",
      "conceptual": "Inteligencia artificial aplicada al desarrollo web (conceptos básicos).\nOtras tecnologías emergentes.",
      "procedimental": "Creación de una revista digital sobre las diferentes tecnologías emergentes existentes.",
      "actitudinal": "Respeto por la propiedad intelectual en el desarrollo multimedia.",
      "indicadores": "Aplica de manera básica una herramienta de inteligencia artificial en un ejercicio práctico de desarrollo web sencillo.",
      "actividades": "Diseña una propuesta de página web que indique cómo aplicar las herramientas de IA en el proceso de creación y mantenimiento.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Ciberseguridad y Ciudadanía Digital",
      "conceptual": "Protección de datos personales y privacidad en línea.\nPrácticas seguras en el uso de la web.\nDerecho de autor y propiedad intelectual.",
      "procedimental": "Aplicación de prácticas seguras en el entorno web, creando contraseñas robustas, navegación segura, control de cookies, uso de antivirus con respeto a los derechos de autor y la privacidad digital.",
      "actitudinal": "Espíritu crítico en la actualización constante en el campo de la programación web.",
      "indicadores": "Demuestra un uso responsable de herramientas y recursos digitales respetando el derecho de autor y la propiedad intelectual.",
      "actividades": "Diseña y desarrolla una campaña digital interactiva utilizando plataformas Web, la cual debe incluir un video interactivo sobre la protección de datos.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Programación Web",
      "conceptual": "Lenguajes de programación Web.\nCaracterísticas de los lenguajes de programación Web.",
      "procedimental": "Exploración y prueba de ejercicios básicos de lenguajes de programación Web.",
      "actitudinal": "Cooperación en el desarrollo de proyectos web, compartiendo ideas y recibiendo retroalimentación.",
      "indicadores": "Distingue los lenguajes de programación Web y sus características fundamentales, identificando su aplicación en la construcción de proyectos en línea.",
      "actividades": "Desarrolla un proyecto Web en entornos colaborativos para la creación de componentes Web.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Gestión de contenidos Web (CMS)",
      "conceptual": "Herramientas de gestión de contenidos Web.\nProyecto final de desarrollo Web multimedia.",
      "procedimental": "Planificación, diseño y ejecución de un proyecto web multimedia que integre texto, imágenes, enlaces, formularios y elementos interactivos.",
      "actitudinal": "Compromiso, creatividad e innovación en la construcción de sitios web funcionales, accesibles y atractivos.",
      "indicadores": "Presenta y sustenta el proyecto final de desarrollo web multimedia, integrando elementos de texto, imagen, audio, video, animación de manera efectiva.",
      "actividades": "Confecciona como proyecto final un portafolio digital interactivo que integre todos los elementos de diseño, funcionalidad y creatividad.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Agroinformática",
  "grado": "11°",
  "horas": "2",
  "bachiller": "Agropecuario",
  "programa": "Agroinformática 11° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Herramientas TIC",
    "objetivos": "Digitaliza y emplea documentos administrativos y de formación básicos, utilizando las TIC como recurso tecnológico, sistematizando el registro y procesamiento de la información.\nManeja, de forma correcta, diversas aplicaciones con el propósito de desarrollar y presentar documentos con formatos técnicos.",
    "temas": [
     {
      "tema": "TIC para la administración agropecuaria",
      "conceptual": "Hoja de vida.\nInventarios.\nInformes técnicos.\nCronograma de Actividades.\nNormas APA.",
      "procedimental": "Adquisición de conocimiento sobre los principales formatos aplicables a documentos específicos.\nRedacta documentos e informes aplicables al área agropecuaria.",
      "actitudinal": "Muestra interés por conocer diversos tipos de documentos aplicables a tareas diarias.\nSe interesa por el manejo de los formatos correctos para cada tipo de documento.",
      "indicadores": "Distingue los diferentes tipos de documentos y el formato adecuado de cada uno.\nEmplea distintas aplicaciones para el diseño y creación de documentos.",
      "actividades": "Investiga y explica en una Plenaria los distintos documentos técnicos para:\nElaborar un Mapa Conceptual.\nDiscutir en grupo los beneficios de hacer informes.\nSintetizar en un cuadro comparativo las semejanzas y diferencias de los informes técnicos.\nCrea hojas de vida e informes técnicos aplicando las herramientas de un procesador de palabras.\nDiseña y confecciona inventarios y cronogramas de actividades utilizando hojas de cálculo.\nPrepara un ensayo con normas APA y los expone utilizando Prezi.",
      "obj": [
       0,
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Interacción web",
    "objetivos": "Maneja, de forma correcta, sistemas multimedia con el propósito de desarrollar y presentar proyectos más dinámicos.\nUtiliza las tecnologías multimedia para expresarse de manera eficiente al producir diversos contenidos de estudio.",
    "temas": [
     {
      "tema": "Multimedia",
      "conceptual": "Concepto.\nTipos de Proyectos:\nInfografías.\nAnimación.\nVideos.\nAplicaciones.\nCanva.\nFilmora.\nPrezi.\nCapCut.",
      "procedimental": "Adquisición de conocimiento sobre los principales conceptos de multimedia.\nIdentificación de los diferentes proyectos multimedia.\nComparación de las diferentes aplicaciones de desarrollo de proyectos multimedia.",
      "actitudinal": "Interioriza las diferencias que existen entre los conceptos de multimedia.\nAprecia las diferencias entre los tipos de proyectos multimedia.\nSe interesa por el manejo de las aplicaciones para el desarrollo de proyectos multimedia.\nMuestra interés por el uso de aplicaciones multimedia en proyectos.",
      "indicadores": "Discute los diferentes conceptos multimedia, luego de una investigación.\nDistingue los diferentes tipos de proyectos multimedia, a través de un video.\nDescribe mediante un cuadro sinóptico los diversos tipos de aplicaciones multimedia.\nEmplea aplicaciones multimedia para el diseño y creación de proyectos multimedia basados en temas agropecuarios.",
      "actividades": "Investiga y explica en una Plenaria los conceptos multimedia para:\nEsquematizar en un Mapa Mental, los conceptos multimedia.\nDistinguir en grupo los beneficios de crear proyectos multimedia.\nExplicar en un cuadro sinóptico los tipos de proyectos multimedia.\nCrea un video sobre los diferentes tipos de proyecto multimedia y lo presenta en clase.\nConfecciona un cuadro comparativo digital, de los diversos tipos de aplicaciones multimedia y lo comparte en grupo.\nDiseña y expone una presentación interactiva, sobre las labores diarias de un proyecto agropecuario.",
      "obj": [
       0,
       1
      ]
     }
    ]
   },
   {
    "area": "Área 3. Robótica",
    "objetivos": "Comprende las etapas de las soluciones automatizadas de problemas, aplicando el ciclo de programación en la resolución de problemas de la vida diaria.\nUtiliza técnicas para representar la solución a problemas, mediante algoritmos o diagramas de flujo.\nDesarrolla modelos en Scratch, que permitan simular actividades de su entorno de aprendizaje.",
    "temas": [
     {
      "tema": "Programación",
      "conceptual": "Concepto.\nDefinición del Problema.\nEtapas: Análisis, Diseño y Desarrollo del Problema.",
      "procedimental": "Identificación y descripción de las etapas para la resolución de un problema.",
      "actitudinal": "Valora la utilidad de la aplicación de las etapas para resolver un problema.",
      "indicadores": "Expresa de manera clara, verbal o escrita, las etapas del ciclo de programación con miras a resolver problemas de la vida diaria.\nAplica de forma correcta las etapas para la resolución de problemas, utilizando técnica de desarrollo lógico.\nUtiliza algoritmo y diagrama de flujo para plantear una solución a problemas de forma correcta.",
      "actividades": "Grafica las etapas del ciclo de programación, utilizando el computador, a partir de la resolución de un problema para:\nConstruir un esquema representativo para la solución a problemas, utilizando técnicas de desarrollo lógico.\nAplicar técnicas de pseudocódigo y diagramas de flujo para el desarrollo lógico del mismo, en forma grupal.\nDiscutir en grupo las distintas soluciones a los problemas planteados.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Técnicas para el Desarrollo Lógico de Problemas",
      "conceptual": "Algoritmos.\nPseudocódigo.\nDiagrama de flujo.",
      "procedimental": "Descripción de los elementos básicos de las diferentes técnicas para el desarrollo lógico de problemas.",
      "actitudinal": "Interioriza las técnicas para la solución lógica de un problema.",
      "indicadores": "Explica de forma gráfica las estructuras que componen el Programa Scratch.",
      "actividades": "Diseña un mapa conceptual con la estructura de un programa en Scratch.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Scratch",
      "conceptual": "Introducción.\nEstructura.\nBloques.\nExtensiones.\nProgramación.",
      "procedimental": "Descripción de los elementos que forman la estructura de Scratch.\nIdentificación de los distintos tipos de bloques en Scratch.",
      "actitudinal": "Se interesa por conocer de forma correcta los distintos elementos que forman parte de la estructura de Scratch.\nValora la utilización de los bloques de Scratch en la construcción de un proyecto.",
      "indicadores": "Emplea los bloques de Scratch en el desarrollo de un Proyecto, que resuelva un problema planteado.",
      "actividades": "Confecciona un Mapa Conceptual, con los elementos estructurales del Programa Scratch, mediante CmapTools o aplicaciones similares.\nConstruye un Proyecto en Scratch, para solucionar un problema, en grupos de trabajo.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Ofimática",
  "grado": "12°",
  "horas": "2",
  "bachiller": "Comercio",
  "programa": "Ofimática 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Gestión documental básica",
    "objetivos": "Identifica los elementos y funciones de la oficina y la ofimática para mejorar la eficiencia administrativa, empleando herramientas digitales y técnicas de organización adecuadas.\nImplementa los principios y procedimientos del sistema de gestión documental (SGD) en los procesos de oficina para optimizar el flujo de información y asegurar el cumplimiento de las políticas institucionales.\nOrganiza archivos digitales siguiendo las normas del sistema de gestión documental (SGD), garantizando su conservación, integridad y fácil acceso.",
    "temas": [
     {
      "tema": "La oficina",
      "conceptual": "Concepto.\nEstructura y funciones.\nImportancia en la gestión administrativa.\nEvolución de la oficina y transición a la oficina digital.",
      "procedimental": "Identificación de lo que es una oficina a partir de ejemplos concretos.\nDescripción de la estructura y las funciones de la oficina mediante la observación de un caso real o simulado.\nExplicación de cómo la oficina contribuye a la eficiencia en la gestión administrativa utilizando situaciones prácticas.\nComparación de una oficina tradicional con una oficina digital a través de un cuadro o línea del tiempo.",
      "actitudinal": "Valora la importancia de mantener un entorno de trabajo ordenado y responsable dentro de la oficina.\nAsume una actitud colaborativa al trabajar en actividades que reflejan la estructura y funciones de la oficina.\nMuestra responsabilidad y compromiso en el cumplimiento de tareas que contribuyen a la gestión administrativa eficaz.\nAcepta con disposición positiva el uso de herramientas digitales como parte del proceso de modernización de la oficina.",
      "indicadores": "Reconoce y define correctamente el concepto de oficina en ejemplos y situaciones planteadas.\nDescribe con precisión la estructura y las funciones básicas de una oficina a partir de un caso real o simulado.\nExplica de manera clara la importancia de la oficina en la eficiencia de la gestión administrativa usando situaciones prácticas.\nCompara adecuadamente la oficina tradicional y la oficina digital, destacando los principales cambios y beneficios.",
      "actividades": "Cuadro comparativo sobre la evolución de la oficina:\nElabora un cuadro comparativo que muestre las características de la oficina tradicional y la oficina moderna, destacando cambios en estructura, funciones y herramientas.\nEnsayo breve: “La oficina y su papel en los negocios”:\nRedacta un ensayo corto (1–2 páginas) explicando el concepto de oficina, su importancia actual, y reflexionando sobre cómo ha evolucionado con la tecnología.\nLínea de tiempo sobre la evolución de la ofimática:\nElabora una línea de tiempo donde muestre los principales hitos en la evolución de la ofimática, desde las primeras máquinas de oficina hasta las herramientas digitales actuales.",
      "obj": [
       0
      ]
     },
     {
      "tema": "La Ofimática",
      "conceptual": "Conceptos.\nEstructuras.\nComponentes.",
      "procedimental": "Identificación de los conceptos fundamentales de la ofimática, relacionándolos con su aplicación en el ámbito académico y administrativo.\nAnálisis de la estructura de los sistemas ofimáticos, reconociendo la interacción entre hardware, software y usuarios.\nClasificación de los componentes de la ofimática según su función en el procesamiento, almacenamiento y presentación de la información.",
      "actitudinal": "Valoración de la importancia de la ofimática como herramienta esencial para la organización, eficiencia y productividad en los entornos educativos y laborales.\nResponsabilidad en el uso de herramientas ofimáticas, promoviendo buenas prácticas en la gestión de la información digital.\nDisposición para el aprendizaje y actualización continua en el uso de tecnologías ofimáticas.",
      "indicadores": "Describe los conceptos básicos de la ofimática y su importancia en los procesos administrativos y académicos.\nExplica la estructura de los sistemas ofimáticos, identificando sus elementos principales.\nDistingue los componentes de la ofimática y sus funciones dentro del manejo de la información.",
      "actividades": "Cuadro sinóptico o mapa conceptual.\nElaboración de un esquema que represente los conceptos, estructuras y componentes de la ofimática.\nInvestigación breve.\nInvestigación sobre el uso de herramientas ofimáticas en instituciones educativas o empresas, con socialización de resultados.\nActividad práctica guiada.\nIdentificación de componentes ofimáticos mediante el análisis de ejemplos reales de software y equipos utilizados en oficinas digitales.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Gestión de Documentos y Datos",
      "conceptual": "Procesador de texto.\nConcepto.\nDiversas aplicaciones.\nVentajas y desventajas.\nHoja de cálculo.\nDiversas aplicaciones.\nVentajas y desventajas.",
      "procedimental": "Elaboración de documentos digitales con formato estructurado y estilos adecuados para optimizar la presentación de información comercial, siguiendo criterios de orden, coherencia y normas establecidas.\nOrganización de datos en hojas de cálculo mediante fórmulas y funciones básicas para analizar y generar reportes financieros o administrativos, considerando exactitud, claridad y pertinencia en la información.",
      "actitudinal": "Valoración de la precisión en la elaboración de documentos y hojas de cálculo.\nResponsabilidad de la organización en el manejo de datos digitales.",
      "indicadores": "Registrar la información en documentos y hojas de cálculo manteniendo la confidencialidad y la veracidad de los datos.\nDiseñar archivos digitales con procesador de texto y hoja de cálculo trabajando en equipo de forma responsable y organizada.",
      "actividades": "Proyecto práctico de integración.\nElaborar un informe en procesador de texto que incluya portada, índice, tablas e imágenes, complementado con un anexo en hoja de cálculo donde se presenten datos comerciales organizados y un gráfico comparativo.\nEjercicio de casos prácticos.\nResuelve un caso práctico donde deba registrar ventas o gastos en una hoja de cálculo aplicando fórmulas básicas (suma, promedio, porcentajes) y luego redactar un breve análisis en procesador de texto con los resultados obtenidos.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Organización de archivos digitales",
      "conceptual": "Tipos de archivos y carpetas.\nBuenas prácticas de almacenamiento.\nCopia de seguridad.",
      "procedimental": "Identificación de los diferentes tipos de archivos y carpetas, reconociendo su función y uso dentro del sistema informático.\nAplicación de buenas prácticas para la organización y almacenamiento de archivos digitales, utilizando estructuras lógicas y nomenclaturas adecuadas.\nEjecución de copias de seguridad de archivos digitales, empleando métodos y herramientas básicas de respaldo.",
      "actitudinal": "Disposición para mantener el orden y la actualización permanente de los archivos y carpetas digitales.\nResponsabilidad en la organización y manejo de archivos digitales, orientada a la protección y conservación de la información.\nValoración de la importancia de las copias de seguridad como medida preventiva frente a la pérdida de datos.",
      "indicadores": "Clasifica correctamente los tipos de archivos y carpetas según su contenido y finalidad.\nOrganiza archivos digitales aplicando buenas prácticas de almacenamiento y nomenclatura.\nRealiza copias de seguridad de información digital, demostrando comprensión de su importancia.",
      "actividades": "Práctica guiada.\nOrganización de una estructura de carpetas en un equipo o entorno simulado, aplicando criterios de orden y clasificación.\nActividad práctica de respaldo.\nCreación de una copia de seguridad de archivos seleccionados utilizando medios locales o en la nube.\nLista de cotejo / rúbrica.\nEvaluación del orden, la correcta clasificación y la ejecución del respaldo de archivos digitales.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Sistema de Gestión documental (SGD)",
      "conceptual": "Concepto, importancia, beneficio.\nCiclo de vida de los documentos.\nClasificación, codificación y archivo.",
      "procedimental": "Comprensión del concepto de sistema de gestión documental, de manera práctica, qué es un SGD y cómo se aplica en una oficina, analizar las ventajas del SGD en la organización, seguridad y acceso a la información.\nAplicación del ciclo de vida de documentos para seguir las fases de creación, uso, conservación y eliminación de los documentos dentro del SGD.\nCodificación, organización y archivo de documentos según normas establecidas para mantener el orden institucional.",
      "actitudinal": "Valora la importancia de la gestión documental como medio para garantizar el orden, la seguridad y la conservación de la información.\nAsume una actitud responsable en la clasificación, codificación y archivo de documentos, respetando normas y procedimientos establecidos.\nDemuestra disposición para mantener actualizados y organizados los documentos a lo largo de su ciclo de vida.",
      "indicadores": "Explica el concepto, la importancia y los beneficios de la gestión documental dentro de una organización.\nDescribe las etapas del ciclo de vida de los documentos, reconociendo su aplicación en distintos contextos.\nClasifica y archiva documentos aplicando criterios básicos de codificación y organización.",
      "actividades": "Cuadro comparativo.\nElaboración de un cuadro donde el estudiante compare el manejo documental organizado versus el desorganizado, destacando la importancia, beneficios y consecuencias en la gestión de la información.\nActividad práctica de clasificación y archivo.\nClasificación y archivo de un conjunto de documentos simulados (digitales o físicos), aplicando criterios básicos de codificación, orden y conservación.\nInforme corto o reflexión escrita.\nRedacción de un informe breve en el que el estudiante describa el ciclo de vida de los documentos y reflexione sobre la importancia de la gestión documental en el ámbito académico o institucional.",
      "obj": [
       1,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Digitalización y conservación de documentos",
    "objetivos": "Comprende la importancia de digitalizar documentos para optimizar la gestión empresarial.\nAplica medidas de ciberseguridad y protección de datos para resguardar la información empresarial, cumpliendo con las políticas y normas legales vigentes en entornos digitales.\nConoce la importancia de las contraseñas seguras para proteger cuentas personales y empresariales.\nIdentifica buenas prácticas en el uso responsable de la tecnología en la vida académica y empresarial.",
    "temas": [
     {
      "tema": "Digitalización y conservación de documentos",
      "conceptual": "Escaneo y OCR (reconocimiento óptico de caracteres): de escáner a texto.\nPolíticas de retención y seguridad de información.",
      "procedimental": "Ejecución del proceso de digitalización de documentos mediante escaneo y aplicación de OCR, garantizando la correcta conversión de archivos físicos a formato digital editable.\nAplicación de políticas básicas de retención y seguridad de la información digital, considerando criterios de acceso, protección y conservación documental.",
      "actitudinal": "Valoración de la digitalización como medio para la preservación, accesibilidad y optimización de la gestión documental.\nResponsabilidad en el manejo de documentos digitalizados, respetando normas de seguridad y confidencialidad de la información.\nDisposición para aplicar buenas prácticas en la conservación y resguardo de documentos digitales.",
      "indicadores": "Digitaliza documentos físicos utilizando herramientas de escaneo y OCR, verificando la correcta conversión del texto.\nExplica la importancia de las políticas de retención y seguridad en la gestión de documentos digitales.\nAplica medidas básicas de conservación y protección de la información digital.",
      "actividades": "Práctica guiada de escaneo y OCR.\nDigitalización de un documento físico mediante escáner o dispositivo móvil, aplicando reconocimiento óptico de caracteres (OCR) y verificando la fidelidad del texto obtenido.\nActividad de organización y resguardo digital.\nClasificación y almacenamiento de documentos digitalizados en carpetas estructuradas, aplicando criterios básicos de seguridad y conservación.\nAnálisis y reflexión escrita.\nElaboración de una reflexión breve sobre la importancia de las políticas de retención y seguridad de la información en la gestión documental digital.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Ética profesional del asistente administrativo",
      "conceptual": "Concepto e importancia.\nVentajas y desventajas.\nCiberseguridad.\nConcepto e importancia.\nVentajas y desventajas.",
      "procedimental": "Análisis del concepto, la importancia, las ventajas y desventajas de la ética profesional en el desempeño del asistente administrativo.\nAplicación de principios básicos de ciberseguridad en el manejo de información y recursos digitales dentro del entorno administrativo.",
      "actitudinal": "Valoración de la ética profesional como base del comportamiento responsable y confiable del asistente administrativo.\nResponsabilidad en el uso de la información y los recursos tecnológicos, respetando normas de confidencialidad y seguridad digital.\nDisposición para adoptar prácticas éticas y seguras en el uso de las tecnologías de la información.",
      "indicadores": "Explica el concepto, la importancia, las ventajas y desventajas de la ética profesional en el ámbito administrativo.\nReconoce situaciones que requieren la aplicación de principios éticos y normas de ciberseguridad.\nAplica medidas básicas de ciberseguridad en actividades administrativas simuladas.",
      "actividades": "Análisis de casos.\nAnálisis de situaciones reales o simuladas donde se evidencien dilemas éticos y riesgos de ciberseguridad, proponiendo soluciones responsables.\nDebate o mesa redonda.\nDiscusión guiada sobre la importancia de la ética profesional y la ciberseguridad en el trabajo del asistente administrativo.\nActividad práctica guiada.\nIdentificación de buenas y malas prácticas en el uso de contraseñas, correos electrónicos y manejo de información confidencial.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Contraseña segura y phishing",
      "conceptual": "Concepto, importancia de phishing.\n¿Cómo prevenir?\nTipos de phishing más frecuentes.\nEjemplo de phishing en la vida diaria.",
      "procedimental": "Identificación del concepto y la importancia del phishing, reconociendo los riesgos asociados al uso inadecuado de contraseñas.\nCreación de contraseñas seguras utilizando combinaciones de letras, números y símbolos para proteger la información personal y empresarial, siguiendo criterios de complejidad y renovación periódica.\nIdentificación de correos y mensajes de phishing reconociendo señales de alerta para prevenir fraudes digitales y robo de información, aplicando protocolos de seguridad y verificación antes de interactuar con enlaces o archivos adjuntos.",
      "actitudinal": "Valoración de la seguridad de la información como responsabilidad personal y profesional.\nResponsabilidad en el manejo de contraseñas y datos personales, evitando prácticas que comprometan la seguridad digital.\nActitud crítica frente a mensajes, enlaces y solicitudes sospechosas en medios digitales.",
      "indicadores": "Explica el concepto, la importancia y los tipos más frecuentes de phishing.\nReconoce ejemplos de phishing en situaciones cotidianas, diferenciándolos de comunicaciones legítimas.\nAplica prácticas básicas de prevención para el uso de contraseñas seguras y la protección de la información.",
      "actividades": "Análisis de ejemplos reales o simulados.\nIdentificación de correos electrónicos, mensajes o sitios web que representen intentos de phishing, señalando sus características.\nTaller práctico.\nCreación de contraseñas seguras siguiendo criterios establecidos y análisis de errores comunes en la gestión de contraseñas.\nActividad reflexiva o estudio de caso.\nDescripción de un ejemplo de phishing en la vida diaria y propuesta de acciones preventivas ante la situación presentada.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Uso responsable de la tecnología",
      "conceptual": "Normas básicas de protección de la información.",
      "procedimental": "Aplicación de normas básicas de protección de la información al crear y gestionar contraseñas, acceder a plataformas digitales y utilizar dispositivos tecnológicos.\nIdentificación de riesgos comunes en el uso de la tecnología (phishing, acceso no autorizado, uso de redes públicas) y ejecuta acciones preventivas para proteger la información.\nAnálisis de situaciones de uso tecnológico y determina las prácticas adecuadas para el resguardo de la información personal y colectiva.",
      "actitudinal": "Fomentar una actitud responsable y ética en el uso de la tecnología, respetando las normas básicas de protección de la información personal y ajena.\nValorar la importancia de aplicar medidas de seguridad digital para prevenir riesgos y proteger la confidencialidad, integridad y disponibilidad de la información.",
      "indicadores": "Aplica normas básicas de protección de la información en situaciones cotidianas de uso de la tecnología, demostrando responsabilidad y criterio ético.\nReconoce prácticas seguras e inseguras en el manejo de información digital, explicando sus posibles consecuencias.",
      "actividades": "Análisis de situaciones reales:\nEl estudiante analiza casos o ejemplos relacionados con el uso de la tecnología (contraseñas compartidas, correos sospechosos, uso de redes públicas, manejo de datos personales) e identifica si se están aplicando o no las normas básicas de protección de la información, proponiendo acciones correctivas.\nCampaña educativa sobre uso seguro de la tecnología.\nEl estudiante diseña una pequeña campaña (cartel, presentación o video corto) dirigida a sus compañeros, enseñando normas básicas para proteger la información digital.",
      "obj": [
       3
      ]
     }
    ]
   },
   {
    "area": "Área 3. Portafolio digital",
    "objetivos": "Comprende qué es un portafolio digital y su importancia en la organización y presentación de evidencias académicas y profesionales.\nOrganiza un portafolio digital para mostrar de forma clara y profesional los trabajos y logros académicos, siguiendo normas de formato y buenas prácticas digitales.\nDiseña presentaciones digitales para organizar de manera profesional proyectos y evidencias académicas, siguiendo criterios de formato, seguridad y buenas prácticas.",
    "temas": [
     {
      "tema": "Portafolio digital",
      "conceptual": "Concepto, importancia.\nElementos que involucran un portafolio digital.\nHerramientas digitales.\nVentajas y desventajas.",
      "procedimental": "Explicación del concepto de portafolio digital y su importancia como herramienta para organizar y evidenciar el proceso de aprendizaje.\nIdentificación de los elementos que conforman un portafolio digital y descripción de la función de cada uno dentro de su estructura.\nUtiliza herramientas digitales adecuadas para la creación y gestión de un portafolio digital.\nAnaliza las ventajas y desventajas del uso del portafolio digital en el ámbito educativo.",
      "actitudinal": "Valora el portafolio digital como una herramienta significativa para evidenciar su aprendizaje y crecimiento académico.\nMuestra orden y responsabilidad en la organización de los elementos que conforman un portafolio digital.\nIdentifica correctamente los elementos que integran un portafolio digital y describe su función.\nDemuestra interés y compromiso en el uso adecuado de herramientas digitales para fines académicos.",
      "indicadores": "Explica el concepto de portafolio digital y reconoce su importancia dentro del proceso educativo.\nIdentifica correctamente los elementos que integran un portafolio digital y describe su función.\nUtiliza una herramienta digital apropiada para la creación y gestión de un portafolio digital.\nAnaliza las ventajas y desventajas del portafolio digital en comparación con otras formas de presentación de evidencias.",
      "actividades": "Elaborará un breve escrito donde explique qué es un portafolio digital y por qué es importante en el ámbito educativo.\nRealizará un esquema o lista donde identifique los elementos de un portafolio digital y explique brevemente la función de cada uno.\nCreará un portafolio digital básico utilizando una herramienta asignada, organizando sus evidencias de aprendizaje.\nElaborará un cuadro comparativo en donde presente las ventajas y desventajas del portafolio digital.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Presentaciones digitales",
      "conceptual": "Diseño efectivo de diapositivas.\nUso de multimedia e hipervínculo.\nTécnicas de presentación digital.",
      "procedimental": "Diseño de presentaciones digitales aplicando principios básicos de organización, diseño visual y uso adecuado del texto.\nIntegración de elementos multimedia e hipervínculos en una presentación digital para enriquecer la información y facilitar la navegación del contenido.",
      "actitudinal": "Valora la importancia de una presentación digital clara, estética y bien estructurada como medio para comunicar ideas de forma efectiva.\nDemuestra responsabilidad y creatividad al elaborar y exponer presentaciones digitales respetando normas básicas de diseño y comunicación.",
      "indicadores": "Elabora presentaciones digitales que aplican criterios de diseño efectivo, incorporando correctamente recursos multimedia e hipervínculos.\nAplica técnicas básicas de presentación digital al exponer contenidos, demostrando claridad, organización y dominio del tema.",
      "actividades": "Creación de presentación digital.\nRealizará una presentación digital sobre un tema asignado, aplicando diseño adecuado de diapositivas e integrando elementos multimedia e hipervínculos.\nUso adecuado de la presentación como apoyo visual.",
      "obj": [
       0,
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Comunicación electrónica",
    "objetivos": "Analiza el concepto e historia de las telecomunicaciones para comprender su evolución y aplicación en los negocios, siguiendo criterios de contexto histórico y tecnológico.\nRelaciona los avances tecnológicos en telecomunicaciones con la gestión de información en negocios para mejorar la eficiencia comunicativa, considerando la normativa y prácticas actuales del sector.\nDescribe los sistemas de telecomunicaciones para optimizar la comunicación empresarial, asegurando la eficiencia en los procesos de negocio y cumpliendo con normas de seguridad digital.",
    "temas": [
     {
      "tema": "Telecomunicaciones",
      "conceptual": "Concepto.\nHistoria.\nCaracterísticas.\nVentajas y desventajas.\nElementos.\nMedios físicos.\nTipos de telecomunicaciones.",
      "procedimental": "Identificación de los conceptos básicos de las telecomunicaciones mediante el análisis de ejemplos de comunicación cotidiana y empresarial.\nDescripción de la evolución histórica de las telecomunicaciones a través de esquemas, líneas de tiempo o cuadros comparativos.\nReconocimiento de las características, elementos y medios físicos de las telecomunicaciones mediante la observación de casos prácticos.\nClasificación de los diferentes tipos de telecomunicaciones según su medio, alcance y uso.\nAnálisis de las ventajas y desventajas de las telecomunicaciones en contextos académicos, sociales y empresariales.",
      "actitudinal": "Valora la importancia de las telecomunicaciones como medio fundamental para la comunicación y el desarrollo social.\nMuestra interés y disposición para comprender el funcionamiento de los sistemas de telecomunicación.\nAsume una actitud responsable en el uso de los medios de telecomunicación.\nReconoce el impacto positivo y negativo de las telecomunicaciones en la vida cotidiana y en los negocios.",
      "indicadores": "Define correctamente el concepto de telecomunicaciones y lo relaciona con situaciones reales.\nExplica de forma ordenada la evolución histórica de las telecomunicaciones destacando hitos relevantes.\nIdentifica las características, elementos y medios físicos de las telecomunicaciones en ejemplos concretos.\nClasifica adecuadamente los tipos de telecomunicaciones según sus características y usos.\nAnaliza las ventajas y desventajas de las telecomunicaciones argumentando su impacto en distintos contextos.",
      "actividades": "Línea de tiempo:\nEl estudiante elabora una línea de tiempo sobre la historia de las telecomunicaciones, señalando los principales avances tecnológicos.\nCuadro comparativo:\nEl estudiante realiza un cuadro comparativo donde identifique ventajas y desventajas de distintos tipos de telecomunicaciones (telefonía, internet, radio, televisión).\nEsquema o mapa conceptual:\nEl estudiante elabora un mapa conceptual que incluya los elementos, medios físicos y características de las telecomunicaciones.\nAnálisis de caso:\nEl estudiante analiza un caso sencillo donde explique la importancia de las telecomunicaciones en una empresa, institución educativa o situación cotidiana.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Negocios en las telecomunicaciones",
      "conceptual": "Importancia.\nImpacto.\nSeguridad digital.\nVentajas y desventajas.",
      "procedimental": "Identificación de la importancia de las telecomunicaciones en los negocios permitiendo reconocer cómo las telecomunicaciones facilitan la comunicación, coordinación y crecimiento empresarial.\nExploración de medidas de seguridad digital en entornos empresariales que permiten implementar protocolos de protección de datos, contraseñas y sistemas de información para prevenir riesgos cibernéticos.",
      "actitudinal": "Valora el impacto de las telecomunicaciones en las actividades comerciales fomentando una visión crítica y consciente sobre los cambios que generan las tecnologías en el entorno de los negocios.\nParticipa en la aplicación de medidas de seguridad digital que impulsen el cuidado de la información empresarial y personal frente a riesgos tecnológicos.\nSe compromete con la actualización de conocimientos de seguridad digital que promuevan la disposición a aprender y adaptarse continuamente a nuevas prácticas de protección de la información.",
      "indicadores": "Compara la relación entre innovaciones en telecomunicaciones y eficiencia comunicativa en una presentación grupal, considerando la normativa vigente.\nClasifica herramientas de telecomunicaciones aplicadas en negocios en una tabla comparativa según prácticas actuales del sector.\nEmplea los sistemas de telecomunicaciones en un esquema gráfico vinculándolos con procesos de negocio.\nDescribe los sistemas de telecomunicaciones en un informe escrito considerando la seguridad digital empresarial.\nSelecciona ejemplos de sistemas de telecomunicaciones en un ejercicio práctico aplicando normas de seguridad digital.",
      "actividades": "Informe sobre medios físicos y tipos de telecomunicaciones: el estudiante realiza un informe o presentación donde explique los medios físicos utilizados en telecomunicaciones (cable, fibra óptica, inalámbrico) y los tipos de telecomunicaciones (alámbricas, inalámbricas, móviles, satelitales), incluyendo ejemplos de aplicación en negocios y vida cotidiana.\nEnsayo sobre la importancia de las telecomunicaciones en los negocios: el estudiante redacta un ensayo breve explicando cómo las telecomunicaciones facilitan la comunicación, coordinación y eficiencia en los negocios.\nEstudio de caso sobre el impacto de la tecnología en una empresa: Se presenta un caso de una empresa que implementó soluciones de telecomunicaciones.\nEl estudiante debe analizar el impacto positivo o negativo en la productividad, comunicación y gestión de información.\nSimulación de políticas de seguridad digital: el estudiante propone normas o estrategias de seguridad digital para proteger la información de una empresa, considerando riesgos como ciberataques, filtración de datos o pérdida de información.",
      "obj": [
       1,
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Agroinformática",
  "grado": "12°",
  "horas": "2",
  "bachiller": "Agropecuario",
  "programa": "Agroinformática 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Herramientas TIC",
    "objetivos": "Aplica las herramientas del entorno web diseñando y compartiendo contenido educativo en línea con el fin de presentar actividades propias del agro.\nManeja, de forma correcta, sistemas multimedia con el propósito de desarrollar y presentar proyectos más dinámicos.\nEmplea los diferentes drones y elementos robóticos para la automatización de las tareas del agro.",
    "temas": [
     {
      "tema": "Aplicaciones online para el agro",
      "conceptual": "Aplicaciones online para el agro.",
      "procedimental": "Identificación y selección de aplicaciones web útiles para el agro (clima, precios, gestión de cultivos).\nCreación y configuración de herramientas digitales colaborativas (Google Drive, Trello, Canva).",
      "actitudinal": "Valora el uso de herramientas digitales para mejorar la productividad agropecuaria.\nMuestra disposición para aprender de forma autónoma.",
      "indicadores": "Utiliza aplicaciones online para organizar información agropecuaria.\nParticipa activamente en entornos colaborativos digitales.",
      "actividades": "Investiga aplicaciones online de utilidad para las tareas agropecuarias y mediante una presentación digital comparte en clase.\nForma grupos de trabajo.\nUtiliza Google o una app de IA para investigar el tema.\nInvestiga al menos 3 aplicaciones que se apliquen a su entorno.\nPrepara una presentación digital y comparte con la clase.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Diseño de materiales visuales educativos",
      "conceptual": "Diseño de materiales visuales educativos.",
      "procedimental": "Diseño de materiales visuales (infografías, etiquetas, folletos) para productos agropecuarios.\nAplicación de principios básicos de diseño gráfico (color, tipografía, jerarquía visual).",
      "actitudinal": "Demuestra creatividad y responsabilidad en la elaboración de materiales.\nRespeta los aportes de sus compañeros en trabajos colaborativos.",
      "indicadores": "Elabora diseños funcionales y estéticamente adecuados para el contexto agropecuario.\nJustifica sus decisiones de diseño con base en criterios técnicos.",
      "actividades": "Diseña material para mercadear sus productos de emprendimiento en una feria estudiantil:\nAfiches.\nTrípticos.\nEtiquetas de productos.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Inteligencia artificial",
      "conceptual": "Inteligencia artificial.",
      "procedimental": "Investigación y aplicaciones de IA en el agro (drones, sensores, predicción de cosechas).\nSimulación en el uso de IA mediante plataformas educativas o simuladores.\nAnálisis de las ventajas y riesgos del uso de IA en el campo.",
      "actitudinal": "Muestra interés por la innovación tecnológica.\nReflexiona críticamente sobre el impacto de la IA en el trabajo agropecuario.",
      "indicadores": "Explica cómo la IA puede transformar procesos agropecuarios.\nPropone ideas para integrar IA en contextos rurales.",
      "actividades": "Investigar qué es la IA, cómo funciona y cómo se aplica en el agro (sensores, drones, predicción de cosechas, etc.).\nUtiliza un buscador para investigar el tema.\nDiseña una presentación digital para compartir.\nDiseña un mapa mental o infografía digital sobre aplicaciones de IA en el agro.\nEn grupos, elegir un problema agropecuario local (plagas, riego, logística, clima) que podría resolverse con IA.\nPresenta en plenaria, las posibles soluciones a los problemas planteados.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 2. Interacción web",
    "objetivos": "Desarrolla sitios funcionales orientados al contexto agropecuario, promoviendo el uso responsable de tecnologías digitales.\nCrea instrumentos de recolección de datos eficientes, útiles en procesos agropecuarios como encuestas, registros y control de producción.\nCrea espacios informativos que promuevan la divulgación de conocimientos agropecuarios y experiencias productivas.",
    "temas": [
     {
      "tema": "Páginas Web",
      "conceptual": "Tipos.\nDiseño.\nProgramación.",
      "procedimental": "Identificación de los distintos tipos de páginas web (estáticas, dinámicas, institucionales, comerciales, educativas, etc.).\nAnálisis de los elementos básicos del diseño web (estructura, navegación, estética, usabilidad).\nReconocimiento de los lenguajes y herramientas de programación web (HTML, CSS, JavaScript).\nAplicación de conceptos básicos para crear una página web sencilla.",
      "actitudinal": "Valora la importancia de diseñar páginas web útiles para compartir información.",
      "indicadores": "Clasifica correctamente los tipos de páginas web según su función y estructura.\nDescribe los elementos clave del diseño web con ejemplos.\nReconoce y utiliza etiquetas básicas de HTML y estilos CSS.\nCrea una página web funcional con estructura, diseño y contenido básico.",
      "actividades": "Desarrolla un formulario de selección múltiple sobre tipos de páginas web.\nActividad práctica: diseña un boceto de página web en papel o digital.\nConfecciona una página usando etiquetas HTML, CSS.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Formularios",
      "conceptual": "Tipos.\nDiseño.",
      "procedimental": "Elaboración de un formulario como base para la recolección de datos.",
      "actitudinal": "Valora los formularios como herramientas para recolectar información.",
      "indicadores": "Diseña formularios en línea como base para la recolección de datos en proyectos.",
      "actividades": "Crea y diseña diversos formularios para recabar información de proyectos y los comparte en grupo.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Blog",
      "conceptual": "Elementos.\nImportancia.\nUtilidad.\nDiseño de Blog.",
      "procedimental": "Descripción de los elementos, importancia y utilidad de un blog como herramienta de divulgación de información.\nConfección de un blog para mostrar proyectos agropecuarios.",
      "actitudinal": "Aprecia la importancia, los elementos y la utilidad que brindan los blogs como herramienta de divulgación.\nComparte información de proyectos agropecuarios, a través de un blog.",
      "indicadores": "Explica con claridad, a través de una presentación interactiva, los elementos que componen un blog.\nDiseña un blog, utilizando una aplicación en línea, que muestre los avances de un proyecto.",
      "actividades": "Diseña una presentación interactiva, que muestre los elementos de un blog, su importancia y utilidad.\nCrea un blog, mediante aplicaciones en línea.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 3. Robótica",
    "objetivos": "Identifica la interfaz de usuario, el firmware, los menús, que son elementos importantes en el manejo de un robot, tomando conciencia de la importancia de estos para entrar a desarrollar la lógica del dispositivo robótico.\nReconoce con exactitud las diversas paletas de programación que le ofrece el software valorando que son parte fundamental en la programación de los sistemas robóticos.\nPrograma diversos simuladores robóticos, funcionales que dan solución a un problema o ejecutan tareas específicas, tomando conciencia de la importancia de desarrollar una buena lógica.",
    "temas": [
     {
      "tema": "Robótica agrícola",
      "conceptual": "Conceptos.\nClasificación.",
      "procedimental": "Construcción analítica del concepto y clasificación de robótica agrícola.",
      "actitudinal": "Se interesa por conocer los conceptos y clasificación de los distintos robots utilizados en el área agrícola.",
      "indicadores": "Realiza una adecuada identificación de los diferentes elementos de programación, fundamentales para programar.",
      "actividades": "Realiza un mapa conceptual, en el aula, de la clasificación de la robótica agrícola con una herramienta digital.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Elementos de entrada y salida de los dispositivos robóticos",
      "conceptual": "Sensores.\nActuadores.\nFuncionamiento.",
      "procedimental": "Identificación de los diferentes elementos de entrada/salida, sensores, actuadores y funcionamiento de la programación del software para llevar a cabo una programación sencilla del robot.",
      "actitudinal": "Valora la importancia de reconocer con efectividad las funciones de los elementos de programación de forma tal que le permitan desarrollar una lógica que dé solución a un problema o ejecute una tarea.",
      "indicadores": "Se interesa por identificar la funcionalidad de cada uno de los elementos que se utilizan en un robot para que ejecute tareas específicas.",
      "actividades": "Accede, de forma responsable, al menú de programación del hardware e inicia la escritura de un sencillo programa.\nRealiza taller en el aula, donde programa el movimiento simulado de un robot, lo ejecuta, para ver cómo se mueve.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Diseño y construcción de un sistema robótico",
      "conceptual": "Diseño.\nConstrucción.",
      "procedimental": "Elaboración de un diseño y construcción de prototipo de un sistema robótico.",
      "actitudinal": "Se interesa e interioriza la importancia en el diseño y construcción de un sistema robótico aplicado al área agropecuaria.",
      "indicadores": "Crea sus propios bloques de diseño y colabora en la construcción de un prototipo robótico.",
      "actividades": "Prepara lógicamente la programación para que el prototipo avance en línea recta, se detenga, gire y se mueva hacia atrás, utilizando los elementos de programación, para luego presentarlo en el aula.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Programación",
      "conceptual": "Programación.",
      "procedimental": "Demostración de los elementos de programación que serán utilizados.",
      "actitudinal": "Valora la importancia de reconocer con efectividad las funciones de los elementos de programación de forma tal que le permitan desarrollar una lógica que dé solución a un problema o ejecute una tarea.",
      "indicadores": "Aplica, de forma correcta, los elementos de programación necesarios para resolver un problema o ejecutar una tarea.",
      "actividades": "Resuelve laboratorios, donde aplicará la programación y simulación de los elementos en el programa, con la utilización de los diferentes sensores, para llevar al robot a ejecutar tareas específicas.",
      "obj": [
       1,
       2
      ]
     }
    ]
   }
  ]
 },
 {
  "materia": "Taller de Sistemas Robóticos",
  "grado": "12°",
  "horas": "3",
  "bachiller": "Tecnología Informática",
  "programa": "Taller de Sistemas Robóticos 12° · Actualización 2026 (fase de validación)",
  "competencias": [
   "Tratamiento de la información y competencia digital",
   "Aprender a aprender",
   "Informática"
  ],
  "areas": [
   {
    "area": "Área 1. Robótica y robots",
    "objetivos": "Comprende los conceptos fundamentales del desarrollo histórico de la robótica, identificando sus principales áreas de aplicación y reflexionando sobre su impacto en la sociedad y la eficiencia tecnológica para la solución de problemas reales.\nAplica principios de funcionamiento de mecanismos y sistemas robóticos, diseñando y construyendo prototipos funcionales que integren movimiento, transmisión de fuerza y control automatizado, mediante prácticas de laboratorio y simulaciones, para resolver problemas reales con soluciones tecnológicas eficientes.\nImplementa código de ética y protocolos de seguridad, evaluando casos de dilemas éticos y el desempeño de aplicaciones robóticas, para argumentar su alineación con principios de derechos humanos, equidad y responsabilidad.",
    "temas": [
     {
      "tema": "Historia de la Robótica",
      "conceptual": "Leyendas y mitos.\nEtapas de desarrollo.\nTaxonomías.\nCronológicas.\nArquitectónicas.",
      "procedimental": "Explicación y reconocimiento de la historia de la robótica.",
      "actitudinal": "Valoración de la influencia cultural y literaria en la creación de conceptos robóticos.",
      "indicadores": "Comunica de manera clara y estructurada, mediante exposiciones orales, los principales hitos en la evolución de la robótica y sus aplicaciones en distintos ámbitos de la vida cotidiana.",
      "actividades": "Investiga las etapas clave en la evolución histórica de la robótica, desde sus orígenes hasta la actualidad, y elabora una línea de tiempo ilustrada.\nRedacta un ensayo reflexivo sobre cómo la robótica ha influido en el desarrollo de la sociedad y en las actividades humanas cotidianas, a partir de la consulta de fuentes confiables y con apoyo de una guía temática.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Definición y conceptos",
      "conceptual": "¿Qué es robótica?\n¿Qué es robot?\nConceptos básicos.",
      "procedimental": "Realización de análisis del concepto de robótica y robots.",
      "actitudinal": "Desarrollo del interés por la clasificación de sistemas robóticos con criterios técnicos y pensamiento lógico.",
      "indicadores": "Explica con claridad, a partir de sus aprendizajes, la diferencia entre robótica y robots, destacando su relevancia en el desarrollo tecnológico y su impacto en la vida humana.",
      "actividades": "Elabora un mapa conceptual colaborativo usando aplicaciones para smartphone o computadora que relacione términos como: robot, sensor, actuador, programación, autonomía, inteligencia artificial.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Áreas de aplicación",
      "conceptual": "Industrial.\nEducación.\nInvestigación.\nMedicina.\nAgricultura.\nEspacial.",
      "procedimental": "Identificación de las diversas áreas donde se aplica la robótica.",
      "actitudinal": "Toma de conciencia del amplio campo de aplicación de la robótica en la vida diaria.",
      "indicadores": "Reconoce y analiza las diversas áreas de aplicación de la robótica en el mundo actual, identificando ejemplos reales que evidencian su impacto en los diversos sectores.",
      "actividades": "Prepara un stand informativo sobre las principales áreas de aplicación de la robótica, mediante trabajo colaborativo y uso de recursos visuales, para presentar ejemplos reales y su impacto en la sociedad.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Clasificación de los Robots",
      "conceptual": "Tipos de robots móviles (diferenciales, triciclo, orugas, entre otros).",
      "procedimental": "Identificación de los tipos de robot y su aplicación en la robótica.",
      "actitudinal": "Interés de conocimiento de las distintas formas de movilidad robótica.",
      "indicadores": "Clasifica correctamente diferentes tipos de robots según su función, forma, nivel de autonomía y entorno de aplicación, utilizando ejemplos reales o simulados, y argumenta su clasificación con base en criterios técnicos y sociales.",
      "actividades": "Crea una infografía que presente la clasificación de los robots por su función, por su forma y por su nivel.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Leyes de la Robótica (Asimov) y ética en la robótica",
      "conceptual": "Leyes de la Robótica (Asimov) y ética en la robótica.",
      "procedimental": "Definición de las Tres Leyes de la Robótica de Asimov y análisis de su origen en la ciencia ficción y su influencia ética en el desarrollo de los robots.",
      "actitudinal": "Interés de conocimiento de las distintas formas de movilidad robótica.",
      "indicadores": "Explica las Tres Leyes de la Robótica propuestas por Isaac Asimov, relacionándolas con dilemas éticos actuales en el uso de robots, y argumenta su aplicación o limitaciones en contextos reales.",
      "actividades": "Elabora una investigación de campo sobre la existencia de robots o sistemas robóticos reales en empresas, realiza entrevistas y presenta tus hallazgos.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Introducción a la Robótica ética",
      "conceptual": "Dilemas éticos en la robótica.\nDerechos humanos y robótica.\nCódigo de ética y buenas prácticas.",
      "procedimental": "Comprensión y análisis sobre los principios éticos en robótica aplicando en casos reales.",
      "actitudinal": "Participación en la resolución colaborativa de problemas técnicos.",
      "indicadores": "Analiza las Leyes de la Robótica propuestas por Isaac Asimov y reflexiona críticamente sobre los principios éticos relacionados con el diseño, uso y desarrollo de robots, considerando su impacto en la sociedad y en la toma de decisiones humanas.",
      "actividades": "Escribe un ensayo argumentativo sobre un caso ético relacionado con el uso de robots, a partir del análisis de un escenario proporcionado por el docente y aplicando una postura personal fundamentada.\nDibuja un boceto del prototipo robótico con enfoque ético (puede ser gráfico o digital).\nDiseña una presentación colaborativa del código ético del aula, construido con base en los valores discutidos.",
      "obj": [
       0,
       2
      ]
     },
     {
      "tema": "Mecanismo",
      "conceptual": "Conceptos de engranajes, palancas, fuerza, torque.\nEstructuras robóticas:\nDiseño básico de chasis y mecanismos de movimiento.",
      "procedimental": "Comprensión y aplicación de los principios mecánicos (engranajes, palancas, fuerza, torque) en el diseño y construcción de estructuras robóticas básicas, mediante prototipado y experimentación práctica.",
      "actitudinal": "Participa activamente en la resolución de problemas técnicos de forma colaborativa.",
      "indicadores": "Identifica y explica el funcionamiento de mecanismos utilizados en sistemas robóticos.\nReconoce su importancia en el diseño, movimiento y control de robots mediante ejemplos prácticos.",
      "actividades": "Modela prototipos teóricos y prácticos de robots a escala, integrando mecanismos y componentes básicos que cumplan funciones específicas (como desplazamiento, agarre).",
      "obj": [
       1
      ]
     }
    ]
   },
   {
    "area": "Área 2. Sensores, actuadores y microcontroladores",
    "objetivos": "Comprende los principios básicos de la electrónica y su aplicación en sistemas robóticos, identificando componentes como resistencias, sensores, actuadores y microcontroladores, para integrarlos en el diseño y funcionamiento de robots funcionales.\nIdentifica los elementos de entrada y salida de un sistema robótico, valorando su función en el diseño y construcción del robot, para garantizar la operación adecuada del sistema.\nImplementa sistemas de visión por computadora en robótica, utilizando hardware especializado y modelos de inteligencia artificial, para desarrollar funciones de navegación autónoma en entornos controlados.",
    "temas": [
     {
      "tema": "Fundamentos de Electrónica Básica y Robótica",
      "conceptual": "Electrónica Básica.\nCircuitos básicos (serie, paralelo).\nLey de Ohm.\nConcepto de corriente, voltaje, potencia.\nComponentes electrónicos.\nActivo.\nPasivo.\nUso de multímetro.",
      "procedimental": "Aplicación de los principios básicos de electrónica en el diseño y análisis de circuitos simples para robótica, mediante metodologías prácticas que incluyan experimentación, mediciones precisas y desarrollo de prototipos.\nObservación y distinción de las características físicas y la simbología de componentes electrónicos activos y pasivos.\nAplicación de la Ley de Ohm en la resolución de problemas eléctricos básicos mediante el cálculo de voltaje, corriente y resistencia.\nUso de hojas de datos (datasheets) para la consulta de especificaciones técnicas como valores nominales, tolerancias y aplicaciones.",
      "actitudinal": "Demostración de curiosidad y disposición para experimentar con diferentes tipos de circuitos.\nInterés de aplicación de principios físicos y matemáticos en problemas prácticos.\nResponsabilidad de la aplicación correcta de la Ley de Ohm en el análisis de situaciones eléctricas, demostrando precisión y cuidado en los cálculos.\nDemostración de compromiso, curiosidad y responsabilidad en el estudio y aplicación de componentes electrónicos.\nValoración de la importancia de seguir protocolos y normas de seguridad en el uso de equipos de medición.",
      "indicadores": "Interpreta diagramas esquemáticos de circuitos en serie y paralelo y los traslada a una implementación física correcta.\nAplica la Ley de Ohm y la fórmula P=VI para calcular y verificar, mediante mediciones experimentales con multímetro en un circuito eléctrico, los parámetros (V, I, R, P), asegurando precisión en los resultados y cumplimiento de normas de seguridad.\nClasifica correctamente componentes electrónicos comunes (resistencias, LEDs, motores, sensores, transistores) en activos y pasivos, durante actividades de laboratorio o simulación, justificando su función dentro del circuito.\nUtiliza un multímetro de manera segura para medir magnitudes eléctricas básicas (voltaje, corriente y resistencia) en un circuito robótico simple.",
      "actividades": "Construye un mapa conceptual colaborativo que relacione conceptos de circuitos eléctricos, usando aplicaciones móviles de diseño, para organizar visualmente la información trabajada en clase.\nEsquematiza circuitos en serie, paralelo y combinados utilizando un simulador digital, y presenta el diseño en clase explicando su funcionamiento.\nIdentifica y clasifica al menos seis componentes electrónicos en activos y pasivos, mediante la observación y análisis de sus características físicas y funcionales durante una actividad práctica.\nElabora un cuadro para registrar los valores medidos con multímetro (voltaje de una pila, resistencia de un resistor y corriente en un circuito serie o paralelo con LED), siguiendo la guía de laboratorio.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Elementos de entrada y salida de los dispositivos robóticos",
      "conceptual": "Sensores.\nActuadores.\nPeriféricos.",
      "procedimental": "Explicación y análisis de los elementos de entrada y salida (E/S) en dispositivos robóticos, comprendiendo su conexión funcional.\nSelección de sensores para el diseño de sistemas robóticos orientados a la ejecución de tareas específicas.\nIdentificación de los tipos de actuadores según su funcionamiento para su integración adecuada en el diseño de robots funcionales.\nDiseño, implementación y evaluación del uso de periféricos de entrada y salida en sistemas robóticos, aplicando conocimientos técnicos para su integración y funcionamiento.",
      "actitudinal": "Desarrollo de una valoración crítica sobre la relevancia de los elementos de entrada y salida en dispositivos robóticos.\nDemostración de responsabilidad y concentración durante el testeo de sensores.\nValoración de la importancia del uso de actuadores.\nDesarrollo de una actitud proactiva, responsable y reflexiva hacia el estudio y uso de periféricos en robótica.",
      "indicadores": "Define con sus propias palabras, de manera verbal y clara, los elementos de entrada y salida (E/S) en un sistema robótico.\nReconoce los distintos tipos de sensores utilizados en robótica y describe su función en la construcción de un robot programable.\nDescribe verbalmente, con claridad, las funciones y diferencias entre los actuadores.\nAnaliza el desempeño de los periféricos en el sistema robótico durante pruebas de laboratorio o simulación, identificando con precisión fortalezas y áreas de mejora con base en parámetros técnicos.",
      "actividades": "Desarrolla un laboratorio sobre componentes electrónicos clasificándolos en activos y pasivos, mediante prácticas guiadas que incluyan su identificación y funcionamiento.\nElabora una analogía entre un sistema robótico y el cuerpo humano, utilizando ejemplos conceptuales que destaquen la función de sensores y actuadores.\nElabora una presentación digital sobre los sensores digitales y analógicos utilizados en sistemas robóticos, identificando cada tipo y describiendo sus aplicaciones.\nDiseña un mapa conceptual sobre los actuadores y sus campos de aplicación, utilizando software de organización gráfica para representar sus funciones y usos.\nElabora modelos teóricos y prácticos de robots a escala integrando actuadores y sensores, mediante actividades de construcción guiada, para cumplir funciones específicas como desplazamiento o agarre.\nCrea un cuadro comparativo para evaluar el desempeño de distintos periféricos de entrada y salida en un sistema robótico, utilizando criterios técnicos previamente establecidos.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Introducción a los Microcontroladores",
      "conceptual": "Tipos.\nCaracterísticas y capacidades.",
      "procedimental": "Identificación de los tipos de microcontroladores según su arquitectura y aplicación.",
      "actitudinal": "Disposición de análisis y comparación de características técnicas para seleccionar el microcontrolador adecuado.",
      "indicadores": "Compara los tipos de microcontroladores más comunes identificando sus características principales, capacidades de procesamiento y campos de aplicación típicos en robótica.",
      "actividades": "Elabora un cuadro comparativo de al menos tres microcontroladores (Arduino, ESP32, Raspberry Pi Pico), analizando arquitectura, puertos, memoria, velocidad y aplicaciones robóticas.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Robótica con visión",
      "conceptual": "Concepto.\nComponentes.\nAlgoritmos de IA.",
      "procedimental": "Ejecución de visión artificial en robótica mediante cámaras y sensores, procesando imágenes para navegación, detección de objetos o control autónomo usando IA.",
      "actitudinal": "Empatía de valoración de los posibles usos sociales de la visión computarizada.",
      "indicadores": "Explica el concepto de robótica con visión artificial, su importancia en aplicaciones como navegación autónoma, reconocimiento de objetos o control de calidad, y compara los componentes clave del sistema describiendo la función de cada uno en un robot.",
      "actividades": "Investiga y presenta un caso real de aplicación de visión artificial en robótica (ej: robot aspirador, brazo robótico con visión), identificando los componentes de hardware (cámara, sensores) y el tipo de algoritmo de IA utilizado (detección de objetos, clasificación de imágenes).",
      "obj": [
       2
      ]
     },
     {
      "tema": "Tecnologías de comunicación inalámbrica",
      "conceptual": "Bluetooth.\nWi-Fi.\nZigbee.\nLoRa.\nNFC/RFID.\nRadio Frecuencia.\n5G/LTE.",
      "procedimental": "Exploración y aplicación de tecnologías de comunicación inalámbrica en sistemas robóticos para la transmisión de datos entre dispositivos.",
      "actitudinal": "Valoración de la importancia de la conectividad inalámbrica en sistemas robóticos.",
      "indicadores": "Clasifica tecnologías inalámbricas por alcance y consumo, y argumenta su uso en robótica, IoT y automatización industrial.",
      "actividades": "Diseña un prototipo básico de visión robótica para una tarea específica, describiendo los componentes requeridos y el flujo del algoritmo de IA necesario para su funcionamiento.",
      "obj": [
       0
      ]
     }
    ]
   },
   {
    "area": "Área 3. Construcción de estructuras robóticas",
    "objetivos": "Comprende los componentes que intervienen en la construcción de un robot, valorando su importancia para lograr diseños robóticos eficientes.\nAplica tecnologías emergentes en robótica, como inteligencia artificial, sensores avanzados, visión computacional y sistemas ciberfísicos, mediante el diseño y prototipado de soluciones funcionales, para responder a necesidades reales y fomentar la innovación y el trabajo colaborativo.\nDiseña prototipos robóticos funcionales mediante herramientas de fabricación digital (impresión 3D, corte láser y modelado CAD), integrando componentes electrónicos y mecánicos, con el fin de desarrollar soluciones innovadoras a desafíos técnicos y sociales y promover la creatividad y el pensamiento ingenieril.",
    "temas": [
     {
      "tema": "Estructura de los robots",
      "conceptual": "Componentes principales.\nSensores.\nActuadores.\nDispositivos periféricos.\nCableado.\nMicrocontrolador.",
      "procedimental": "Explicación de la importancia y aplicación de los diferentes sensores, actuadores y microcontroladores para la construcción de un prototipo robótico, así como la demostración de su funcionamiento.\nPrueba de armado de circuitos usando sensores y actuadores en un sistema robótico.",
      "actitudinal": "Valoración de la importancia de conocer las características y funciones de las piezas necesarias para construir un robot funcional.",
      "indicadores": "Analiza y describe la estructura de un robot identificando sus componentes principales, aplicando conocimientos interdisciplinarios de ciencia, tecnología, ingeniería y matemáticas, mediante el diseño o simulación de un modelo funcional que responda a una necesidad real.",
      "actividades": "Elabora un esquema o dibujo técnico del robot con etiquetas y explicaciones, considerando la estructura funcional, los circuitos eléctricos y mediciones proporcionales o a escala.\nParticipa en un juego de roles titulado “Soy un componente”, en el que cada estudiante representa una parte del sistema robótico y simula los procesos de coordinación e interacción entre ellos.",
      "obj": [
       0,
       1
      ]
     },
     {
      "tema": "Nuevas Tecnologías Emergentes para Robótica",
      "conceptual": "Simuladores.",
      "procedimental": "Realización de una demostración práctica usando simuladores robóticos digitales, construyendo circuitos, programando y observando el funcionamiento del robot para identificar sus componentes y su comportamiento ante distintos estímulos.",
      "actitudinal": "Interés de aprendizaje del armado de un robot usando piezas, sensores y actuadores para ejecutar tareas específicas.",
      "indicadores": "Utiliza adecuadamente las herramientas básicas de simuladores robóticos digitales para construir y programar modelos virtuales.",
      "actividades": "Simula un entorno (fábrica, granja u hospital), programa el robot para realizar tareas específicas y reflexiona sobre el impacto de la robótica en ese campo.",
      "obj": [
       1,
       2
      ]
     },
     {
      "tema": "Inteligencia artificial (IA) y aprendizaje automático",
      "conceptual": "Inteligencia artificial (IA) y aprendizaje automático.",
      "procedimental": "Utilización de IA y algoritmos de aprendizaje automático.",
      "actitudinal": "Curiosidad de comprensión sobre cómo las máquinas aprenden y toman decisiones.",
      "indicadores": "Reconoce los conceptos fundamentales de la Inteligencia Artificial y el Aprendizaje Automático, diferenciando sus aplicaciones y funcionamiento en diversos contextos tecnológicos.\nDiseña propuestas creativas que integren IA para resolver problemas reales, aplicando conocimientos interdisciplinarios de ciencia, tecnología, ingeniería, arte y matemáticas.",
      "actividades": "Utiliza simuladores o plataformas educativas (Teachable Machine, Scratch con IA o herramientas de Google AI) para experimentar con modelos básicos de aprendizaje automático.",
      "obj": [
       1
      ]
     },
     {
      "tema": "Control remoto y monitoreo de aplicaciones móviles (IoT)",
      "conceptual": "Control remoto y monitoreo de aplicaciones móviles (IoT).",
      "procedimental": "Manejo de robots mediante Internet de las cosas (IoT) utilizando aplicaciones móviles.",
      "actitudinal": "Demostración de responsabilidad en el uso de datos y algoritmos.\nInterés de conexión y control eficiente de dispositivos.\nDemostración de responsabilidad en el uso de redes y datos.",
      "indicadores": "Programa sistemas básicos de control remoto y monitoreo mediante aplicaciones móviles en entornos de simulación o reales, aplicando principios de Internet de las Cosas (IoT), y demostrando comprensión de la interacción entre dispositivos, redes y plataformas digitales para resolver necesidades concretas.",
      "actividades": "Construye un proyecto interdisciplinario que incorpore un sistema básico de control remoto y monitoreo de dispositivos domésticos, utilizando aplicaciones móviles y conceptos de Internet de las Cosas (IoT).",
      "obj": [
       1
      ]
     },
     {
      "tema": "Integración de Asistentes Virtuales (Voz y reconocimiento de comandos)",
      "conceptual": "Integración de Asistentes Virtuales (Voz y reconocimiento de comandos).",
      "procedimental": "Identificación de las ventajas y riesgos del uso de asistentes virtuales por voz en distintos contextos.",
      "actitudinal": "Valoración del uso responsable y ético de la tecnología, respetando la privacidad y la seguridad de los datos.",
      "indicadores": "Analiza críticamente el impacto del uso de asistentes virtuales en la vida diaria, considerando aspectos éticos, de privacidad y seguridad digital.",
      "actividades": "Estructura un proyecto que integre aplicaciones de asistente virtual (Google Assistant, Siri o Alexa) con microprocesadores para controlar por voz la ejecución de acciones.",
      "obj": [
       2
      ]
     },
     {
      "tema": "Fabricación Digital y Prototipado",
      "conceptual": "Circuitos manuales.\nCorte láser y fresado CNC.\nDiseño, impresión 3D y escaneo 3D.",
      "procedimental": "Diseño y prueba de prototipos funcionales.\nUso de CNC para la elaboración de PCB y prototipos rápidos mediante software CAD.\nElaboración de modelos 3D para mecanismos utilizados en la propuesta de sistemas robóticos.",
      "actitudinal": "Valoración de la importancia de las herramientas de fabricación digital (impresión 3D, corte láser, CNC, escaneo 3D y software CAD).\nCreatividad y proactividad en el diseño de soluciones tridimensionales.\nDemostración de apertura a la retroalimentación para mejorar sus diseños.\nPerseverancia de aprendizaje ante fallos de impresión.",
      "indicadores": "Diseña prototipos funcionales utilizando herramientas de fabricación digital.\nAplica principios de ingeniería, matemáticas y tecnología para la resolución de problemas, demostrando creatividad, precisión técnica y capacidad de mejora continua.",
      "actividades": "Produce una pieza funcional aplicando conocimientos de diseño digital para crear un componente robótico.\nIdentifica un problema cotidiano en el entorno escolar, doméstico o comunitario y modela en 3D un objeto que brinde una solución integral.",
      "obj": [
       2
      ]
     }
    ]
   },
   {
    "area": "Área 4. Programación de sistemas robóticos",
    "objetivos": "Identifica la interfaz del editor de programación y los menús del sistema, para manejar el controlador y los dispositivos integrados en el robot, comprendiendo su importancia en el desarrollo de la lógica robótica.\nReconoce y aplica instrucciones de programación del software de manera precisa, valorando su papel como base para el desarrollo de sistemas robóticos funcionales.\nPlanifica, programa y presenta proyectos robóticos funcionales que integren diseño mecánico, electrónica, programación, fabricación digital y tecnologías emergentes, mediante el trabajo colaborativo y la resolución de problemas reales, demostrando autonomía y pensamiento crítico.",
    "temas": [
     {
      "tema": "Entorno de editor de programación",
      "conceptual": "Instalación.\nMenú del editor y sus partes:\nBarra de herramientas.\nÁrea de trabajo.\nConfiguración.\nGestor de controlador.",
      "procedimental": "Configuración y manejo del entorno de programación, ajustando la barra de herramientas y el área de trabajo según necesidades.\nIdentificación de los elementos o bloques de programación que son fundamentales en la programación.",
      "actitudinal": "Valoración de la autonomía en el proceso de configuración del entorno.\nInterés de navegación y localización de los elementos del entorno de edición de programación de manera autónoma.",
      "indicadores": "Identifica con precisión los componentes del entorno del editor de programación en ejercicios prácticos, distinguiéndolos de acuerdo con su función y uso.\nConfigura desde la barra de herramientas el área de trabajo del editor de programación durante el desarrollo del proyecto, basado en el requerimiento de este.",
      "actividades": "Realiza una exploración guiada del editor de programación mediante preguntas diagnósticas.\nConfigura y documenta la personalización del entorno de desarrollo, capturando y explicando cada ajuste realizado en un reporte detallado.",
      "obj": [
       0
      ]
     },
     {
      "tema": "Fundamentos de programación",
      "conceptual": "Conceptos de algoritmo y lógica computacional.\nLenguajes de programación usados en robótica.\nEstructura básica de programación.\nEstructura de Control.\nFunciones personalizadas y reutilización de código.\nProgramación con IA.\nComunicación entre Dispositivos.\nSimulación y depuración de código.",
      "procedimental": "Creación y Estructuración de algoritmos mediante diseño y planificación en el área de trabajo del editor.\nDepuración y mejora de código mediante simulación, identificando errores y optimizando funciones personalizadas.",
      "actitudinal": "Demostración de un enfoque proactivo en la comprensión de los fundamentos y normas de la programación.\nResolución de problemas de programación mediante una metodología lógica y ordenada y con persistencia en la depuración continua.",
      "indicadores": "Explica los conceptos básicos de programación y su relación con la robótica en una exposición o informe escrito, utilizando terminología adecuada y ejemplos pertinentes.\nCrea un algoritmo básico en pseudocódigo o diagrama de flujo que resuelva un problema sencillo, garantizando la secuencia lógica y coherente de instrucciones.\nIdentifica y describe los errores en el código mediante herramientas de simulación, proponiendo correcciones que permitan su correcta ejecución.",
      "actividades": "Realiza un cuestionario teórico sobre conceptos básicos para validar sus conocimientos.\nDesarrolla un algoritmo avanzado en un editor de programación y determina si presenta errores de sintaxis o de lógica.",
      "obj": [
       0,
       1,
       2
      ]
     },
     {
      "tema": "Integración del proyecto final",
      "conceptual": "Definición del problema o reto.\nDiseño conceptual del sistema robótico.\nProgramación y control.\nConstrucción y ensamblaje del prototipo.\nValidación y pruebas del sistema.\nPresentación técnica del proyecto.",
      "procedimental": "Análisis sobre la aplicación que tienen cada uno de los elementos de programación del software para llevar a cabo una programación sencilla del robot.",
      "actitudinal": "Desarrollo autónomo de problemas de programación mediante la selección adecuada de herramientas y algoritmos.\nCompromiso y responsabilidad desde el inicio del proyecto.\nOrganización del trabajo en equipo de forma colaborativa.\nValoración de la importancia de planificar antes de ejecutar.",
      "indicadores": "Propone funciones personalizadas a través de un proceso de depuración sistemática, asegurando su funcionalidad y coherencia en la programación del robot.\nCrea un proyecto robótico funcional integrando conocimientos de diseño, electrónica y programación, mediante trabajo colaborativo, cumpliendo con los requerimientos técnicos y de documentación establecidos.\nExplica el proyecto final en una exposición oral o informe técnico, argumentando de manera clara y coherente las decisiones técnicas adoptadas, utilizando terminología adecuada y ejemplos del proceso de desarrollo.",
      "actividades": "Elabora un algoritmo avanzado para resolver un problema real y lo implementa en el editor de programación.\nDesarrolla un proyecto final de manera colaborativa y documenta el proceso mediante un informe técnico completo.\nDiseña una exposición apoyada con recursos digitales e incluye la demostración del prototipo funcional.",
      "obj": [
       2
      ]
     }
    ]
   }
  ]
 }
];
