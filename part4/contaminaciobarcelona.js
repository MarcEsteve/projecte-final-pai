const consells = [
    "Prova de fer els trajectes curts a peu o amb bicicleta.",
    "Per als desplaçaments llargs, considera el transport públic.",
    "Comparteix el cotxe quan no puguis evitar fer-lo servir.",
    "Apaga els llums i els aparells quan no els necessitis per estalviar energia."
];

const consell = document.querySelector("#consell");
const botoConsell = document.querySelector("#nou-consell");
let indexConsell = 0;

botoConsell.addEventListener("click", () => {
    indexConsell = (indexConsell + 1) % consells.length;
    consell.textContent = consells[indexConsell];
});