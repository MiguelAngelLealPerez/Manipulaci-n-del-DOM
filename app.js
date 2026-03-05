/* --- PARTE A: Panel Principal --- */
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

if (nota && idInterno) {
    idInterno.textContent = nota.dataset.id;
}

btnCambiarTitulo.addEventListener("click", () => {
    titulo.textContent = "Panel de Noticias (Actualizado)";
});

btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

btnCambiarImagen.addEventListener("click", () => {
    const nuevaImagen = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
    imgNota.setAttribute("src", nuevaImagen);
    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

/* --- PARTE B: Administrador de Noticias --- */
const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Función para crear la estructura de cada noticia nueva
function crearItem(titulo, tag) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
        <div>
            <strong class="item__title"></strong>
            <div class="item__meta">
                <span class="pill"></span>
                <span class="muted"></span>
            </div>
        </div>
        <div class="actions">
            <button data-action="toggle">Destacar</button>
            <button data-action="delete">Eliminar</button>
        </div>
    `;

    // Llenamos el contenido con textContent por seguridad
    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;
    li.querySelector(".muted").textContent = `Creado: ${new Date().toLocaleString()}`;

    return li;
}

// Evento para agregar noticias al enviar el formulario
formAdd.addEventListener("submit", (e) => {
    e.preventDefault();

    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const nuevoItem = crearItem(tituloVal, tagVal);
    lista.prepend(nuevoItem); // Se agrega al principio de la lista

    formAdd.reset(); // Limpia el formulario
    inpTitulo.focus(); // Pone el cursor de nuevo en el título
});

// Delegación de eventos para los botones de Eliminar y Destacar
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = btn.closest(".item");
    const action = btn.dataset.action;

    if (action === "delete") {
        li.remove();
    }

    if (action === "toggle") {
        li.classList.toggle("destacada");
    }
});

/* --- PARTE C: Reto de Búsqueda Local --- */
const inpBuscar = document.querySelector("#inpBuscar");

inpBuscar.addEventListener("input", (e) => {
    const textoBusqueda = e.target.value.toLowerCase();
    const todosLosItems = lista.querySelectorAll(".item");

    todosLosItems.forEach(item => {
        const titulo = item.querySelector(".item__title").textContent.toLowerCase();
        const etiqueta = item.querySelector(".pill").textContent.toLowerCase();

        // Si el texto buscado está en el título o en la etiqueta, se muestra
        if (titulo.includes(textoBusqueda) || etiqueta.includes(textoBusqueda)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});