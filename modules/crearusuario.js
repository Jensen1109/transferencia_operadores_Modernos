// funciones/crearEstudiante.js

export function crearEstudiante(nombre, ...notas) {
try {
    // Validamos que todas las notas sean números
    for (const nota of notas) {
    if (isNaN(nota)) {
        throw new Error(`Nota inválida: ${nota}`);
    }
    }

    // Desestructuramos la primera nota del resto
    const [primeraNota, ...restoNotas] = notas.map(Number);

    // Calculamos el promedio del resto
    const sumaResto = restoNotas.reduce((acc, n) => acc + n, 0);
    const promedioResto = restoNotas.length > 0 ? sumaResto / restoNotas.length : 0;

    // Retornamos el objeto inmutable
    return {
    nombre,
    primeraNota,
    promedioResto,
    totalNotas: notas.length
    };
} catch (error) {
    console.error("Error al crear estudiante:", error.message);
}
}
