// Zeichnet die Linien von der Mitte zu jeder Seite. Ohne JavaScript fehlen nur die Linien.
(() => {
  "use strict";
  const netz = document.getElementById("netz");
  const flaeche = document.getElementById("linien");
  const mitte = document.getElementById("mitte");
  const knoten = [...netz.querySelectorAll(".knoten")];

  const neueLinie = (von, nach, klasse) => {
    const linie = document.createElementNS("http://www.w3.org/2000/svg", "line");
    linie.setAttribute("pathLength", "1");
    if (klasse) linie.classList.add(klasse);
    flaeche.append(linie);
    return { linie, von, nach };
  };

  const linien = knoten.map((k) => neueLinie(mitte, k));
  // Verwandte Seiten (dieselbe Seite in einer anderen Sprache) hängen zusätzlich direkt aneinander.
  for (const eintrag of netz.querySelectorAll("li.verwandt")) {
    const vorher = eintrag.previousElementSibling;
    if (vorher) neueVerwandtschaft(vorher.querySelector(".knoten"), eintrag.querySelector(".knoten"));
  }
  function neueVerwandtschaft(a, b) {
    linien.push(neueLinie(a, b, "verwandt"));
  }

  const zeichnen = () => {
    const rahmen = netz.getBoundingClientRect();
    const punkt = (el) => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2 - rahmen.left, r.top + r.height / 2 - rahmen.top];
    };
    for (const { linie, von, nach } of linien) {
      const [x1, y1] = punkt(von);
      const [x2, y2] = punkt(nach);
      linie.setAttribute("x1", x1);
      linie.setAttribute("y1", y1);
      linie.setAttribute("x2", x2);
      linie.setAttribute("y2", y2);
    }
  };

  // Maus oder Tastatur auf einer Seite: ihre Linie zur Mitte leuchtet in ihrer Farbe.
  knoten.forEach((k, i) => {
    const { linie } = linien[i];
    linie.dataset.farbe = k.dataset.farbe;
    const setzen = (an) => () => linie.classList.toggle("aktiv", an);
    k.addEventListener("pointerenter", setzen(true));
    k.addEventListener("pointerleave", setzen(false));
    k.addEventListener("focus", setzen(true));
    k.addEventListener("blur", setzen(false));
  });

  const beobachter = new ResizeObserver(zeichnen);
  [netz, mitte, ...knoten].forEach((el) => beobachter.observe(el));
  zeichnen();
})();
