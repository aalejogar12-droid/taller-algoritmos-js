// ==========================================
// 1. CAPA DE LÓGICA (CLASES Y DATOS)
// ==========================================

class Tarea {
  constructor(id, titulo, prioridad) {
    this.id = id;
    this.titulo = titulo;
    this.prioridad = prioridad; // "alta" | "media" | "baja"
    this.completada = false;
  }
}

class GestorTareas {
  constructor() {
    this.tareas = [];
    this.ultimoId = 0;
  }

  agregar(titulo, prioridad) {
    const tituloLimpio = titulo.trim();
    if (tituloLimpio === "") {
      return false;
    }

    this.ultimoId++;
    const nuevaTarea = new Tarea(this.ultimoId, tituloLimpio, prioridad);
    this.tareas.push(nuevaTarea);
    return true;
  }

  completar(id) {
    for (const tarea of this.tareas) {
      if (tarea.id === id) {
        tarea.completada = !tarea.completada;
        return true;
      }
    }
    return false;
  }

  eliminar(id) {
    const longitudInicial = this.tareas.length;
    this.tareas = this.tareas.filter((tarea) => tarea.id !== id);
    return this.tareas.length < longitudInicial;
  }

  pendientes() {
    const listaPendientes = [];
    for (const tarea of this.tareas) {
      if (!tarea.completada) {
        listaPendientes.push(tarea);
      }
    }
    return listaPendientes;
  }

  // Requisito: calcular estadísticas recorriendo el arreglo con contadores
  estadisticas() {
    let total = 0;
    let completadas = 0;
    let pendientes = 0;

    for (const tarea of this.tareas) {
      total++;
      if (tarea.completada) {
        completadas++;
      } else {
        pendientes++;
      }
    }

    const avance = total === 0 ? 0 : Math.round((completadas / total) * 100);
    return { total, completadas, pendientes, avance };
  }
}

// ==========================================
// 2. CAPA DE VISTA (DOM Y EVENTOS)
// ==========================================

const gestor = new GestorTareas();

const formTarea = document.getElementById("form-tarea");
const inputTitulo = document.getElementById("input-titulo");
const selectPrioridad = document.getElementById("select-prioridad");
const mensajeError = document.getElementById("mensaje-error");
const resumenEl = document.getElementById("resumen");
const listaTareasEl = document.getElementById("lista-tareas");

function render() {
  // Limpiamos la lista de forma segura sin usar innerHTML
  listaTareasEl.replaceChildren();

  if (gestor.tareas.length === 0) {
    const liVacio = document.createElement("li");
    liVacio.className = "vacio";
    liVacio.textContent = "No hay tareas registradas. ¡Agrega la primera!";
    listaTareasEl.appendChild(liVacio);
  } else {
    for (const tarea of gestor.tareas) {
      const li = document.createElement("li");
      li.className = "tarea-item";

      const spanTexto = document.createElement("span");
      spanTexto.className = "tarea-texto";
      spanTexto.textContent = `${tarea.titulo} [${tarea.prioridad.toUpperCase()}]`;

      if (tarea.prioridad === "alta") {
        spanTexto.classList.add("prioridad-alta");
      }

      if (tarea.completada) {
        spanTexto.classList.add("completada");
      }

      const divAcciones = document.createElement("div");
      divAcciones.className = "acciones";

      const btnCompletar = document.createElement("button");
      btnCompletar.type = "button";
      btnCompletar.className = "btn-completar";
      btnCompletar.textContent = tarea.completada ? "Desmarcar" : "Completar";
      btnCompletar.addEventListener("click", () => {
        gestor.completar(tarea.id);
        render();
      });

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn-eliminar";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", () => {
        gestor.eliminar(tarea.id);
        render();
      });

      divAcciones.appendChild(btnCompletar);
      divAcciones.appendChild(btnEliminar);

      li.appendChild(spanTexto);
      li.appendChild(divAcciones);
      listaTareasEl.appendChild(li);
    }
  }

  // Actualizar resumen
  const stats = gestor.estadisticas();
  resumenEl.textContent = `Total: ${stats.total} | Completadas: ${stats.completadas} | Pendientes: ${stats.pendientes} | Avance: ${stats.avance}%`;
}

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = inputTitulo.value;
  const prioridad = selectPrioridad.value;
  const fueAgregada = gestor.agregar(titulo, prioridad);

  if (!fueAgregada) {
    mensajeError.textContent = "El título de la tarea no puede estar vacío.";
    inputTitulo.focus();
    return;
  }

  mensajeError.textContent = "";
  inputTitulo.value = "";
  inputTitulo.focus();
  render();
});

// Render inicial
render();