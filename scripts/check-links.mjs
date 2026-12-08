import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const client = path.join(root, "dist", "client");

async function walk(directory, files = []) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else files.push(full);
  }
  return files;
}

function routeFor(urlPath) {
  const clean = urlPath.split("?")[0].split("#")[0];
  if (clean === "/" || clean === "") return path.join(client, "index.html");
  const direct = path.join(client, clean);
  if (path.extname(clean)) return direct;
  return path.join(client, clean, "index.html");
}

async function exists(file) {
  try {
    const info = await stat(file);
    return info.isFile();
  } catch {
    return false;
  }
}

const errors = [];
const checked = new Set();

try {
  await stat(client);
} catch {
  console.error("No dist/client directory found. Run `npm run build` first.");
  process.exit(1);
}

const files = (await walk(client)).filter((file) => file.endsWith(".html"));

for (const file of files) {
  const html = await readFile(file, "utf8");
  const page = "/" + path.relative(client, file).replace(/index\.html$/, "").replace(/\\/g, "/");
  const matches = html.matchAll(/(?:href|src)="([^"]+)"/g);

  for (const match of matches) {
    const href = match[1];
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("data:")) continue;
    if (/^https?:\/\//.test(href)) {
      if (!href.startsWith("https://mericloud.tech") && !href.startsWith("http://localhost")) continue;
    }

    const pathname = href.startsWith("http") ? new URL(href).pathname : href;
    if (!pathname.startsWith("/")) continue;
    if (pathname === "/404/" || pathname === "/404") continue;

    const target = routeFor(pathname);
    if (checked.has(target)) continue;
    checked.add(target);

    if (!(await exists(target))) {
      errors.push(`${page || "/"} -> ${href} (missing ${path.relative(client, target)})`);
    }
  }
}

if (errors.length) {
  console.error(`Found ${errors.length} broken internal link(s):`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files and ${checked.size} internal targets. No broken links.`);
