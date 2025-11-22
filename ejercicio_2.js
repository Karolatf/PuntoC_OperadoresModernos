const inventario = ["cámara", "trípode", "micrófono"];

function agregarInventario(lista, nuevoItem) {
    // creo copia sin tocar original
    const nueva = [...lista, nuevoItem];

    // muestro cantidad
    console.log("items ahora:", nueva.length);

    return nueva;
}

// imprimoo
agregarInventario(inventario, "luz");
