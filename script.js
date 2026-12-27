// Alle Auftritte hier eintragen, Datum als Jahr-Monat-Tag. Beispiel:
// { datum: "2027-03-20", ort: "Musterclub, Wien" },
// Nach dem Datum wandern sie von selbst zu den vergangenen Auftritten.
const termine = [
  { datum: "2024-09", ort: "Cameo Lounge" },
  { datum: "2025-03-14", ort: "Club 1019" },
  { datum: "2025-04-26", ort: "Replugged" },
  { datum: "2025-06-20", ort: "Cameo Lounge" },
  { datum: "2025-08-14", ort: "Seestadt Stars" },
  { datum: "2025-10-08", ort: "Club 1019" },
  { datum: "2026-04-17", ort: "Club 1019" },
  { datum: "2026-06-27", ort: "FanAsia Convention Bratislava" },
  { datum: "2026-08-21", ort: "Dorffest Teichhof" },
  { datum: "2026-10-09", ort: "G5, Wien" },
];

// Liste füllen. Ohne Termine bleibt der Platzhalter im HTML stehen.
function zeige(id, liste) {
  if (!liste.length) return;
  document.querySelector(id)?.replaceChildren(...liste.map(t => {
    const li = document.createElement("li");
    const datum = new Date(t.datum).toLocaleDateString("de-AT", {
      timeZone: "UTC", year: "numeric", month: "long",
      day: t.datum[7] && "numeric", // ohne Tag nur Monat und Jahr
    });
    li.textContent = `${datum} – ${t.ort}`;
    return li;
  }));
}

const heute = new Date().toLocaleDateString("sv"); // "sv" ergibt Jahr-Monat-Tag
termine.sort((a, b) => a.datum.localeCompare(b.datum));
zeige("#termine", termine.filter(t => t.datum >= heute));
zeige("#vergangen", termine.filter(t => t.datum < heute).reverse()); // neueste zuerst

// Diashow: alle 5 Sekunden das nächste Bild (nicht bei "Bewegung reduzieren")
const bilder = document.querySelectorAll(".diashow img");
let aktuell = 0;
if (bilder.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    bilder[aktuell].classList.remove("aktiv");
    aktuell = (aktuell + 1) % bilder.length;
    bilder[aktuell].classList.add("aktiv");
  }, 5000);
}
