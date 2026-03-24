const url: string = "http://localhost:3000/usuarios";

interface Usuario {
  id?: number;
  nombre: string;
  edad: number;
}

const lista = document.getElementById("lista") as HTMLUListElement;
const form = document.getElementById("form") as HTMLFormElement;

function cargarUsuarios(): void {
  fetch(url)
    .then(res => res.json())
    .then((data: Usuario[]) => {
      lista.innerHTML = "";

      data.forEach((user: Usuario) => {
        const li = document.createElement("li");
        li.textContent = `${user.nombre} - ${user.edad}`;

        const btn = document.createElement("button");
        btn.textContent = "X";
        btn.onclick = () => eliminar(user.id!);

        li.appendChild(btn);
        lista.appendChild(li);
      });
    });
}

form.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const nombreInput = document.getElementById("nombre") as HTMLInputElement;
  const edadInput = document.getElementById("edad") as HTMLInputElement;

  const nuevoUsuario: Usuario = {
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

function eliminar(id: number): void {
  fetch(`${url}/${id}`, {
    method: "DELETE"
  })
  .then(() => cargarUsuarios());
}

cargarUsuarios();