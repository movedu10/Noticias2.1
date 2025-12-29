// ================= CONFIG ADMIN =================
const ADMIN_USER = "Admin";
const ADMIN_PASS = "SanRafaelArcangel0024";

// ================= LOGIN =================
function login() {
    const u = document.getElementById("user").value;
    const p = document.getElementById("pass").value;

    if (u === ADMIN_USER && p === ADMIN_PASS) {
        localStorage.setItem("admin", "true");
        location.href = "admin.html";
    } else {
        alert("Credenciales incorrectas❌");
    }
}
//SanRafaelArcangel0024

function salirPublico() {
    localStorage.removeItem("admin");
    location.href = "index.html";
}

// Proteger admin.html
if (location.pathname.includes("admin.html")) {
    if (localStorage.getItem("admin") !== "true") {
        location.href = "login.html";
    }
}

// ================= NOTICIAS =================
let noticias = JSON.parse(localStorage.getItem("noticias")) || [];
let editando = null;

function guardarNoticia(callback) {
    const titulo = document.getElementById("titulo")?.value;
    const parrafo = document.getElementById("parrafo")?.value;
    const imgInput = document.getElementById("imagen");

    if (!titulo || !parrafo) {
        alert("Completa título y contenido");
        return;
    }

    const fecha = new Date().toLocaleString();

    if (imgInput && imgInput.files.length > 0) {
        const reader = new FileReader();
        reader.onload = () => guardarFinal(titulo, parrafo, reader.result, fecha, callback);
        reader.readAsDataURL(imgInput.files[0]);
    } else {
        guardarFinal(titulo, parrafo, "", fecha, callback);
    }
}

function guardarFinal(titulo, parrafo, imagen, fecha, callback) {
    const noticia = { titulo, parrafo, imagen, fecha };

    if (editando !== null) {
        noticias[editando] = noticia;
        editando = null;
    } else {
        noticias.unshift(noticia);
    }

    localStorage.setItem("noticias", JSON.stringify(noticias));
    limpiar();
    mostrarNoticias();

    if (callback) callback();
}

function guardarYSalir() {
    guardarNoticia(() => {
        location.href = "index.html";
    });
}

function limpiar() {
    const t = document.getElementById("titulo");
    const p = document.getElementById("parrafo");
    const i = document.getElementById("imagen");

    if (t) t.value = "";
    if (p) p.value = "";
    if (i) i.value = "";

    editando = null;
}

function esAdmin() {
    return (
        localStorage.getItem("admin") === "true" &&
        location.pathname.includes("admin.html")
    );
}

function mostrarNoticias() {
    const cont = document.getElementById("noticias");
    if (!cont) return;

    cont.innerHTML = "";

    noticias.forEach((n, i) => {
        cont.innerHTML += `
        <div class="noticia">
            <h2>${n.titulo}</h2>
            <p class="fecha">${n.fecha}</p>
            <p>${n.parrafo}</p>
            ${n.imagen ? `<img src="${n.imagen}">` : ""}
            ${
                esAdmin()
                ? `<button onclick="editar(${i})">Editar ✏️</button>
                    <button onclick="borrar(${i})">Borrar 🗑️</button>`
                : ""
            }
        </div>`;
    });
}

function editar(i) {

    const confirmar = confirm("¿Deseas editar esta noticia? ✏️");

    if (!confirmar) {
        return; // cancela la edición
    }

    const n = noticias[i];

    document.getElementById("titulo").value = n.titulo;
    document.getElementById("parrafo").value = n.parrafo;

    editando = i;
}

function borrar(i) {
    if (confirm("¿Quieres borrar esta noticia? 🤔")) {
        noticias.splice(i, 1);
        localStorage.setItem("noticias", JSON.stringify(noticias));
        mostrarNoticias();
    }
}

mostrarNoticias();

