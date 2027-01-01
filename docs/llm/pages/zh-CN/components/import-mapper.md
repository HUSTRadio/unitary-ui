# 导入映射器

> Route: `/components/import-mapper`

把已解析的源列映射到目标字段，校验映射并预览行，然后再提交。

[返回组件](#/components)

# 导入映射器

import-mapper

把已解析的源列映射到目标字段，校验映射并预览行，然后再提交。

## 何时使用

- 用户已经选定文件、调用方也已解析出表头与行，接下来只需决定「哪一列对应哪个字段」。
- 需要在提交前让用户确认实际会被导入的内容。
- 必填字段与重复映射需要逐字段提示，而不是等到提交后才知道。

## 何时不应使用

- 如果还没有表头和数据行，先在页面中读取并解析文件。
- 只是展示一个普通表单，用 Field 组合即可。
- 需要在预览中直接编辑单元格或粘贴修正时，由调用方另行组合 DataTable；ImportMapper 的预览只展示映射结果。

## 示例

### 映射、校验与预览

用示例数据试填，或选择、拖入一个不超过 1 MB 的 .json 文件。示例页面读取由字符串数组组成的表格。首行至少有两个非空且不重复的列名，后面至少有一行数据，每行列数相同。为每个必填字段选择不同的列，核对预览后提交。

## 无障碍

- 按 Tab 依次聚焦字段，用方向键选择源列，按 Enter 确认。每个下拉框通过 aria-labelledby 关联字段名，必填项带有 aria-required。
- 映射有误时，aria-invalid 标记对应的下拉框，aria-describedby 关联具体错误。更正映射后，两项标记随错误一起移除。
- 状态区列出需要检查的字段。映射有效且有数据可导入时，状态区会提示可以导入。

## 受控行为

- source 与 mapping 都是受控输入：组件不读文件、不解析 CSV、不发请求，也不缓存映射。
- 校验是纯函数：必填缺失、重复映射、列越界三类问题逐字段给出一条，任意一条都阻止提交。
- 预览只显示已映射字段，行数受 previewLimit 控制；total 始终是源记录总数。
- 提交时把 resolveImportRows 的结果交给 onSubmit；pending 期间禁用提交，error 用 ErrorCard 呈现。

## 响应式行为

- 根容器 w-full min-w-0，字段行按列堆叠，窄屏不挤压下拉框。
- 预览复用 DataTable，宽度随容器收缩，列数等于已映射字段数。

## 主题行为

- 字段标签与错误文案使用既有 gray/error 语义色，下拉框复用 Select 的主题行为。
- 预览表沿用 DataTable 的 colorScheme="striped"，两档主题下都由语义 token 驱动。

## 实时示例

选择或拖入 JSON 文件（最大 1 MB）`[["姓名","邮箱"],["李明","li@example.com"]]`

导入联系人

可以导入

姓名 \*

邮箱 \*

备注

<table class="w-full caption-bottom border-collapse text-copy-14 text-muted-foreground"><caption class="mt-4 text-copy-13 text-muted-foreground">预览 · 6</caption><colgroup class=""><col class=""><col class=""></colgroup><thead class="[&amp;_tr]:border-b [&amp;_tr]:border-gray-alpha-400" data-header-row=""><tr class="transition-colors data-[state=selected]:bg-gray-100"><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">姓名</th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">邮箱</th></tr></thead><tbody class="[&amp;_td:first-child]:rounded-l-sm [&amp;_td:last-child]:rounded-r-sm [&amp;_tr:where(:nth-child(odd))]:bg-background-200"><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="0"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Ada Lovelace</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">ada@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="1"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Grace Hopper</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">grace@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="2"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Alan Turing</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">alan@example.com</td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100" data-row-index="3"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">Barbara Liskov</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle" data-slot="data-table-cell">barbara@example.com</td></tr></tbody></table>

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

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import {
  ImportMapper,
  validateImportMapping,
  buildImportPreview,
  resolveImportRows,
  canSubmitImport,
} from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`ComponentProps<"div">`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">source</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportSource</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">调用方提供的已解析表头与数据行。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">fields</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportField[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">目标字段：id、label、required。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">mapping</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ImportMapping</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">受控的字段到列映射；null 表示未映射。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onMappingChange</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(next) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">映射变化时返回更新后的完整映射。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onSubmit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(rows) =&gt; void | Promise</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">接收按字段解析的行；省略则不渲染操作区。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">pending</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">禁用提交并切换为进行中文案。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">error</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">提交错误，渲染在 ErrorCard 中。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">title</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">标题。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">previewLimit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">预览行数上限；&lt;= 0 表示不限。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">5</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">submitLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">提交按钮文案覆盖。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">pendingLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">进行中文案覆盖。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">emptyLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">源数据没有列时显示。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 文件解析自己做，只把 columns 与 records 传进来；组件不读文件、不发请求。
- 映射保持受控，提交被拒时可以恢复上一版映射。
- 必填缺失、重复映射、列越界是三类独立问题，任意一条都阻止提交。
- 预览只显示已映射字段，让复核的人看到真正会被导入的内容。
