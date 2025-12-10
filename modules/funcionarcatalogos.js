// funciones/fusionarCatalogos.js

export function fusionarCatalogos(a, b) {
try {
    // Validamos que ambos parámetros sean arreglos
    if (!Array.isArray(a) || !Array.isArray(b)) {
    throw new Error("Ambos parámetros deben ser arreglos.");
    }

    // Fusionamos con spread sin mutar los originales
    const catalogoFinal = [...a, ...b];

    // Ordenamos por precio ascendente
    const catalogoOrdenado = [...catalogoFinal].sort((x, y) => x.precio - y.precio);

    return catalogoOrdenado;
} catch (error) {
    console.error("Error al fusionar catálogos:", error.message);
}
}
