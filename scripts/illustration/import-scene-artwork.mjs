import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DOMParser } from "@xmldom/xmldom";

const root = path.resolve(import.meta.dirname, "../..");
const directory = path.join(root, "src/vendor/hitu/scenes");
const manifest = JSON.parse(fs.readFileSync(path.join(directory, "manifest.json"), "utf8"));
const library = JSON.parse(fs.readFileSync(path.join(directory, "../library/manifest.json"), "utf8"));
const colors = { ...library.colors, "#91D5FF": "--blue-300", "#FF4D4F": "--red-600" };
const geometry = new Set(["path", "rect", "line", "circle", "ellipse", "polygon", "polyline"]);
const definitions = new Set(["defs", "mask", "clipPath"]);

function component(asset, name, selected) {
  const bytes = fs.readFileSync(path.join(directory, "original", `${asset.id}.svg`));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), asset.sha256);
  const document = new DOMParser().parseFromString(bytes.toString(), "image/svg+xml");
  const references = new Set([...bytes.toString().matchAll(/(?:url\(#|(?:xlink:)?href="#)([^)"\s]+)/g)].map(match => match[1]));
  let index = 0;
  function serialize(node, definition = false, depth = 3) {
    if (node.nodeType !== 1) return "";
    const tag = node.localName;
    if (["title", "desc", "metadata"].includes(tag)) return "";
    assert.ok(!["script", "foreignObject", "image", "style", "text"].includes(tag));
    const inDefinition = definition || definitions.has(tag);
    if (!inDefinition && geometry.has(tag) && !selected.includes(index++)) return "";
    const attributes = [];
    for (const attribute of Array.from(node.attributes)) {
      let { name, value } = attribute;
      if (name.startsWith("xmlns") || (name === "id" && !references.has(value))) continue;
      name = name === "class" ? "className" : name.replace(/[-:]([a-z])/g, (_, letter) => letter.toUpperCase());
      if (name === "id") attributes.push(`id={id + ${JSON.stringify(`-${value}`)}}`);
      else if (value.startsWith("url(#")) attributes.push(`${name}={"url(#" + id + ${JSON.stringify(`-${value.slice(5)}`)}}`);
      else if (name === "xlinkHref" || name === "href") attributes.push(`${name}={"#" + id + ${JSON.stringify(`-${value.slice(1)}`)}}`);
      else {
        value = value.replace(/#[0-9a-f]{6}\b/gi, color => {
          assert.ok(colors[color.toUpperCase()], `Unmapped color ${color}`);
          return `var(${colors[color.toUpperCase()]})`;
        });
        attributes.push(`${name}=${JSON.stringify(value)}`);
      }
    }
    const indent = "  ".repeat(depth);
    const children = Array.from(node.childNodes).map(child => serialize(child, inDefinition, depth + 1)).filter(Boolean);
    const open = `<${tag}${attributes.length ? " " + attributes.join(" ") : ""}`;
    return children.length ? `${indent}${open}>\n${children.join("\n")}\n${indent}</${tag}>` : `${indent}${open} />`;
  }
  const children = Array.from(document.documentElement.childNodes).map(node => serialize(node)).filter(Boolean).join("\n");
  assert.ok(selected.every(value => value < index), `${name}: source part is missing`);
  return `export function ${name}(props: React.SVGProps<SVGSVGElement>) {\n${references.size ? "  const id = React.useId();\n" : ""}  return <svg width={1024} height={1024} viewBox="0 0 1024 1024" {...props}>\n${children}\n  </svg>;\n}\n`;
}

const source = "// 固定版本 HiTu 原稿拆层，运行 import-scene-artwork.mjs 更新。\n// Generated parts from pinned HiTu originals.\nimport * as React from \"react\";\n\n" + manifest.assets.flatMap(asset => Object.entries(asset.parts).map(([name, selected]) => component(asset, name, selected))).join("\n");
const target = path.join(directory, "parts.tsx");
if (process.argv.includes("--check")) assert.equal(fs.readFileSync(target, "utf8"), source);
else fs.writeFileSync(target, source);
console.log(`Verified ${manifest.assets.length} original SVG hashes and ${manifest.assets.reduce((count, asset) => count + Object.keys(asset.parts).length, 0)} reusable drawing parts`);
