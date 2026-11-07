// Build-time conversion of the pinned HiTu vectors to editable Rive paths.
import { DOMParser } from "@xmldom/xmldom";
import svgpath from "svgpath";

export const escapeXml = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
export const number = value => String(Math.round(value * 1e5) / 1e5);

function pathData(node) {
  if (node.localName === "path") return node.getAttribute("d");
  if (node.localName === "line") return `M${node.getAttribute("x1")},${node.getAttribute("y1")}L${node.getAttribute("x2")},${node.getAttribute("y2")}`;
  if (node.localName === "polygon" || node.localName === "polyline") {
    const points = node.getAttribute("points").trim().split(/[\s,]+/).map(Number);
    return points.reduce((d, value, i) => i % 2 ? `${d}${value} ` : `${d}${i ? "L" : "M"}${value},`, "") + (node.localName === "polygon" ? "Z" : "");
  }
  throw new Error(`Unsupported HiTu geometry: ${node.localName}`);
}

export function readSvg(text) {
  const doc = new DOMParser({ onError: level => { if (level === "fatalError") throw new Error("Invalid HiTu SVG"); } }).parseFromString(text, "image/svg+xml");
  const ids = new Map(Array.from(doc.getElementsByTagName("*")).filter(n => n.hasAttribute("id")).map(n => [n.getAttribute("id"), n]));
  const shapes = [];
  function walk(node, transforms = [], inheritedFill = "none", clips = [], part = "", shade = false) {
    if (node.nodeType !== 1 || ["defs", "mask", "title", "desc"].includes(node.localName)) return;
    const ownTransform = node.getAttribute("transform");
    const chain = ownTransform ? [...transforms, ownTransform] : transforms;
    const fill = node.getAttribute("fill") || inheritedFill;
    part = node.getAttribute("data-part") || part;
    shade = node.hasAttribute("data-shade") ? node.getAttribute("data-shade") === "true" : shade;
    const mask = node.getAttribute("mask");
    if (mask) {
      const maskNode = ids.get(mask.match(/#([^)]*)/)?.[1]);
      const use = maskNode?.getElementsByTagName("use")[0];
      const target = ids.get(use?.getAttribute("xlink:href")?.slice(1) || use?.getAttribute("href")?.slice(1));
      if (!target) throw new Error(`Unresolved HiTu mask: ${mask}`);
      clips = [...clips, svgpath(pathData(target)).transform(chain.join(" ")).abs().unarc().unshort().toString()];
    }
    const clipPath = node.getAttribute("clip-path");
    if (clipPath) {
      const target = ids.get(clipPath.match(/#([^)]*)/)?.[1]);
      const path = Array.from(target?.childNodes || []).find(n => n.nodeType === 1);
      if (!path) throw new Error(`Unresolved HiTu clip: ${clipPath}`);
      clips = [...clips, svgpath(pathData(path)).transform(chain.join(" ")).abs().unarc().unshort().toString()];
    }
    if (["path", "polygon", "polyline", "line"].includes(node.localName)) {
      const stroke = node.getAttribute("stroke");
      if (fill !== "none" || stroke) shapes.push({ id: node.getAttribute("id"), part, shade, fill: node.localName === "line" ? "none" : fill, stroke, thickness: Number(node.getAttribute("stroke-width") || 1), rule: node.getAttribute("fill-rule") || "evenodd", d: svgpath(pathData(node)).transform(chain.join(" ")).abs().unarc().unshort().toString(), clips });
      return;
    }
    if (!["svg", "g"].includes(node.localName)) throw new Error(`Unsupported HiTu SVG element: ${node.localName}`);
    for (const child of Array.from(node.childNodes)) walk(child, chain, fill, clips, part, shade);
  }
  walk(doc.documentElement);
  return shapes;
}

export function contours(d, transform = "") {
  const paths = [];
  let vertices, cursor = [0, 0];
  const start = (x, y) => { vertices = [{ x, y }]; paths.push({ vertices, closed: false }); cursor = [x, y]; };
  const line = (x, y) => { vertices.push({ x, y }); cursor = [x, y]; };
  const cubic = (x1, y1, x2, y2, x, y) => {
    vertices.at(-1).out = [x1, y1];
    vertices.push({ x, y, in: [x2, y2] });
    cursor = [x, y];
  };
  svgpath(d).transform(transform).abs().unarc().unshort().iterate(segment => {
    const [command, ...v] = segment;
    if (command === "M") start(...v);
    else if (command === "L") line(...v);
    else if (command === "H") line(v[0], cursor[1]);
    else if (command === "V") line(cursor[0], v[0]);
    else if (command === "C") cubic(...v);
    else if (command === "Q") cubic(cursor[0] + (v[0] - cursor[0]) * 2 / 3, cursor[1] + (v[1] - cursor[1]) * 2 / 3, v[2] + (v[0] - v[2]) * 2 / 3, v[3] + (v[1] - v[3]) * 2 / 3, v[2], v[3]);
    else if (command === "Z") {
      paths.at(-1).closed = true;
      const a = vertices[0], b = vertices.at(-1);
      if (vertices.length > 1 && Math.hypot(a.x - b.x, a.y - b.y) < 1e-7) { a.in = b.in; vertices.pop(); }
    } else throw new Error(`Unsupported SVG command: ${command}`);
  });
  return paths;
}

export function rivePaths(d, transform = "") {
  return contours(d, transform).map(({ vertices, closed }, index) => {
    const area = vertices.reduce((sum, v, i) => { const next = vertices[(i + 1) % vertices.length]; return sum + v.x * next.y - next.x * v.y; }, 0);
    return `<PointsPath name="Contour ${index + 1}" isClosed="${closed}" isClockwise="${area >= 0}">${vertices.map(v => {
      const base = `x="${number(v.x)}" y="${number(v.y)}"`;
      if (!v.in && !v.out) return `<StraightVertex ${base}/>`;
      const input = v.in || [v.x, v.y], output = v.out || [v.x, v.y];
      return `<CubicDetachedVertex ${base} inRotation="${number(Math.atan2(input[1] - v.y, input[0] - v.x))}" inDistance="${number(Math.hypot(input[0] - v.x, input[1] - v.y))}" outRotation="${number(Math.atan2(output[1] - v.y, output[0] - v.x))}" outDistance="${number(Math.hypot(output[0] - v.x, output[1] - v.y))}"/>`;
    }).join("")}</PointsPath>`;
  }).join("");
}
