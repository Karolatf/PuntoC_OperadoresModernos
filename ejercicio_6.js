const ventas = [
    { producto: "teclado", detalles: { precio: 50, unidades: 3 } },
    { producto: "mouse", detalles: { precio: 20, unidades: 5 } }
];

function totalPrimerProducto(lista) {
    // saco datoss internos
    const { detalles: { precio, unidades } } = lista[0];

    // calculo totsl
    return precio * unidades;
}

console.log(totalPrimerProducto(ventas));
