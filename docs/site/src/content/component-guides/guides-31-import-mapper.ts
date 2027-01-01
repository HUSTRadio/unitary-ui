import type { ComponentGuide } from "../component-guide-schema";

const IMPORT_MAPPER_ZH: ComponentGuide = {
  slug: "import-mapper",
  locale: "zh-CN",
  summary:
    "把已解析的源列映射到目标字段，校验映射并预览行，然后再提交；组件本身不读文件、不解析 CSV、不发请求。",
  whenToUse: [
    "用户已经选定文件、调用方也已解析出表头与行，接下来只需决定「哪一列对应哪个字段」。",
    "需要在提交前让用户确认实际会被导入的内容。",
    "必填字段与重复映射需要逐字段提示，而不是等到提交后才知道。",
  ],
  whenNotToUse: [
    "如果还没有表头和数据行，先在页面中读取并解析文件。",
    "只是展示一个普通表单，用 Field 组合即可。",
    "需要在预览中直接编辑单元格或粘贴修正时，由调用方另行组合 DataTable；ImportMapper 的预览只展示映射结果。",
  ],
  examples: [
    {
      id: "import-mapper-mapping",
      kind: "stateful",
      title: "映射、校验与预览",
      description:
        "用示例数据试填，或选择、拖入一个不超过 1 MB 的 .json 文件。示例页面读取由字符串数组组成的表格。首行至少有两个非空且不重复的列名，后面至少有一行数据，每行列数相同。为每个必填字段选择不同的列，核对预览后提交。",
      demoKey: "mapping",
      showDescriptionInDemo: true,
    },
  ],
  accessibility: {
    status: "covered",
    content: [
      "按 Tab 依次聚焦字段，用方向键选择源列，按 Enter 确认。每个下拉框通过 aria-labelledby 关联字段名，必填项带有 aria-required。",
      "映射有误时，aria-invalid 标记对应的下拉框，aria-describedby 关联具体错误。更正映射后，两项标记随错误一起移除。",
      "状态区列出需要检查的字段。映射有效且有数据可导入时，状态区会提示可以导入。",
    ],
  },
  controlledBehavior: {
    status: "covered",
    content: [
      "source 与 mapping 都是受控输入：组件不读文件、不解析 CSV、不发请求，也不缓存映射。",
      "校验是纯函数：必填缺失、重复映射、列越界三类问题逐字段给出一条，任意一条都阻止提交。",
      "预览只显示已映射字段，行数受 previewLimit 控制；total 始终是源记录总数。",
      "提交时把 resolveImportRows 的结果交给 onSubmit；pending 期间禁用提交，error 用 ErrorCard 呈现。",
    ],
  },
  responsiveBehavior: {
    status: "covered",
    content: [
      "根容器 w-full min-w-0，字段行按列堆叠，窄屏不挤压下拉框。",
      "预览复用 DataTable，宽度随容器收缩，列数等于已映射字段数。",
    ],
  },
  themeBehavior: {
    status: "covered",
    content: [
      "字段标签与错误文案使用既有 gray/error 语义色，下拉框复用 Select 的主题行为。",
      "预览表沿用 DataTable 的 colorScheme=\"striped\"，两档主题下都由语义 token 驱动。",
    ],
  },
};

const IMPORT_MAPPER_EN: ComponentGuide = {
  slug: "import-mapper",
  locale: "en-US",
  summary:
    "Map parsed source columns onto target fields, validate the mapping and preview rows before submitting; the component never reads files, parses CSV or fetches.",
  whenToUse: [
    "The user already picked a file and the caller has parsed columns and records; the only decision left is which column feeds which field.",
    "The user should confirm exactly what will be imported before committing.",
    "Required fields and duplicate columns need per-field feedback instead of a submit-time surprise.",
  ],
  whenNotToUse: [
    "If you have no headers or data rows yet, read and parse the file in your application first.",
    "You only need a plain form: compose Field directly.",
    "For cell editing or paste correction in a preview, compose DataTable separately; ImportMapper's preview only displays mapped results.",
  ],
  examples: [
    {
      id: "import-mapper-mapping",
      kind: "stateful",
      title: "Mapping, validation and preview",
      description:
        "Try the sample data or choose or drop a .json file up to 1 MB. The example page reads an array of string arrays. Include at least two unique, nonempty headers in the first row and at least one data row. Keep the same number of columns in every row. Map each required field to a different column and check the preview before submitting.",
      demoKey: "mapping",
      showDescriptionInDemo: true,
    },
  ],
  accessibility: {
    status: "covered",
    content: [
      "Tab to each field, use the arrow keys to choose a source column and press Enter to confirm. Each combobox references its field name through aria-labelledby. Required fields have aria-required.",
      "An invalid mapping sets aria-invalid on the affected combobox and links its error message through aria-describedby. Correcting the mapping removes both attributes and the error.",
      "The status message lists the fields to check. It announces when the mapping is valid and there are data rows to import.",
    ],
  },
  controlledBehavior: {
    status: "covered",
    content: [
      "source and mapping are both controlled inputs: the component never reads files, parses CSV, fetches or caches the mapping.",
      "Validation is pure: missing required, duplicate column and out-of-range column produce one issue per field, and any issue blocks submission.",
      "The preview shows only mapped fields and caps rows by previewLimit, while total always reports the source record count.",
      "Submitting hands resolveImportRows output to onSubmit; pending disables the action and error renders in an ErrorCard.",
    ],
  },
  responsiveBehavior: {
    status: "covered",
    content: [
      "The root uses w-full min-w-0 and field rows stack, so narrow widths never squeeze the select.",
      "The preview reuses DataTable, shrinking with its container and showing one column per mapped field.",
    ],
  },
  themeBehavior: {
    status: "covered",
    content: [
      "Field labels and error copy use the existing gray and error semantic colors, and the select keeps Select's theme behaviour.",
      "The preview table uses DataTable's striped scheme, driven by semantic tokens in both themes.",
    ],
  },
};

export const IMPORT_MAPPER_GUIDES_ZH: Record<string, ComponentGuide> = {
  "import-mapper": IMPORT_MAPPER_ZH,
};
export const IMPORT_MAPPER_GUIDES_EN: Record<string, ComponentGuide> = {
  "import-mapper": IMPORT_MAPPER_EN,
};
