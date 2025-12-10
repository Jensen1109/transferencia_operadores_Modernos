// funciones/configFinal.js

export function configFinal(...configs) {
try {
    // Validar que todos los elementos sean objetos
    for (const c of configs) {
    if (typeof c !== "object" || c === null || Array.isArray(c)) {
        throw new Error("Cada configuración debe ser un objeto válido.");
    }
    }

    // Fusionar todas las configuraciones con spread
    const finalConfig = configs.reduce((acc, conf) => ({ ...acc, ...conf }), {});

    // Retornar objeto final con validación
    return { ...finalConfig, validacion: true };
} catch (error) {
    console.error("Error al procesar configuraciones:", error.message);
    return { validacion: false };
}
}

