function fusionarColecciones(lista1, lista2) {
    try {
        // valido que sean arreglos
        if (!Array.isArray(lista1) || !Array.isArray(lista2)) {
            throw new Error("Las colecciones no son válidas");
        }

        // fusiono sin mutar
        const fusion = [...lista1, ...lista2];

        return fusion;

    } catch (error) {
        console.error(error.message);
    }
}

// imprimo
console.log(fusionarColecciones([1,2], [3,4]));
