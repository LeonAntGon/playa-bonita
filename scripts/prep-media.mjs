// Genera public/img, el logo sin fondo y src/data/photo-sizes.json a partir de la carpeta del cliente.
// Uso: node scripts/prep-media.mjs ".."
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = process.argv[2] ?? "..";
const out = "public/img";
await mkdir(out, { recursive: true });
const sizes = {};

const save = async (input, name, width = 2000) => {
  const info = await sharp(input)
    .rotate()
    .resize({ width, height: width, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  sizes[name] = { w: info.width, h: info.height };
};

// Alojamientos: "01 - Piso costero..." -> u1-01.webp
const folders = (await readdir(src, { withFileTypes: true })).filter((d) => d.isDirectory() && /^0\d - /.test(d.name));
for (const { name: folder } of folders) {
  const n = Number(folder.slice(0, 2));
  for (const file of (await readdir(path.join(src, folder))).sort()) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    await save(path.join(src, folder, file), `u${n}-${file.slice(0, 2)}`);
  }
}

// Imágenes extra (fachada, horno de barro, atardecer, San Antonio Oeste)
const extras = { "1.jpg": "fachada", "2.png": "horno", "3.jpg": "atardecer" };
for (const file of await readdir(path.join(src, "extra images"))) {
  const name = extras[file] ?? "san-antonio";
  await save(path.join(src, "extra images", file), name);
}
await writeFile("src/data/photo-sizes.json", JSON.stringify(sizes, null, 1));

// Logo: JPG sobre blanco. El alfa sale de cuánto se aleja cada píxel del blanco y el color se "des-mezcla" del blanco.
const SIDE = 1400;
const { data } = await sharp(path.join(src, "logo.jpg"))
  .removeAlpha()
  .resize(SIDE, SIDE, { kernel: "lanczos3" })
  .raw()
  .toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(SIDE * SIDE * 4);
const light = Buffer.alloc(SIDE * SIDE * 4);
for (let i = 0; i < SIDE * SIDE; i++) {
  const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
  const dark = Math.max(255 - r, 255 - g, 255 - b);
  // Alfa propia (más generosa que la mezcla real) y color recalculado para que sobre blanco se vea igual al original.
  const a = dark < 8 ? 0 : Math.min(1, (dark - 8) / 110);
  const al = a * a * (3 - 2 * a);
  const un = (c) => (a === 0 ? 0 : Math.max(0, Math.min(255, 255 - (255 - c) / Math.max(al, 0.001))));
  rgba.set([un(r), un(g), un(b), Math.round(255 * al)], i * 4);
  light.set([250, 246, 238, Math.round(255 * al)], i * 4);
}
const raw = { raw: { width: SIDE, height: SIDE, channels: 4 } };
const logo = await sharp(rgba, raw).png().toBuffer();
await sharp(logo).trim().png().toFile(path.join(out, "logo.png"));
await sharp(light, raw).png().trim().toFile(path.join(out, "logo-light.png"));
// Solo el isotipo (la planta), mitad superior del arte.
const top = Math.round(SIDE * 0.5);
const half = await sharp(logo).extract({ left: 0, top: 0, width: SIDE, height: top }).png().toBuffer();
const mark = await sharp(half).trim().png().toBuffer();
await sharp(mark).toFile(path.join(out, "isotipo.png"));
const icon = await sharp(mark).resize(400, 400, { fit: "inside" }).png().toBuffer();
const square = (size) =>
  sharp({ create: { width: 512, height: 512, channels: 4, background: "#f7f3ea" } })
    .composite([{ input: icon, gravity: "center" }])
    .png()
    .toBuffer()
    .then((b) => sharp(b).resize(size, size));
await (await square(256)).toFile("src/app/icon.png");
await (await square(180)).toFile("src/app/apple-icon.png");
await sharp(path.join(out, "u4-01.webp")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84 }).toFile("src/app/opengraph-image.jpg");
console.log(Object.keys(sizes).length, "fotos");
