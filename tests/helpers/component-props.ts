import ts from "typescript";

type Registry = Record<
  string,
  {
    exports: string[];
    rows: { name: string; defaultValue?: string }[];
  }
>;

export function libraryProgram() {
  const config = ts.readConfigFile("tsconfig.lib.json", ts.sys.readFile);
  if (config.error) throw new Error(String(config.error.messageText));
  const { options, errors } = ts.parseJsonConfigFileContent(config.config, ts.sys, process.cwd());
  if (errors.length) throw new Error(errors.map((error) => error.messageText).join("\n"));
  return ts.createProgram(["src/lib/index.ts"], options);
}

// Only literal parameter defaults are comparable without evaluating application code.
function literal(expr: ts.Expression) {
  if (ts.isStringLiteralLike(expr)) return JSON.stringify(expr.text);
  if (ts.isNumericLiteral(expr)) return expr.text;
  if (
    [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(
      expr.kind,
    )
  )
    return expr.getText();
  return undefined;
}

function componentDefaults(decl: ts.Declaration) {
  const defaults = new Map<string, string>();
  let fn: ts.Node | undefined = ts.isVariableDeclaration(decl) ? decl.initializer : decl;
  while (
    fn &&
    ts.isCallExpression(fn) &&
    /^(?:React\.)?(?:memo|forwardRef)$/.test(fn.expression.getText())
  ) {
    fn = fn.arguments[0];
  }
  if (
    !fn ||
    (!ts.isFunctionDeclaration(fn) && !ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn))
  )
    return defaults;
  const param = fn.parameters[0]?.name;
  if (!param) return defaults;

  function read(pattern: ts.BindingName) {
    if (!ts.isObjectBindingPattern(pattern)) return;
    for (const binding of pattern.elements) {
      if (!binding.initializer) continue;
      const key = binding.propertyName ?? binding.name;
      const value = literal(binding.initializer);
      if (value !== undefined && (ts.isIdentifier(key) || ts.isStringLiteral(key)))
        defaults.set(key.text, value);
    }
  }
  read(param);
  if (ts.isIdentifier(param) && fn.body && ts.isBlock(fn.body)) {
    for (const statement of fn.body.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const declaration of statement.declarationList.declarations) {
        if (declaration.initializer?.getText() === param.text) read(declaration.name);
      }
    }
  }
  return defaults;
}

function libraryExports(program: ts.Program) {
  const checker = program.getTypeChecker();
  const entry = program.getSourceFile("src/lib/index.ts");
  const moduleSymbol = entry && checker.getSymbolAtLocation(entry);
  if (!moduleSymbol) throw new Error("Cannot read public exports from src/lib/index.ts");
  const symbols = checker.getExportsOfModule(moduleSymbol);
  const result = new Map<
    string,
    { component: boolean; names: Set<string>; own: Set<string>; defaults: Map<string, string> }
  >();
  for (const sym of symbols) {
    const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    const decl = target.valueDeclaration;
    if (!decl || sym.declarations?.every(ts.isTypeOnlyExportDeclaration)) continue;
    const props = {
      component: false,
      names: new Set<string>(),
      own: new Set<string>(),
      defaults: componentDefaults(decl),
    };
    result.set(sym.name, props);
    if (!/^[A-Z]/.test(sym.name)) continue;
    const type = checker.getTypeOfSymbolAtLocation(target, decl);
    for (const signature of [...type.getCallSignatures(), ...type.getConstructSignatures()]) {
      props.component = true;
      const param = signature.getParameters()[0];
      if (!param) continue;
      const parameters = checker.getTypeOfSymbolAtLocation(param, decl);
      // A prop present in only one arm of a discriminated union still needs documentation.
      for (const shape of parameters.isUnion() ? parameters.types : [parameters]) {
        for (const prop of shape.getProperties()) {
          props.names.add(prop.name);
          // Inherited React and DOM attributes may be documented but need no dedicated row.
          if (prop.declarations?.some((d) => !d.getSourceFile().isDeclarationFile))
            props.own.add(prop.name);
        }
      }
    }
  }
  return result;
}

// These rows describe hook arguments or returned methods rather than component props.
const nonProps = new Set([
  "motion.tier",
  "toast.message",
  "toast.success",
  "toast.warning",
  "toast.error",
  "toast.dismiss",
]);
const common = new Set(["style", "className", "children", "ref"]);

export function auditComponentApi(program: ts.Program, registry: Registry) {
  const exports = libraryExports(program);
  const documented = new Set(Object.values(registry).flatMap((entry) => entry.exports));
  const errors: string[] = [];
  const omitted: Record<string, string> = {};
  const omittedDefaults: Record<string, string> = {};
  const indirectDefaults: Record<string, string> = {};

  for (const [name, props] of exports) {
    // Providers have standalone application guides.
    if (
      props.component &&
      !documented.has(name) &&
      !["ThemeProvider", "I18nProvider"].includes(name)
    ) {
      errors.push(`${name}: public component missing from API tables`);
    }
  }

  for (const [slug, entry] of Object.entries(registry)) {
    const covered = new Map<string, Set<string>>();
    for (const name of entry.exports) {
      if (!exports.has(name)) errors.push(`${slug}: unknown public export ${name}`);
      covered.set(name, new Set());
    }
    // Unqualified rows are shared across the documented family. Qualified rows
    // (e.g. ComboboxInput.ref) must resolve on that exact public export.
    for (const row of entry.rows) {
      const match = /^(?:([A-Z]\w*)\.)?([a-z][\w-]*(?: \/ [a-z][\w-]*)*)$/.exec(row.name);
      if (!match || entry.exports.includes(row.name) || nonProps.has(`${slug}.${row.name}`))
        continue;
      const [, owner, keys] = match;
      const defaults = row.defaultValue?.split(" / ");
      keys.split(" / ").forEach((key, index) => {
        const names = entry.exports.filter(
          (name) => (!owner || name === owner) && exports.get(name)?.names.has(key),
        );
        const id = `${slug}.${owner ? owner + "." : ""}${key}`;
        if (!names.length) errors.push(`${id}: unknown prop`);
        const expected = defaults?.[index] ?? defaults?.[0];
        let hasLiteral = false;
        for (const name of names) {
          covered.get(name)!.add(key);
          const actual = exports.get(name)!.defaults.get(key);
          if (actual === undefined) continue;
          hasLiteral = true;
          if (expected === undefined) {
            omittedDefaults[`${name}.${key}`] = actual;
          } else if (expected !== actual) {
            errors.push(`${name}.${key}: default is ${actual}, docs say ${expected}`);
          }
        }
        if (!hasLiteral && expected !== undefined) indirectDefaults[id] = expected;
      });
    }
    for (const [name, keys] of covered) {
      const props = exports.get(name);
      if (!props) continue;
      const missing = [...props.own].filter((key) => !keys.has(key) && !common.has(key)).sort();
      if (missing.length)
        omitted[name] = missing
          .map((key) => (props.defaults.has(key) ? `${key}=${props.defaults.get(key)}` : key))
          .join(" ");
    }
  }
  return { errors, omitted, omittedDefaults, indirectDefaults };
}
