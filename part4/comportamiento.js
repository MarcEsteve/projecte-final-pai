const buscador = document.querySelector("#buscar-zona");
const zonas = document.querySelectorAll("#zonas li");
const resultado = document.querySelector("#resultado-busqueda");

function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();
}

buscador.addEventListener("input", () => {
    const busqueda = normalizar(buscador.value);
    let coincidencias = 0;

    zonas.forEach((zona) => {
        const coincide = normalizar(zona.textContent).includes(busqueda);
        zona.hidden = !coincide;
        if (coincide) {
            coincidencias++;
        }
    });

    resultado.textContent = coincidencias === 0 ? "No se han encontrado zonas." : "";
});