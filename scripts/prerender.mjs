import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { origin, pageHead, publicPaths } from "../src/seo.js";
import { render } from "../dist-ssr/render.js";

const output = resolve("dist");
const shell = await readFile(resolve(output, "index.html"), "utf8");
const root = '<div id="root"></div>';

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function html(path, markup = "") {
  const { title, tags } = pageHead(path);
  const head = tags.map(([tag, attributes, content]) => {
    const attrs = Object.entries(attributes).map(([key, value]) => ` ${key}="${escape(value)}"`).join("");
    return `<${tag} data-seo${attrs}>${tag === "script" ? content + "</script>" : ""}`;
  });
  return shell
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>\n    ${head.join("\n    ")}`)
    .replace(root, () => markup ? '<div id="root" data-prerendered>' + markup + "</div>" : root);
}

for (const path of publicPaths) {
  const markup = render(path);
  if ((markup.match(/<h1\b/g) ?? []).length !== 1) throw new Error(`Expected one H1 at ${path}`);
  const file = resolve(output, path === "/" ? "index.html" : path.slice(1) + ".html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html(path, markup));
}

await writeFile(resolve(output, "private.html"), html("/private"));
await writeFile(resolve(output, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`),
  "</urlset>",
  "",
].join("\n"));
console.log(`Prerendered ${publicPaths.length} public routes and generated sitemap.xml.`);
