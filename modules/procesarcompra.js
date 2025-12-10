// funciones/procesarCompra.js

export function procesarCompra(cliente, productos) {
try {
    // Validar cliente
    if (!cliente.nombre || !cliente.correo) {
    throw new Error("El cliente debe tener nombre y correo.");
    }

    // Validar productos
    if (!Array.isArray(productos) || productos.length === 0) {
    throw new Error("La lista de productos debe ser un arreglo no vacío.");
    }

    for (const p of productos) {
    if (!p.nombre || isNaN(p.precio)) {
        throw new Error(`Producto inválido: ${JSON.stringify(p)}`);
    }
    }

    // Crear nuevo objeto cliente con spread
    const clienteFinal = { ...cliente };

    // Desestructurar productos
    const [primerProducto, ...restoProductos] = productos;

    // Calcular precio total
    const precioTotal = productos.reduce((acc, p) => acc + p.precio, 0);

    // Retornar informe
    return {
    cliente: clienteFinal,
    totalProductos: productos.length,
    precioTotal,
    primerProducto
    };
} catch (error) {
    console.error("Error al procesar la compra:", error.message);
}
}
