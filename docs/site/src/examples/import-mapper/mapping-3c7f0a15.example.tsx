import { useState } from "react";
import {
  Button, ImportMapper, useI18n,
  type ImportField, type ImportMapping, type ImportSource,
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
  if (!Array.isArray(rows) || rows.length < 2 || !Array.isArray(rows[0]) || rows[0].length < 2 ||
      !rows.every(row => Array.isArray(row) && row.length === rows[0].length &&
        row.every(cell => typeof cell === "string"))) {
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
  const sample = { columns: zh ? ["全名", "电子邮箱", "批次"] : ["Full name", "Mail", "Batch"], records };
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
      setError(zh
        ? "请提供至少两列和一行数据。列名须非空且唯一，每行的字符串数量须与列数相同。"
        : "Use at least two unique, nonempty headers and one data row. Each row must have one string per column.");
    } finally {
      setReading(false);
    }
  }

  return (
    <div className="flex w-full min-w-0 max-w-xl flex-col gap-4">
      <label
        className={`flex cursor-pointer flex-col gap-1 rounded-md border border-dashed p-4 text-copy-13 focus-within:ring-2 ${dragging ? "border-foreground bg-gray-alpha-200" : "border-border"}`}
        onDragOver={event => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={event => {
          event.preventDefault();
          setDragging(false);
          void load(event.dataTransfer.files);
        }}
      >
        <span className="pointer-events-none">
          {reading ? (zh ? "正在读取文件" : "Reading file")
            : dragging ? (zh ? "松开以读取文件" : "Drop to read the file")
            : (zh ? "选择或拖入 JSON 文件（最大 1 MB）" : "Choose or drop a JSON file (up to 1 MB)")}
        </span>
        <code className="pointer-events-none break-all text-muted-foreground">
          {zh ? '[["姓名","邮箱"],["李明","li@example.com"]]' : '[["Name","Email"],["Ada","ada@example.com"]]'}
        </code>
        <input
          type="file"
          className="sr-only"
          accept=".json,application/json"
          aria-label={zh ? "选择联系人文件" : "Choose contacts file"}
          aria-disabled={reading}
          onClick={event => { if (reading) event.preventDefault(); }}
          onChange={event => {
            if (event.target.files) void load(event.target.files);
            event.target.value = "";
          }}
        />
      </label>
      {error ? (
        <div>
          <p role="alert" className="mb-2 text-copy-13 text-danger">{error}</p>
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
          onMappingChange={next => { setMapping(next); setImported(null); }}
          onSubmit={rows => setImported(rows.length)}
          previewLimit={4}
        />
      )}
      {imported !== null && (
        <p role="status" data-demo-status className="text-copy-13 text-gray-700">
          {zh ? `已导入 ${imported} 行（仅限本次演示）。`
            : `Imported ${imported} ${imported === 1 ? "row" : "rows"} for this demo.`}
        </p>
      )}
    </div>
  );
}
