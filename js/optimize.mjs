import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { parse } from "node:path";

const resizeDir = async (src, out, width, suffix = "", quality = 72) => {
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(src)) {
    const { name } = parse(file);
    await sharp(`${src}/${file}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(`${out}/${name}${suffix}.webp`);
  }
};

await resizeDir("src-img/students", "assets/img/students", 270, "_small");
await resizeDir("src-img/students", "assets/img/students", 440, "_big");
await resizeDir("src-img/collage", "assets/img/collage", 1000);
await resizeDir("src-img/collage", "assets/img/collage/sm", 720);

const hero = "src-img/hero.jpg";
await sharp(hero)
  .resize({ width: 1920 })
  .webp({ quality: 70 })
  .toFile("assets/img/hero-1920.webp");
await sharp(hero)
  .resize({ width: 1280 })
  .webp({ quality: 70 })
  .toFile("assets/img/hero-1280.webp");
await sharp(hero)
  .resize({ width: 900, height: 1125, fit: "cover", position: "bottom" })
  .webp({ quality: 68 })
  .toFile("assets/img/hero-m.webp");

await sharp("src-img/logo.png")
  .resize(132, 132)
  .webp({ quality: 85 })
  .toFile("assets/img/logo.webp");
await sharp("src-img/logo.png")
  .resize(192, 192)
  .png()
  .toFile("assets/img/favicon-192.png");
