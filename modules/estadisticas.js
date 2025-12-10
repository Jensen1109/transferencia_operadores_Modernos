// funciones/estadisticas.js

export function estadisticas(jugadores) {
try {
    // Validar que sea un arreglo y que tenga al menos un jugador
    if (!Array.isArray(jugadores) || jugadores.length === 0) {
    throw new Error("La lista de jugadores no es válida.");
    }

    // Validar estructura de cada jugador
    for (const j of jugadores) {
    if (!j.nombre || !j.stats || isNaN(j.stats.puntos)) {
        throw new Error(`Jugador inválido: ${JSON.stringify(j)}`);
    }
    }

    // Destructuración profunda para obtener puntos del primer jugador
    const [{ stats: { puntos: puntosPrimerJugador } }] = jugadores;

    // Calcular suma total de puntos (inmutable)
    const puntosTotales = jugadores.reduce((acc, j) => acc + j.stats.puntos, 0);

    // Retornar objeto estadístico
    return {
    puntosPrimerJugador,
    puntosTotales,
      jugadoresProcesados: [...jugadores] // copia inmutable
    };
} catch (error) {
    console.error("Error al generar estadísticas:", error.message);
}
}
