const defaults = { tema: "claro", idioma: "es" };

function configurarUsuario(defaults, personalizadas) {
    // combino sin mutar
    const config = { ...defaults, ...personalizadas };

    // saco idioma
    const { idioma } = config;

    return idioma;
}

// imprimo
console.log(configurarUsuario(defaults, { idioma: "en" }));
