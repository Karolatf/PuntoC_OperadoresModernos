function actualizarPerfil(perfil, ...nuevosDatos) {
    // mezclo datos en un solo objeto
    let actualizado = { ...perfil };

    // agreggo cada dato parcial
    for (let i = 0; i < nuevosDatos.length; i++) {
        actualizado = { ...actualizado, ...nuevosDatos[i] };
    }

    return actualizado;
}

// imprimo
const perfil = { nombre: "Laura", edad: 20, ciudad: "Cali" };
console.log(actualizarPerfil(perfil, { edad: 22 }, { ciudad: "Medellín" }));
