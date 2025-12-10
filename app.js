// app.js

import promptSync from "prompt-sync"; // Importa la librería para leer desde la terminal
import { crearEstudiante, fusionarCatalogos, procesarCompra, estadisticas, configFinal } from "./modules/barril.js"; // Importa funciones del barril

const prompt = promptSync(); // Inicializa prompt para capturar entrada del usuario

function menu() { // Define función que imprime el menú en pantalla
    console.log("\n=== MENÚ DE EJERCICIOS ==="); // Título del menú
    console.log("1. Sistema de registro académico"); // Opción 1
    console.log("2. Fusión de catálogos digitales"); // Opción 2
    console.log("3. Procesamiento de compras"); // Opción 3
    console.log("4. Informe de estadísticas deportivas"); // Opción 4
    console.log("5. Motor de configuración avanzada"); // Opción 5
    console.log("0. Salir"); // Opción para salir del programa
}

let opcion = ""; // Variable para guardar la opción elegida
while (opcion !== "0") { // Bucle que mantiene el menú activo hasta elegir "0"
    menu(); // Muestra el menú
    opcion = prompt("Seleccione el número del ejercicio que desea ejecutar: "); // Pide la opción al usuario

    switch (opcion) { // Evalúa la opción seleccionada
        case "1": // Caso: registro académico
            const nombre = prompt("Ingrese el nombre del estudiante: "); // Pide nombre del estudiante
            const notasInput = prompt("Ingrese las notas separadas por coma: "); // Pide notas en una sola línea
            const notas = notasInput.split(",").map(n => n.trim()); // Convierte la entrada en arreglo de notas, limpiando espacios
            console.log(crearEstudiante(nombre, ...notas)); // Llama a la función y muestra el resultado
            break; // Termina el caso

        case "2": // Caso: fusión de catálogos
            const entradaA = prompt("Catálogo A (formato nombre-precio separados por coma): "); // Pide catálogo A
            const entradaB = prompt("Catálogo B (formato nombre-precio separados por coma): "); // Pide catálogo B
            const catalogoA = entradaA.split(",").map((item, i) => { // Parsea catálogo A en objetos
                const [nombre, precio] = item.split("-").map(e => e.trim()); // Separa nombre y precio y limpia espacios
                return { id: i + 1, nombre, precio: Number(precio) }; // Crea objeto con id, nombre y precio numérico
            });
            const catalogoB = entradaB.split(",").map((item, i) => { // Parsea catálogo B en objetos
                const [nombre, precio] = item.split("-").map(e => e.trim()); // Separa nombre y precio y limpia espacios
                return { id: catalogoA.length + i + 1, nombre, precio: Number(precio) }; // Crea objeto con id continuo
            });
            console.log(fusionarCatalogos(catalogoA, catalogoB)); // Fusiona y muestra catálogo final ordenado
            break; // Termina el caso

        case "3": // Caso: procesamiento de compras
            const nombreCliente = prompt("Nombre del cliente: "); // Pide nombre del cliente
            const correoCliente = prompt("Correo del cliente: "); // Pide correo del cliente
            const productosInput = prompt("Productos (formato nombre-precio separados por coma): "); // Pide lista de productos
            const productos = productosInput.split(",").map(item => { // Convierte la entrada en arreglo de productos
                const [nombre, precio] = item.split("-").map(e => e.trim()); // Separa nombre y precio y limpia espacios
                return { nombre, precio: Number(precio) }; // Crea objeto producto con precio numérico
            });
            console.log(procesarCompra({ nombre: nombreCliente, correo: correoCliente }, productos)); // Procesa compra y muestra informe
            break; // Termina el caso

        case "4": // Caso: estadísticas deportivas
            const jugadoresInput = prompt("Jugadores (formato nombre-puntos-asistencias separados por coma): "); // Pide jugadores
            const jugadores = jugadoresInput.split(",").map(item => { // Convierte la entrada en arreglo de jugadores
                const [nombre, puntos, asistencias] = item.split("-").map(e => e.trim()); // Separa nombre, puntos y asistencias
                return { nombre, stats: { puntos: Number(puntos), asistencias: Number(asistencias) } }; // Crea objeto jugador con stats numéricos
            });
            console.log(estadisticas(jugadores)); // Calcula y muestra estadísticas
            break; // Termina el caso

        case "5": // Caso: motor de configuración avanzada
            const cantidad = Number(prompt("¿Cuántas configuraciones desea ingresar?: ")); // Pide cantidad de objetos de config
            const configuraciones = []; // Arreglo para acumular las configuraciones ingresadas
            for (let i = 0; i < cantidad; i++) { // Itera según cantidad indicada
                const entrada = prompt(`Configuración ${i + 1} (formato clave=valor separados por coma): `); // Pide pares clave=valor
                const pares = entrada.split(",").map(par => { // Divide la entrada en pares
                    const [clave, valor] = par.split("=").map(e => e.trim()); // Separa clave y valor y limpia espacios
                    const valorConvertido = isNaN(valor) ? valor : Number(valor); // Convierte a número si aplica
                    return [clave, valorConvertido]; // Retorna tupla clave-valor
                });
                configuraciones.push(Object.fromEntries(pares)); // Convierte pares a objeto y lo agrega al arreglo
            }
            console.log(configFinal(...configuraciones)); // Fusiona configuraciones y muestra resultado con validación
            break; // Termina el caso

        case "0": // Caso: salir del programa
            console.log("Saliendo del programa..."); // Mensaje de salida
            break; // Termina el caso salir

        default: // Caso: opción inválida
            console.log("Opción inválida. Intente nuevamente."); // Informa al usuario y repite menú
    }
}
