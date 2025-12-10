// app2.js

import { fusionarCatalogos } from "./modules/funcionarcatalogos.js";
import promptSync from "prompt-sync";

const prompt = promptSync();

// Pedimos al usuario que ingrese los catálogos
console.log("Ingrese los cursos para el catálogo A (formato: nombre-precio separados por coma)");
const entradaA = prompt("Catálogo A: ");
console.log("Ingrese los cursos para el catálogo B (formato: nombre-precio separados por coma)");
const entradaB = prompt("Catálogo B: ");

// Convertimos las entradas en arreglos de objetos
const catalogoA = entradaA.split(",").map((item, index) => {
const [nombre, precio] = item.split("-").map(e => e.trim());
return { id: index + 1, nombre, precio: Number(precio) };
});

const catalogoB = entradaB.split(",").map((item, index) => {
const [nombre, precio] = item.split("-").map(e => e.trim());
return { id: catalogoA.length + index + 1, nombre, precio: Number(precio) };
});

// Fusionamos y mostramos resultados
const catalogoFinal = fusionarCatalogos(catalogoA, catalogoB);

if (catalogoFinal) {
console.log("Catálogo combinado y ordenado:", catalogoFinal);
}
