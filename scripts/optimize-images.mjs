// Creates resized WebP copies of every photo in public/images, because a static export has no
// image server to do it on request. Runs automatically before `npm run build` (see "prebuild").
// Output: public/_img/<width>/images/....webp (git-ignored, safe to delete).
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import { cpus } from "node:os";
import path from "node:path";
import sharp from "sharp";
import widths from "../lib/image-widths.json" with { type: "json" };

const PUBLIC = path.resolve(import.meta.dirname, "../public");
const OUT = path.join(PUBLIC, "_img");

const entries = await readdir(path.join(PUBLIC, "images"), {
  recursive: true,
  withFileTypes: true,
});
const sources = entries
  .filter((e) => e.isFile() && /\.(png|jpe?g|webp)$/i.test(e.name))
  .map((e) => path.join(e.parentPath, e.name));

const expected = new Set();
const jobs = [];
for (const src of sources) {
  const rel = path.relative(PUBLIC, src);
  for (const w of widths) {
    const out = path.join(OUT, String(w), `${rel}.webp`);
    expected.add(out);
    jobs.push({ src, out, w });
  }
}

let made = 0;
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [src, out] = await Promise.all([
      stat(job.src),
      stat(job.out).catch(() => null),
    ]);
    if (out && out.mtimeMs >= src.mtimeMs) continue;
    await mkdir(path.dirname(job.out), { recursive: true });
    await sharp(job.src)
      .rotate()
      .resize({ width: job.w, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(job.out);
    made++;
  }
}
await Promise.all(Array.from({ length: Math.min(4, cpus().length) }, worker));

// Drop copies whose original was removed or renamed.
const existing = await readdir(OUT, { recursive: true, withFileTypes: true });
for (const e of existing) {
  const file = path.join(e.parentPath, e.name);
  if (e.isFile() && !expected.has(file)) await rm(file);
}
console.log(`Images: ${sources.length} originals, ${made} resized copies created`);
