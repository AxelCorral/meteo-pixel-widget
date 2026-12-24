// Tire de ../widget.js les listes, les mots, les couleurs et le dessin des chiffres -> assets/donnees.json
import fs from "node:fs";
const src = fs.readFileSync(new URL("../widget.js", import.meta.url), "utf8").replace(/\r/g, "");
const d = new Function(src.slice(0, src.indexOf("const km =")) + "\nreturn { dark: DARK, say: SAY, glyphs: GLYPHS, stadiums: STADIUMS, stations: STATIONS, airports: AIRPORTS, cities: CITIES };")();
fs.writeFileSync(new URL("assets/donnees.json", import.meta.url), JSON.stringify(d));
console.log(d.cities.length, "villes", d.stadiums.length, "stades", d.stations.length, "gares", d.airports.length, "aéroports");
