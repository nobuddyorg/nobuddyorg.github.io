#!/usr/bin/env node
// Makes smaller copies of the screenshots in public/images/, so a phone
// doesn't download a desktop-sized picture. The static export has no image
// server to do this on request, so it runs before every build and `next dev`.
//
// public/images/bike-buddy/trip.webp becomes
// public/resized/480/images/bike-buddy/trip.webp and so on, always as WebP.
// The copies are not committed. AppImage.tsx builds the matching srcset.
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.join(import.meta.dirname, "..");
const publicDir = path.join(root, "public");
const widths = JSON.parse(
  await readFile(path.join(root, "src", "app", "image-widths.json"), "utf-8")
);

const mtime = (file) =>
  stat(file).then(
    ({ mtimeMs }) => mtimeMs,
    () => 0
  );

let made = 0;
const entries = await readdir(path.join(publicDir, "images"), {
  recursive: true,
  withFileTypes: true,
});
for (const entry of entries) {
  if (!entry.isFile() || !/\.(png|webp|jpe?g)$/.test(entry.name)) continue;
  const source = path.join(entry.parentPath, entry.name);
  const { width: sourceWidth } = await sharp(source).metadata();

  for (const width of widths.filter((w) => w < sourceWidth)) {
    const relative = path
      .relative(publicDir, source)
      .replace(/\.\w+$/, ".webp");
    const target = path.join(publicDir, "resized", String(width), relative);
    if ((await mtime(target)) >= (await mtime(source))) continue;
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(source).resize({ width }).webp({ quality: 80 }).toFile(target);
    made += 1;
  }
}
console.log(`Resized images: ${made} made, the rest up to date.`);
