import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { DOMParser } from "@xmldom/xmldom";

const root = path.resolve(import.meta.dirname, "../..");
const directory = path.join(root, "src/vendor/hitu/library");
const manifest = JSON.parse(fs.readFileSync(path.join(directory, "manifest.json")));
const output = path.join(directory, "artwork.tsx");

function component(asset) {
  const bytes = fs.readFileSync(path.join(directory, "original", `${asset.id}.svg`));
  if (createHash("sha256").update(bytes).digest("hex") !== asset.sha256) {
    throw new Error(`Original artwork changed: ${asset.id}`);
  }
  const document = new DOMParser().parseFromString(bytes.toString(), "image/svg+xml");
  const svg = document.documentElement;
  const width = Number.parseFloat(svg.getAttribute("width"));
  const height = Number.parseFloat(svg.getAttribute("height"));
  const references = new Set();
  for (const match of bytes.toString().matchAll(/(?:url\(#|(?:xlink:)?href="#)([^)"\s]+)/g)) {
    references.add(match[1]);
  }

  function serialize(node, depth = 3) {
    if (node.nodeType !== 1) return "";
    const tag = node.localName;
    if (["title", "desc", "metadata"].includes(tag)) return "";
    if (["script", "foreignObject", "image", "style", "text"].includes(tag)) {
      throw new Error(`Unsupported artwork element ${tag} in ${asset.id}`);
    }
    const attrs = [];
    for (const attribute of Array.from(node.attributes)) {
      let { name, value } = attribute;
      if (name.startsWith("xmlns")) continue;
      if (name === "id" && !references.has(value)) continue;
      name = name === "class" ? "className" : name.replace(/[-:]([a-z])/g, (_, letter) => letter.toUpperCase());
      if (name === "id") {
        attrs.push(`id={id + ${JSON.stringify(`-${value}`)}}`);
        continue;
      }
      if (value.startsWith("url(#")) {
        attrs.push(`${name}={"url(#" + id + ${JSON.stringify(`-${value.slice(5)}`)}}`);
        continue;
      }
      if (name === "xlinkHref" || name === "href") {
        attrs.push(`${name}={"#" + id + ${JSON.stringify(`-${value.slice(1)}`)}}`);
        continue;
      }
      value = value.replace(/#[0-9a-f]{6}\b/gi, color => {
        const token = manifest.colors[color.toUpperCase()];
        if (!token) throw new Error(`Unmapped color ${color} in ${asset.id}`);
        return `var(${token})`;
      });
      attrs.push(`${name}=${JSON.stringify(value)}`);
    }
    const indent = "  ".repeat(depth);
    const children = Array.from(node.childNodes).map(child => serialize(child, depth + 1)).filter(Boolean);
    const open = `<${tag}${attrs.length ? " " + attrs.join(" ") : ""}`;
    return children.length
      ? `${indent}${open}>\n${children.join("\n")}\n${indent}</${tag}>`
      : `${indent}${open} />`;
  }

  const children = Array.from(svg.childNodes).map(node => serialize(node)).filter(Boolean).join("\n");
  return `function ${asset.name}Artwork(props: React.SVGProps<SVGSVGElement>) {\n${references.size ? "  const id = React.useId();\n" : ""}  return (\n    <svg width={${width}} height={${height}} viewBox=${JSON.stringify(svg.getAttribute("viewBox"))} {...props}>\n${children}\n    </svg>\n  );\n}\n\nexport const ${asset.name} = /* @__PURE__ */ Object.assign(${asset.name}Artwork, { width: ${width}, height: ${height} });\n`;
}

const source = "// 从固定版本 HiTu 原稿生成，运行 import-hitu-artwork.mjs 更新。\n// Generated from pinned HiTu originals. Rebuild with import-hitu-artwork.mjs.\nimport * as React from \"react\";\n\n" + manifest.assets.map(component).join("\n");
if (process.argv.includes("--check")) {
  if (fs.readFileSync(output, "utf8") !== source) throw new Error("Illustration artwork needs regeneration");
  console.log(`Verified ${manifest.assets.length} illustration assets and original hashes`);
} else {
  fs.writeFileSync(output, source);
  console.log(`Generated ${manifest.assets.length} illustration assets`);
}
