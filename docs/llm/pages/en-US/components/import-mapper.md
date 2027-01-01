# Import Mapper

> Route: `/components/import-mapper`

Map parsed source columns onto target fields, validate the mapping and preview rows before submitting.

[Back to Components](#/components)

# Import Mapper

import-mapper

Map parsed source columns onto target fields, validate the mapping and preview rows before submitting.

## When to use

- The user already picked a file and the caller has parsed columns and records; the only decision left is which column feeds which field.
- The user should confirm exactly what will be imported before committing.
- Required fields and duplicate columns need per-field feedback instead of a submit-time surprise.

## When not to use

- If you have no headers or data rows yet, read and parse the file in your application first.
- You only need a plain form: compose Field directly.
- For cell editing or paste correction in a preview, compose DataTable separately; ImportMapper's preview only displays mapped results.

## Examples

### Mapping, validation and preview

Try the sample data or choose or drop a .json file up to 1 MB. The example page reads an array of string arrays. Include at least two unique, nonempty headers in the first row and at least one data row. Keep the same number of columns in every row. Map each required field to a different column and check the preview before submitting.

## Accessibility

- Tab to each field, use the arrow keys to choose a source column and press Enter to confirm. Each combobox references its field name through aria-labelledby. Required fields have aria-required.
- An invalid mapping sets aria-invalid on the affected combobox and links its error message through aria-describedby. Correcting the mapping removes both attributes and the error.
- The status message lists the fields to check. It announces when the mapping is valid and there are data rows to import.

## Controlled behavior

- source and mapping are both controlled inputs: the component never reads files, parses CSV, fetches or caches the mapping.
- Validation is pure: missing required, duplicate column and out-of-range column produce one issue per field, and any issue blocks submission.
- The preview shows only mapped fields and caps rows by previewLimit, while total always reports the source record count.
- Submitting hands resolveImportRows output to onSubmit; pending disables the action and error renders in an ErrorCard.

## Responsive behavior

- The root uses w-full min-w-0 and field rows stack, so narrow widths never squeeze the select.
- The preview reuses DataTable, shrinking with its container and showing one column per mapped field.

## Theme behavior

- Field labels and error copy use the existing gray and error semantic colors, and the select keeps Select's theme behaviour.
- The preview table uses DataTable's striped scheme, driven by semantic tokens in both themes.

## Live Demo

Choose or drop a JSON file (up to 1 MB)`[["Name","Email"],["Ada","ada@example.com"]]`

Import contacts

Ready to import

Name \*

Email \*

Note

<table class="w-full caption-bottom border-collapse text-copy-14 text-muted-foreground"><caption class="mt-4 text-copy-13 text-muted-foreground">Preview · 6</caption><colgroup class=""><col class=""><col class=""></colgroup><thead class="[&amp;_tr]:border-b [&amp;_tr]:border-gray-alpha-400" data-header-row=""><tr class="transition-colors data-[state=selected]:bg-gray-100"><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Name</th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Email</th></tr></thead><tbody class="[&amp;_td:first-child]:rounded-l-sm [&amp;_td:last-child]:rounded-r-sm [&amp;_tr:where(:nth-child(odd))]:bg-background-200"><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="0"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Ada Lovelace</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">ada@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="1"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Grace Hopper</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">grace@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="2"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Alan Turing</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">alan@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="3"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Barbara Liskov</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">barbara@example.com</td></tr></tbody></table>

```tsx
import { useState } from "react";
import {
  Button,
  ImportMapper,
  useI18n,
  type ImportField,
  type ImportMapping,
  type ImportSource,
} from "@hustradio/unitary-ui";

const records = [
  ["Ada Lovelace", "ada@example.com", "A"],
  ["Grace Hopper", "grace@example.com", "A"],
  ["Alan Turing", "alan@example.com", "B"],
  ["Barbara Liskov", "barbara@example.com", ""],
  ["Edsger Dijkstra", "edsger@example.com", "B"],
  ["Ken Thompson", "ken@example.com", ""],
];

async function readContacts(file: File): Promise<ImportSource> {
  const rows: unknown = JSON.parse(await file.text());
  if (
    !Array.isArray(rows) ||
    rows.length < 2 ||
    !Array.isArray(rows[0]) ||
    rows[0].length < 2 ||
    !rows.every(
      (row) =>
        Array.isArray(row) &&
        row.length === rows[0].length &&
        row.every((cell) => typeof cell === "string"),
    )
  ) {
    throw new Error("Invalid contact table");
  }
  const [columns, ...records] = rows;
  if (columns.some((name: string) => !name.trim()) || new Set(columns).size !== columns.length) {
    throw new Error("Invalid column labels");
  }
  return { columns, records };
}

export function ImportMapperMapping3C7F0A15Example() {
  const zh = useI18n().locale === "zh-CN";
  const fields: ImportField[] = [
    { id: "name", label: zh ? "姓名" : "Name", required: true },
    { id: "email", label: zh ? "邮箱" : "Email", required: true },
    { id: "note", label: zh ? "备注" : "Note" },
  ];
  const sample = {
    columns: zh ? ["全名", "电子邮箱", "批次"] : ["Full name", "Mail", "Batch"],
    records,
  };
  const [source, setSource] = useState<ImportSource | null>(null);
  const [mapping, setMapping] = useState<ImportMapping>({ name: 0, email: 1 });
  const [imported, setImported] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");

  async function load(files: FileList) {
    if (reading || !files.length) return;
    const file = files[0];
    setImported(null);
    if (files.length !== 1 || !/\.json$/i.test(file.name) || file.size > 1024 * 1024) {
      setError(zh ? "请选择一个不超过 1 MB 的 JSON 文件。" : "Choose one JSON file up to 1 MB.");
      return;
    }
    setReading(true);
    setError("");
    try {
      setSource(await readContacts(file));
      setMapping({});
    } catch {
      setError(
        zh
          ? "请提供至少两列和一行数据。列名须非空且唯一，每行的字符串数量须与列数相同。"
          : "Use at least two unique, nonempty headers and one data row. Each row must have one string per column.",
      );
    } finally {
      setReading(false);
    }
  }

  return (
    <div className="flex w-full min-w-0 max-w-xl flex-col gap-4">
      <label
        className={`flex cursor-pointer flex-col gap-1 rounded-md border border-dashed p-4 text-copy-13 focus-within:ring-2 ${dragging ? "border-foreground bg-gray-alpha-200" : "border-border"}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void load(event.dataTransfer.files);
        }}
      >
        <span className="pointer-events-none">
          {reading
            ? zh
              ? "正在读取文件"
              : "Reading file"
            : dragging
              ? zh
                ? "松开以读取文件"
                : "Drop to read the file"
              : zh
                ? "选择或拖入 JSON 文件（最大 1 MB）"
                : "Choose or drop a JSON file (up to 1 MB)"}
        </span>
        <code className="pointer-events-none break-all text-muted-foreground">
          {zh
            ? '[["姓名","邮箱"],["李明","li@example.com"]]'
            : '[["Name","Email"],["Ada","ada@example.com"]]'}
        </code>
        <input
          type="file"
          className="sr-only"
          accept=".json,application/json"
          aria-label={zh ? "选择联系人文件" : "Choose contacts file"}
          aria-disabled={reading}
          onClick={(event) => {
            if (reading) event.preventDefault();
          }}
          onChange={(event) => {
            if (event.target.files) void load(event.target.files);
            event.target.value = "";
          }}
        />
      </label>
      {error ? (
        <div>
          <p role="alert" className="mb-2 text-copy-13 text-danger">
            {error}
          </p>
          <Button size="small" type="secondary" onClick={() => setError("")}>
            {zh ? "返回上一次预览" : "Return to previous preview"}
          </Button>
        </div>
      ) : (
        <ImportMapper
          title={zh ? "导入联系人" : "Import contacts"}
          source={source ?? sample}
          fields={fields}
          inert={reading}
          mapping={mapping}
          onMappingChange={(next) => {
            setMapping(next);
            setImported(null);
          }}
          onSubmit={(rows) => setImported(rows.length)}
          previewLimit={4}
        />
      )}
      {imported !== null && (
        <p role="status" data-demo-status className="text-copy-13 text-gray-700">
          {zh
            ? `已导入 ${imported} 行（仅限本次演示）。`
            : `Imported ${imported} ${imported === 1 ? "row" : "rows"} for this demo.`}
        </p>
      )}
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import {
  ImportMapper,
  validateImportMapping,
  buildImportPreview,
  resolveImportRows,
  canSubmitImport,
} from "@hustradio/unitary-ui";
```

Also accepts props defined by: `ComponentProps<"div">`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">source</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportSource</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Parsed columns and records supplied by the caller.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">fields</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportField[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Target fields with id, label and required.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">mapping</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportMapping</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled field-to-column map; null means unmapped.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onMappingChange</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(next) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Receives the full mapping after each change.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onSubmit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(rows) =&gt; void | Promise</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Receives field-keyed rows; omit to hide the action.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">pending</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Disables submit and swaps to the pending label.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">error</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Submission error rendered in an ErrorCard.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">title</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Header label.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">previewLimit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Preview row cap; &lt;= 0 means unlimited.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">5</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">submitLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Submit label override.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">pendingLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Pending label override.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">emptyLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shown when the source has no columns.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Parse the file yourself and pass columns plus records; the component never reads files or fetches.
- Keep mapping controlled so a rejected submit can restore the previous mapping.
- Treat required, duplicate and out-of-range as separate issues; each one blocks submission.
- Show only the mapped fields in the preview so reviewers see exactly what will be imported.
