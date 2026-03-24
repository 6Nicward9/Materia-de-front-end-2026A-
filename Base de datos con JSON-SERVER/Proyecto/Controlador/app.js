"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const url = "http://localhost:3000/usuarios";
const lista = document.getElementById("lista");
const form = document.getElementById("form");
function cargarUsuarios() {
    fetch(url)
        .then(res => res.json())
        .then((data) => {
        lista.innerHTML = "";
        data.forEach((user) => {
            const li = document.createElement("li");
            li.textContent = `${user.nombre} - ${user.edad}`;
            const btn = document.createElement("button");
            btn.textContent = "X";
            btn.onclick = () => eliminar(user.id);
            li.appendChild(btn);
            lista.appendChild(li);
        });
    });
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombreInput = document.getElementById("nombre");
    const edadInput = document.getElementById("edad");
    const nuevoUsuario = {
        nombre: nombreInput.value,
        edad: parseInt(edadInput.value)
    };
    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoUsuario)
    })
        .then(() => cargarUsuarios());
});
function eliminar(id) {
    fetch(`${url}/${id}`, {
        method: "DELETE"
    })
        .then(() => cargarUsuarios());
}
cargarUsuarios();
//# sourceMappingURL=app.js.map