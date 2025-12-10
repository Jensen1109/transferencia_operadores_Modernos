// app4.js

import { estadisticas } from "./modules/estadisticas.js";
import promptSync from "prompt-sync";

const prompt = promptSync();

// Entrada de jugadores
console.log("Ingrese jugadores en formato nombre-puntos-asistencias separados por coma:");
const entrada = prompt("Jugadores: ");

// Convertimos la entrada en arreglo de objetos
const jugadores = entrada.split(",").map(item => {
const [nombre, puntos, asistencias] = item.split("-").map(e => e.trim());
return { nombre, stats: { puntos: Number(puntos), asistencias: Number(asistencias) } };
});

// Llamamos a la función
const informe = estadisticas(jugadores);

// Mostramos resultados si es válido
if (informe) {
console.log("Informe de estadísticas:");
console.log("Puntos del primer jugador:", informe.puntosPrimerJugador);
console.log("Puntos totales del equipo:", informe.puntosTotales);
console.log("Lista de jugadores procesados:", informe.jugadoresProcesados);
}
