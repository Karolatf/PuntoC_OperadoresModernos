function procesarPedido(pedido, ...extras) {
    // saco datos del pedido
    const { cliente, producto, cantidad } = pedido;

    // armo objeto final
    return {
        cliente,
        producto,
        cantidad,
        extras
    };
}

// imprimo
let pedido = { cliente: "Ana", producto: "Cámara", cantidad: 2 };
console.log(procesarPedido(pedido, "funda", "memoria"));
