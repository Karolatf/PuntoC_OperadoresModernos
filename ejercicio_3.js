function registrarActividad(actividad) {
    try {
        // saco datos
        const { nombre, fecha } = actividad;

        // valido info
        if (!nombre || !fecha) {
            throw new Error("La actividad no es válida");
        }

        // confirmo registro
        console.log("actividad registrada:", nombre, fecha);

    } catch (error) {
        console.error(error.message);
    }
}

// se imprime
registrarActividad({ nombre: "Reunión", fecha: "2025-01-10" });
