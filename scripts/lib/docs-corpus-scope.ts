import { createHash } from "node:crypto";
import ts from "typescript";

import type { DocsRoute } from "../../docs/site/src/data/docs-routes";

export const CORPUS_LOCALES = ["zh-CN", "en-US"] as const;

export function pagePath(route: DocsRoute, locale: (typeof CORPUS_LOCALES)[number]) {
  return `pages/${locale}${route.to === "/" ? "/introduction" : route.to}.md`;
}

interface CorpusBaseline {
  guides: Record<string, string>;
  pageHashes: Record<string, string>;
}

interface GuideEntry {
  slug: string;
  content: string;
}

/** Accept only plain fields. A spread, getter or computed key requires full capture. */
function fields(node: ts.Expression): Map<string, ts.Expression> {
  if (!ts.isObjectLiteralExpression(node)) throw new Error("expected object literal");
  const values = new Map<string, ts.Expression>();
  for (const field of node.properties) {
    if (
      !ts.isPropertyAssignment(field) ||
      !(ts.isStringLiteral(field.name) || ts.isIdentifier(field.name)) ||
      field.name.text === "__proto__" ||
      values.has(field.name.text)
    ) {
      throw new Error("ambiguous guide field");
    }
    values.set(field.name.text, field.initializer);
  }
  return values;
}

function requireLiteral(node: ts.Expression): void {
  if (
    ts.isStringLiteralLike(node) ||
    ts.isNumericLiteral(node) ||
    node.kind === ts.SyntaxKind.TrueKeyword ||
    node.kind === ts.SyntaxKind.FalseKeyword ||
    node.kind === ts.SyntaxKind.NullKeyword
  )
    return;
  if (ts.isArrayLiteralExpression(node)) {
    for (const item of node.elements) requireLiteral(item);
    return;
  }
  for (const child of fields(node).values()) requireLiteral(child);
}

/**
 * The detail renderer looks up each guide by component name and locale. Prove that
 * both revisions are data-only modules with stable exports, keys and identities.
 * Never import or evaluate a historical source file.
 */
function entries(file: string, source: string): Map<string, GuideEntry> {
  const parsed = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  if ((parsed as ts.SourceFile & { parseDiagnostics: ts.Diagnostic[] }).parseDiagnostics.length) {
    throw new Error("invalid guide module");
  }
  const locals = new Map<string, ts.Expression>();
  const result = new Map<string, GuideEntry>();
  for (const statement of parsed.statements) {
    if (ts.isImportDeclaration(statement) && statement.importClause?.isTypeOnly) continue;
    if (
      !ts.isVariableStatement(statement) ||
      !(statement.declarationList.flags & ts.NodeFlags.Const) ||
      statement.declarationList.declarations.length !== 1
    )
      throw new Error("dynamic guide module");
    const { name, initializer } = statement.declarationList.declarations[0];
    if (!ts.isIdentifier(name) || !initializer) throw new Error("unknown declaration");
    if (!statement.modifiers?.length) {
      requireLiteral(initializer);
      locals.set(name.text, initializer);
      continue;
    }
    const locale = name.text.endsWith("_ZH") ? "zh-CN" : name.text.endsWith("_EN") ? "en-US" : null;
    if (
      !locale ||
      statement.modifiers.length !== 1 ||
      statement.modifiers[0].kind !== ts.SyntaxKind.ExportKeyword
    )
      throw new Error("unknown guide export");
    for (const [slug, value] of fields(initializer)) {
      const body = ts.isIdentifier(value) ? locals.get(value.text) : value;
      if (!body) throw new Error("unresolved guide reference");
      requireLiteral(body);
      const properties = fields(body);
      const id = properties.get("slug");
      const language = properties.get("locale");
      const key = `${name.text}:${slug}`;
      if (
        !id ||
        !ts.isStringLiteral(id) ||
        id.text !== slug ||
        !language ||
        !ts.isStringLiteral(language) ||
        language.text !== locale ||
        result.has(key)
      )
        throw new Error("guide identity mismatch");
      result.set(key, { slug, content: body.getText(parsed) });
    }
  }
  return result;
}

/**
 * The caller has verified all shared inputs and the environment. Reuse only
 * byte-identical pages from that full run. The index is always rebuilt from
 * canonical routes and the resulting page bytes, never read as proof of itself.
 */
export function planCorpusCheck(
  baseline: CorpusBaseline,
  guides: Record<string, string>,
  routes: readonly DocsRoute[],
  readPage: (repoPath: string) => Buffer,
): { capture: DocsRoute[]; reuse: Map<string, Buffer> } | null {
  try {
    if (Object.keys(baseline.guides).length !== Object.keys(guides).length) return null;
    const changed = new Set<string>();
    for (const [file, current] of Object.entries(guides)) {
      const prior = baseline.guides[file];
      if (typeof prior !== "string") return null;
      if (prior === current) continue;
      const before = entries(file, prior);
      const after = entries(file, current);
      if (before.size !== after.size) return null;
      for (const [key, entry] of after) {
        const old = before.get(key);
        if (!old) return null;
        if (old.content !== entry.content) changed.add(entry.slug);
      }
    }
    if (
      !changed.size ||
      Object.keys(baseline.pageHashes).length !== routes.length * CORPUS_LOCALES.length
    ) {
      return null;
    }
    const capture: DocsRoute[] = [];
    const remaining = new Set(changed);
    const reuse = new Map<string, Buffer>();
    for (const route of routes) {
      const slug =
        route.renderer.kind === "component-detail" ? route.renderer.componentName : undefined;
      const selected = slug && changed.has(slug);
      if (selected) {
        if (!remaining.delete(slug)) return null;
        capture.push(route);
      }
      for (const locale of CORPUS_LOCALES) {
        const relative = pagePath(route, locale);
        const file = `docs/llm/${relative}`;
        const digest = baseline.pageHashes[file];
        if (typeof digest !== "string" || !/^(?:sha256:)?[a-f0-9]{64}$/.test(digest)) return null;
        if (selected) continue;
        const bytes = readPage(file);
        if (createHash("sha256").update(bytes).digest("hex") !== digest.replace(/^sha256:/, ""))
          return null;
        reuse.set(relative, bytes);
      }
    }
    if (remaining.size) return null;
    return { capture, reuse };
  } catch {
    // Missing pages, invalid evidence or unsupported syntax always fall back to a full run.
    return null;
  }
}
