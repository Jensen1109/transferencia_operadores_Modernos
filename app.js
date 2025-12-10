// app.js
import promptSync from "prompt-sync";
import { crearEstudiante, fusionarCatalogos, procesarCompra, estadisticas, configFinal } from "./modules/barril.js";

const prompt = promptSync();

function menu() {
    console.log("\n=== MENÚ DE EJERCICIOS ===");
    console.log("1. Sistema de registro académico");
    console.log("2. Fusión de catálogos digitales");
    console.log("3. Procesamiento de compras");
    console.log("4. Informe de estadísticas deportivas");
    console.log("5. Motor de configuración avanzada");
}

let opcion;
do {
    menu();
    opcion = prompt("Seleccione el número del ejercicio que desea ejecutar: ");

    switch (opcion) {
        case "1":
            const nombre = prompt("Ingrese el nombre del estudiante: ");
            const notasInput = prompt("Ingrese las notas separadas por coma: ");
            const notas = notasInput.split(",").map(n => n.trim());
            console.log(crearEstudiante(nombre, ...notas));
            break;

        case "2":
            const entradaA = prompt("Catálogo A (formato nombre-precio separados por coma): ");
            const entradaB = prompt("Catálogo B (formato nombre-precio separados por coma): ");
            const catalogoA = entradaA.split(",").map((item, i) => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { id: i + 1, nombre, precio: Number(precio) };
            });
            const catalogoB = entradaB.split(",").map((item, i) => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { id: catalogoA.length + i + 1, nombre, precio: Number(precio) };
            });
            console.log(fusionarCatalogos(catalogoA, catalogoB));
            break;

        case "3":
            const nombreCliente = prompt("Nombre del cliente: ");
            const correoCliente = prompt("Correo del cliente: ");
            const productosInput = prompt("Productos (formato nombre-precio separados por coma): ");
            const productos = productosInput.split(",").map(item => {
                const [nombre, precio] = item.split("-").map(e => e.trim());
                return { nombre, precio: Number(precio) };
            });
            console.log(procesarCompra({ nombre: nombreCliente, correo: correoCliente }, productos));
            break;

        case "4":
            const jugadoresInput = prompt("Jugadores (formato nombre-puntos-asistencias separados por coma): ");
            const jugadores = jugadoresInput.split(",").map(item => {
                const [nombre, puntos, asistencias] = item.split("-").map(e => e.trim());
                return { nombre, stats: { puntos: Number(puntos), asistencias: Number(asistencias) } };
            });
            console.log(estadisticas(jugadores));
            break;

        case "5":
            const baseConfig = { modo: "producción", lenguaje: "es", nivel: 1 };
            const extraConfig = { nivel: 2, tema: "oscuro" };
            console.log(configFinal(baseConfig, extraConfig));
            break;

        default:
            console.log("Opción inválida. Intente nuevamente.");
    }
} while (!["1", "2", "3", "4", "5"].includes(opcion));
