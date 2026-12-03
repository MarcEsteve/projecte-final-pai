const opcions = document.querySelectorAll("#opcions-transport button");
const missatge = document.querySelector("#missatge-seleccio");

opcions.forEach((opcio) => {
    opcio.setAttribute("aria-pressed", "false");

    opcio.addEventListener("click", () => {
        opcions.forEach((altraOpcio) => {
            altraOpcio.setAttribute("aria-pressed", "false");
        });

        opcio.setAttribute("aria-pressed", "true");
        missatge.textContent = `Has seleccionat: ${opcio.querySelector("strong").textContent.replace(":", "")}.`;
    });
});