// app3.js

import promptSync from "prompt-sync";
import { procesarCompra } from "./modules/procesarcompra.js";

const prompt = promptSync();

// Datos del cliente
const nombreCliente = prompt("Ingrese el nombre del cliente: ");
const correoCliente = prompt("Ingrese el correo del cliente: ");
const cliente = { nombre: nombreCliente, correo: correoCliente };

// Productos
const entradaProductos = prompt("Ingrese los productos en formato nombre-precio separados por coma: ");
const productos = entradaProductos.split(",").map((item, index) => {
const [nombre, precio] = item.split("-").map(e => e.trim());
return { nombre, precio: Number(precio) };
});

// Procesar compra
const informe = procesarCompra(cliente, productos);

// Mostrar resultados si es válido
if (informe) {
console.log("Informe de compra:");
console.log("Cliente:", informe.cliente);
console.log("Total de productos:", informe.totalProductos);
console.log("Precio total:", informe.precioTotal);
console.log("Primer producto adquirido:", informe.primerProducto);
}
