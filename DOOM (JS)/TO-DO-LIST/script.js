const inputTarea = document.getElementById("Tarea");
const botonAgregar = document.getElementById("button");
const listaTareas = document.getElementById("ListaTareas");

const AgregarTarea = () => {
    const texto = inputTarea.value.trim();
    if (!texto) {
        alert("Por favor, ingresa una tarea.");
        return;
    } else {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = texto;

        const botonCompletar = document.createElement("button");
        const botonEliminar = document.createElement("button");

        botonCompletar.textContent = "Completar";
        botonEliminar.textContent = "Eliminar";

        botonCompletar.addEventListener("click", () => {
            span.style.textDecoration = "line-through";
            botonCompletar.disabled = true;
        });

        botonEliminar.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(botonCompletar);
        li.appendChild(botonEliminar);
        listaTareas.appendChild(li);
        inputTarea.value = "";
    }
}

botonAgregar.addEventListener("click", AgregarTarea);