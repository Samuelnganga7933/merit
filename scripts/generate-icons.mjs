import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const svg = await readFile(join(root, "public/favicon.svg"));

await sharp(svg).resize(192, 192).png().toFile(join(root, "public/icon-192.png"));
await sharp(svg).resize(512, 512).png().toFile(join(root, "public/icon-512.png"));
await sharp(svg).resize(180, 180).png().toFile(join(root, "public/apple-touch-icon.png"));

console.log("Generated icon-192.png, icon-512.png and apple-touch-icon.png");
