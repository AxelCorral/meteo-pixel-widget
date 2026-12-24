import { render } from "./scene.mjs"; import { png } from "./png.mjs"; import { FORMATS } from "./formats.mjs"; import { writeFileSync } from "node:fs";
const [out, f, cols, px, ...cases] = process.argv.slice(2), F = FORMATS[f], C = +cols, R = Math.ceil(cases.length / C), g = 4;
// planche en RVB via PPM
const p = +px, W = C * (F.W + g) * p, H = R * (F.H + g) * p, buf = Buffer.alloc(W * H * 3, 120);
cases.forEach((c, n) => { const [place, sky, h] = c.split(":"), r = render({ ...F, place, sky, hour: +h }); for (let y = 0; y < F.H * p; y++) for (let x = 0; x < F.W * p; x++) { const col = r.pal[r.data[Math.floor(y / p) * F.W + Math.floor(x / p)]], o = ((Math.floor(n / C) * (F.H + g) * p + y) * W + (n % C) * (F.W + g) * p + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
writeFileSync(out + ".ppm", Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`), buf]));
