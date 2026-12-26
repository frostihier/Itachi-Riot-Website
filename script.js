// Auftritte hier eintragen, Datum als Jahr-Monat-Tag. Beispiel:
// { datum: "2027-03-20", ort: "Musterclub, Wien" },
const termine = [
];

// Vergangene Termine ausblenden, den Rest nach Datum sortieren
const heute = new Date().toLocaleDateString("sv"); // "sv" ergibt Jahr-Monat-Tag
const kommende = termine
  .filter(t => t.datum >= heute)
  .sort((a, b) => a.datum.localeCompare(b.datum));

// Nur wenn es Termine gibt, den Platzhalter im HTML ersetzen
if (kommende.length) {
  document.querySelector("#termine").replaceChildren(...kommende.map(t => {
    const li = document.createElement("li");
    li.textContent = `${new Date(t.datum + "T00:00").toLocaleDateString("de-AT", { dateStyle: "long" })} – ${t.ort}`;
    return li;
  }));
}

// Diashow: alle 5 Sekunden das nächste Bild (nicht bei "Bewegung reduzieren")
const bilder = document.querySelectorAll(".diashow img");
let aktuell = 0;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    bilder[aktuell].classList.remove("aktiv");
    aktuell = (aktuell + 1) % bilder.length;
    bilder[aktuell].classList.add("aktiv");
  }, 5000);
}
