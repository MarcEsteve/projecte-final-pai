# Projecte final de Programació d'Aplicacions a Internet

Repositori d'exercicis pràctics de **Programació d'Aplicacions a Internet
(PAI)**, del Grau en Gestió de Ciutats Intel·ligents i Sostenibles de la
Universitat Autònoma de Barcelona.

El repositori conté exemples d'HTML, CSS i JavaScript centrats en formularis,
events, tractament de dades i interaccions amb el DOM. Cada pràctica és
independent i es pot obrir directament al navegador.

## Contingut

### `part1/` — Formularis i events

Una pàgina de demostració per observar els events d'un formulari en temps real.
Permet provar `focusin`, `input`, `change`, `invalid`, `submit` i `reset`,
consultar un registre dels darrers events i veure les dades enviades a la
consola del navegador.

- `forms-events.html`: formulari d'inscripció i monitor d'events.
- `forms-events.css`: estils de la pàgina.
- `forms-events.js`: gestió dels events, validació i registre d'interaccions.

### `part2/` — Anàlisi d'accidents de trànsit a Barcelona

Aplicació acadèmica que carrega un CSV d'Open Data BCN i prepara els registres
per analitzar-los amb JavaScript.

- `index.html`: interfície de càrrega de dades i quatre exercicis.
- `js/script.js`: lectura, validació i transformació del CSV; defineix l'array
  global `obj` i el selector de districtes.
- `js/estudiants.js` i `css/estudiants.css`: fitxers de treball per completar
  les activitats.
- `solucio-professorat/`: còpia amb les solucions dels quatre exercicis.
- `dades/README.md`: instruccions per obtenir el conjunt de dades.

Els exercicis consisteixen a calcular el nombre total d'accidents, trobar el
dia de la setmana amb més registres, comptar accidents per districte i consultar
el total d'un districte seleccionat.

Les dades s'han de descarregar del conjunt
[Accidents gestionats per la Guàrdia Urbana. Causes de conductor — Open Data BCN](https://opendata-ajuntament.barcelona.cat/data/ca/dataset/accidents_causa_conductor_gu_bcn).
Per al curs 2026-2027, selecciona el CSV de **2025**. El CSV no forma part del
repositori: l'aplicació demana seleccionar-lo des del navegador.

### `part4/` — Cerca i selecció d'opcions

Conté pàgines independents per practicar interaccions senzilles i conèixer
algunes causes de contaminació:

- `index.html`: filtra una llista de zones de Barcelona a mesura que s'escriu
  al cercador; la cerca no diferencia accents ni majúscules.
- `transport.html`: permet seleccionar una opció de transport de la UAB i
  anuncia la selecció a la pàgina.
- `contaminaciobarcelona.html`: presenta algunes causes i efectes de la
  contaminació i permet consultar consells per reduir-la.
- `contaminaciotransit.html`: subpàgina sobre les causes, els efectes i les
  possibles solucions de la contaminació produïda pel trànsit.
- `contaminacioactivitat.html`: subpàgina sobre la contaminació associada a
  les obres, la distribució de mercaderies i la maquinària urbana.
- `contaminacioenergia.html`: subpàgina sobre la relació entre el consum
  energètic, la calefacció i la qualitat de l'aire.

La pàgina principal utilitza `contaminaciobarcelona.css` i
`contaminaciobarcelona.js`; les subpàgines reutilitzen els estils.
Les fotografies locals provenen de [Pexels](https://www.pexels.com/) i s'hi
inclou l'atribució als fotògrafs; són imatges il·lustratives, no de Barcelona.

## Estructura del repositori

```text
.
├── README.md
├── part1/
│   ├── forms-events.css
│   ├── forms-events.html
│   └── forms-events.js
├── part2/
│   ├── index.html
│   ├── css/
│   ├── dades/
│   ├── js/
│   └── solucio-professorat/
└── part4/
    ├── comportamiento.js
    ├── contaminaciobarcelona.css
    ├── contaminaciobarcelona.html
    ├── contaminaciobarcelona.js
    ├── contaminacioactivitat.html
    ├── contaminacioenergia.html
    ├── contaminaciotransit.html
    ├── index.css
    ├── index.html
    ├── imatges/
    │   ├── pexels-activitat-urbana.jpg
    │   ├── pexels-energia-calefaccio.jpg
    │   ├── pexels-fum-i-transit.jpg
    │   └── pexels-transit-boira.jpg
    ├── transport.css
    ├── transport.html
    └── transport.js
```

## Execució

No cal instal·lar dependències ni compilar el projecte. Obre al navegador el
fitxer HTML de la pràctica que vulguis executar:

- `part1/forms-events.html`
- `part2/index.html`
- `part2/solucio-professorat/index.html` (versió amb solucions)
- `part4/index.html`
- `part4/transport.html`
- `part4/contaminaciobarcelona.html`
- `part4/contaminaciotransit.html`
- `part4/contaminacioactivitat.html`
- `part4/contaminacioenergia.html`

Si el navegador limita l'accés a fitxers locals, serveix el repositori amb un
servidor estàtic, per exemple l'extensió **Live Server** de VS Code. Per
treballar en els exercicis de la part 2, consulta primer
[`part2/dades/README.md`](part2/dades/README.md).
