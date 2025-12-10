// app1.js

import promptSync from "prompt-sync";
import { crearEstudiante } from "./modules/crearEstudiante.js";

const prompt = promptSync();

// Entrada del usuario
const nombre = prompt("Ingrese el nombre del estudiante: ");
const notasInput = prompt("Ingrese las notas separadas por coma: ");
const notas = notasInput.split(",").map(n => n.trim());

// Llamamos a la función
const estudiante = crearEstudiante(nombre, ...notas);

// Mostramos resultados si es válido
if (estudiante) {
console.log("Estudiante registrado:", estudiante);
}
