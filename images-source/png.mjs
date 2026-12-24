import { deflateSync, crc32 } from "node:zlib";
// PNG indexé, chaque cellule agrandie px fois sans lissage
export function png({ W, H, data, pal }, px = 3) {
  const w = W * px, raw = Buffer.alloc((w / 2 + 1 | 0) * 0 + (Math.ceil(w / 2) + 1) * H * px), stride = Math.ceil(w / 2) + 1;
  for (let y = 0; y < H; y++) { const row = Buffer.alloc(stride); for (let x = 0; x < w; x++) row[1 + (x >> 1)] |= data[y * W + Math.floor(x / px)] << (x & 1 ? 0 : 4); for (let q = 0; q < px; q++) row.copy(raw, (y * px + q) * stride); }
  const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(b)); return Buffer.concat([l, b, c]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(H * px, 4); head[8] = 4; head[9] = 3;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("PLTE", Buffer.from(pal.flat())), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
