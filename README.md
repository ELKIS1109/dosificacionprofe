# >_ Aula Core

Planeación anual y secuencias didácticas para docentes. Sin servidor y sin API de pago.

## Funciones
- Planes por asignatura y grado, con programa cargado o con "Otra" materia escrita por el docente
- Dosificación anual agrupada por trimestre y área (solo PDF)
- Todas las semanas del trimestre de una vez, repartiendo los temas según las semanas de clase
- Secuencia didáctica semanal o quincenal, planificación trimestral y proyecto interdisciplinario (formatos MEDUCA Panamá)
- Generador de Actividades: proyecto interdisciplinario entre dos materias del mismo grado, adecuaciones y actividades de clase con hojas para el estudiante
- Generador de Rúbricas: plantillas editables para distintas actividades, con descarga en Word y PDF
- Fecha de dosificación en los documentos trimestrales, quincenales y semanales (automática según el calendario o escrita por el docente)
- Borradores generados con plantillas locales (no IA)
- PDF desde el navegador (Imprimir → Guardar como PDF) y descarga en Word
- Respaldo e importación en JSON

- Carga de programas de estudio en PDF (`subir.html`)

## Uso
Abre `index.html` en el navegador.

## Cargar programas (administrador)
1. Abre `subir.html` y elige uno o varios PDF de MEDUCA (con texto, no escaneados).
2. Revisa materia, grado, horas, competencias y temas.
3. Pulsa **Publicar para los docentes** (web en GitHub, con una clave de permiso *Contents: Read and write*) o **Descargar catalogo.js** y reemplázalo en tu hosting.

La clave no se guarda. Sin ella nadie puede publicar, aunque abra la página.

## Publicar en GitHub Pages
1. Crea un repositorio y sube todos los archivos a la raíz.
2. Ve a **Settings → Pages**.
3. En **Source** elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.

Los datos se guardan en el `localStorage` de cada navegador. Haz respaldos periódicos.

## Licencia
Código: MIT. Los formatos incluidos en `plantillas.js` pertenecen al Ministerio de Educación de Panamá. JSZip (MIT) y PDF.js (Apache 2.0): ver `jszip-LICENSE.md` y `pdfjs-LICENSE.txt`.
