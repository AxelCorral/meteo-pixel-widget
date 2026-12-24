// Compare chaque image en ligne à l'image locale. Lancer après node build.mjs : node verifier.mjs
import { readdirSync, readFileSync } from "node:fs"; import { createHash } from "node:crypto";
const base = "https://widget-meteo-pixel.vercel.app/", dir = "public/v2/", sha = b => createHash("sha1").update(b).digest("hex"); let ok = 0; const bad = [];
const jobs = readdirSync(dir).flatMap(d => readdirSync(dir + d).map(f => ["v2/" + d + "/" + f, dir + d + "/" + f]));
jobs.push(["v1/l-clear-12.png", dir + "seignosse/l-clear-12.png"], ["v1/s-rain-21.png", dir + "seignosse/s-rain-21.png"]); // ancienne adresse
await Promise.all(Array.from({ length: 24 }, async () => { for (let n; (n = jobs.pop()); ) { try { const r = await fetch(base + n[0]), b = Buffer.from(await r.arrayBuffer()); r.ok && sha(b) === sha(readFileSync(n[1])) ? ok++ : bad.push(n[0] + " " + r.status + " " + b.length); } catch (e) { bad.push(n[0] + " " + e.message); } } }));
console.log(ok, "identiques,", bad.length, "différentes", bad.slice(0, 12));
