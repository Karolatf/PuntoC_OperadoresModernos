function evaluar(...valores) {
    try {
        // verifico números
        for (let i = 0; i < valores.length; i++) {
            if (typeof valores[i] !== "number") {
                throw new Error("Hay un valor no numérico");
            }
        }

        // creo copia sin mutar original
        const copia = [...valores];

        // saco promedio
        let suma = 0;
        for (let i = 0; i < copia.length; i++) {
            suma += copia[i];
        }

        return suma / copia.length;

    } catch (error) {
        console.error(error.message);
    }
}

// mprimir
console.log(evaluar(4, 5, 6));
