const form = document.getElementById("paiForm");
const eventLog = document.getElementById("eventLog");
const lastEvent = document.getElementById("lastEvent");
const clearLogButton = document.getElementById("clearLog");
const notes = document.getElementById("notes");
const charCount = document.getElementById("charCount");
const formStatus = document.getElementById("formStatus");

function getFieldName(element) {
  return element.id || element.name || element.tagName.toLowerCase();
}

function getEventValue(element) {
  if (element.matches('input[type="checkbox"]')) {
    return element.checked ? "marcat" : "desmarcat";
  }

  if (element.matches('input[type="radio"]')) {
    return element.checked ? element.value : "no seleccionat";
  }

  const value = element.value || "";
  return value.length > 45 ? `${value.slice(0, 45)}…` : value;
}

function logEvent(event, customTarget = event.target) {
  const fieldName = getFieldName(customTarget);
  const value = getEventValue(customTarget);
  const description = `${event.type} · ${fieldName}${value ? ` · "${value}"` : ""}`;

  if (eventLog.querySelector(".empty-state")) {
    eventLog.replaceChildren();
  }

  const item = document.createElement("li");
  const eventName = document.createElement("strong");
  eventName.textContent = event.type;
  item.append(eventName, document.createTextNode(` → ${fieldName}`));

  if (value) {
    item.append(document.createTextNode(` · ${value}`));
  }

  eventLog.prepend(item);
  lastEvent.textContent = description;

  while (eventLog.children.length > 8) {
    eventLog.lastElementChild.remove();
  }
}

// L'event focusin "puja" pel DOM i serveix per detectar el focus de qualsevol camp.
form.addEventListener("focusin", (event) => {
  logEvent(event);
});

// input es dispara cada vegada que l'usuari modifica el valor mentre escriu.
form.addEventListener("input", (event) => {
  logEvent(event);
  formStatus.classList.remove("is-visible");
  formStatus.textContent = "";
});

// change es dispara quan una selecció o un valor queda confirmat.
form.addEventListener("change", (event) => {
  logEvent(event);
});

// L'event invalid és capturat abans que el navegador mostri el missatge.
form.addEventListener(
  "invalid",
  (event) => {
    logEvent(event);
  },
  true
);

notes.addEventListener("input", () => {
  charCount.textContent = `${notes.value.length} / ${notes.maxLength}`;
});

// submit només arriba fins aquí si tots els camps obligatoris són vàlids.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  logEvent(event);

  const data = Object.fromEntries(new FormData(form).entries());
  data.subjects = form.querySelectorAll('input[name="subjects"]:checked').length
    ? Array.from(
        form.querySelectorAll('input[name="subjects"]:checked'),
        (input) => input.value
      )
    : [];

  console.log("Dades del formulari:", data);
  formStatus.textContent =
    "Inscripció preparada correctament. Consulta les dades a la consola.";
  formStatus.classList.add("is-visible");
});

// El reset torna els camps al valor inicial després d'executar-se aquest event.
form.addEventListener("reset", (event) => {
  logEvent(event);

  setTimeout(() => {
    charCount.textContent = `0 / ${notes.maxLength}`;
    formStatus.classList.remove("is-visible");
    formStatus.textContent = "";
  });
});

clearLogButton.addEventListener("click", () => {
  eventLog.replaceChildren();

  const emptyItem = document.createElement("li");
  emptyItem.className = "empty-state";
  emptyItem.textContent = "Fes clic o escriu al formulari.";
  eventLog.append(emptyItem);

  lastEvent.textContent = "Esperant interacció…";
});
