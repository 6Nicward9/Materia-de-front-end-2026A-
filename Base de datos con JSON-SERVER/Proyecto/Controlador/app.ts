const url: string = "http://localhost:3000/usuarios";

interface Usuario {
  id?: number;
  nombre: string;
  edad: number;
}

const lista = document.getElementById("lista") as HTMLUListElement;

// Formularios
const formCrear = document.getElementById("formCrear") as HTMLFormElement;
const formActualizar = document.getElementById("formActualizar") as HTMLFormElement;
const formEliminar = document.getElementById("formEliminar") as HTMLFormElement;

// ================= GET =================
function cargarUsuarios(): void {
  fetch(url)
    .then(res => res.json())
    .then((data: Usuario[]) => {
      lista.innerHTML = "";

      data.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `ID:${user.id} | ${user.nombre} - ${user.edad}`;
        lista.appendChild(li);
      });
    });
}

// ================= POST =================
formCrear.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const nombre = (document.getElementById("nombre") as HTMLInputElement).value;
  const edad = parseInt((document.getElementById("edad") as HTMLInputElement).value);

  const nuevo: Usuario = { nombre, edad };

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
formActualizar.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const id = parseInt((document.getElementById("idActualizar") as HTMLInputElement).value);
  const nombre = (document.getElementById("nombreActualizar") as HTMLInputElement).value;
  const edad = parseInt((document.getElementById("edadActualizar") as HTMLInputElement).value);

  const actualizado: Usuario = { nombre, edad };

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
formEliminar.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const id = parseInt((document.getElementById("idEliminar") as HTMLInputElement).value);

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