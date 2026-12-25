// Lo que comparten la app de los docentes (index.html) y la página para cargar programas (subir.html).
// Todo texto del usuario pasa por esc() antes de insertarse en el HTML.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const field = (label, html) => `<label class="f">${label}${html}</label>`;
const opciones = (lista, actual) => lista.map(x => `<option ${x === actual ? "selected" : ""}>${esc(x)}</option>`).join("");
const GRADOS = ["Pre Kínder", "Kínder", ...Array.from({ length: 12 }, (_, i) => `${i + 1}°`)];
const COMPETENCIAS = ["Comunicativa", "Razonamiento lógico-matemático", "Conocimiento e interacción con el mundo físico", "Tratamiento de la información y competencia digital", "Social y ciudadana", "Cultural y artística", "Aprender a aprender", "Autonomía e iniciativa personal", "Socioemocional", "Emprendimiento", "Informática"];
