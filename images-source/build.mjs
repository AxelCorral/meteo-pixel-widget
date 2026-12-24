// Génère public/v2/<décor>/<format>-<ciel>-<heure>.png. Lancer : node build.mjs [décors], un processus par décor pour aller plus vite
import { mkdirSync, writeFileSync } from "node:fs"; import { render } from "./scene.mjs"; import { png } from "./png.mjs"; import { FORMATS, SKIES, PLACES } from "./formats.mjs";
let n = 0, bytes = 0; const t0 = Date.now();
for (const place of process.argv.length > 2 ? process.argv.slice(2) : PLACES) { mkdirSync("public/v2/" + place, { recursive: true }); for (const sky of SKIES) for (let hour = 0; hour < 24; hour++) for (const f of Object.keys(FORMATS)) { const b = png(render({ ...FORMATS[f], place, sky, hour }), 3); writeFileSync(`public/v2/${place}/${f}-${sky}-${hour}.png`, b); n++; bytes += b.length; } }
writeFileSync("public/index.html", "<!doctype html><meta charset=utf-8><title>Images du widget</title><p>Images en pixel art pour un widget météo.</p>");
console.log(n, "images", (bytes / 1e6).toFixed(1), "Mo", ((Date.now() - t0) / 1000).toFixed(0), "s");
