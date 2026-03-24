"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const url = "http://localhost:3000/usuarios";
const lista = document.getElementById("lista");
// Formularios
const formCrear = document.getElementById("formCrear");
const formActualizar = document.getElementById("formActualizar");
const formEliminar = document.getElementById("formEliminar");
// ================= GET =================
function cargarUsuarios() {
    fetch(url)
        .then(res => res.json())
        .then((data) => {
        lista.innerHTML = "";
        data.forEach(user => {
            const li = document.createElement("li");
            li.textContent = `ID:${user.id} | ${user.nombre} - ${user.edad}`;
            lista.appendChild(li);
        });
    });
}
// ================= POST =================
formCrear.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const edad = parseInt(document.getElementById("edad").value);
    const nuevo = { nombre, edad };
    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevo)
    })
        .then(() => {
        formCrear.reset();
        cargarUsuarios();
    });
});
// ================= PUT =================
formActualizar.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById("idActualizar").value);
    const nombre = document.getElementById("nombreActualizar").value;
    const edad = parseInt(document.getElementById("edadActualizar").value);
    const actualizado = { nombre, edad };
    fetch(`${url}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(actualizado)
    })
        .then(() => {
        formActualizar.reset();
        cargarUsuarios();
    });
});
// ================= DELETE =================
formEliminar.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById("idEliminar").value);
    fetch(`${url}/${id}`, {
        method: "DELETE"
    })
        .then(() => {
        formEliminar.reset();
        cargarUsuarios();
    });
});
// Inicial
cargarUsuarios();
//# sourceMappingURL=app.js.map