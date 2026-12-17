# Workflows

> Route: `/patterns/workflows`

# Workflows

Try the four patterns and expand the code to copy each example. Data stays on this page and resets on reload.

## Member form

Accept the terms and submit the empty form. Follow the prompts to enter a name and email.

```tsx
import { useState } from "react";
import {
  Button,
  Checkbox,
  Input,
  Select,
  SelectItem,
  Textarea,
  Toggle,
  useI18n,
} from "@hustradio/unitary-ui";

export function FormExample() {
  const zh = useI18n().locale === "zh-CN";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameError = name.trim() === "";
  const emailError = !/^\S+@\S+\.\S+$/.test(email);

  return (
    <form
      className="mx-auto max-w-xl space-y-4"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        if (!terms || submitting) return;
        setSubmitted(true);
        if (nameError || emailError) return;
        setSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setSubmitting(false);
      }}
      onReset={() => {
        setName("");
        setEmail("");
        setDepartment("");
        setNotify(true);
        setTerms(false);
        setSubmitted(false);
      }}
    >
      <Input
        label={zh ? "姓名（必填）" : "Name (required)"}
        placeholder={zh ? "输入姓名" : "Enter a name"}
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={submitted && nameError ? (zh ? "姓名为必填项。" : "Enter a name.") : undefined}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          type="email"
          label={zh ? "邮箱（必填）" : "Email (required)"}
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={
            submitted && emailError ? (zh ? "邮箱格式不正确。" : "Enter a valid email.") : undefined
          }
        />
        <Input type="tel" label={zh ? "电话" : "Phone"} placeholder="+86 138-0000-0000" />
      </div>
      <Select
        label={zh ? "部门" : "Department"}
        value={department}
        onValueChange={setDepartment}
        placeholder={zh ? "选择部门" : "Select a department"}
      >
        <SelectItem value="admin">{zh ? "行政组" : "Administration"}</SelectItem>
        <SelectItem value="tech">{zh ? "技术组" : "Engineering"}</SelectItem>
        <SelectItem value="activity">{zh ? "活动组" : "Events"}</SelectItem>
        <SelectItem value="media">{zh ? "宣传组" : "Media"}</SelectItem>
      </Select>
      <Textarea
        label={zh ? "备注" : "Notes"}
        placeholder={zh ? "补充说明（可选）" : "Additional details (optional)"}
      />
      <div className="flex items-center justify-between gap-2">
        <span>{zh ? "邮件通知" : "Email notifications"}</span>
        <Toggle
          checked={notify}
          onChange={() => setNotify(!notify)}
          aria-label={zh ? "邮件通知" : "Email notifications"}
        />
      </div>
      <Checkbox checked={terms} onChange={() => setTerms(!terms)}>
        {zh ? "我已阅读并同意相关条款。" : "I have read and accept the terms."}
      </Checkbox>
      <div className="flex flex-wrap items-center gap-3">
        <Button typeName="submit" loading={submitting} disabled={!terms}>
          {zh ? "提交成员信息" : "Submit member details"}
        </Button>
        <Button typeName="reset" type="tertiary" disabled={submitting}>
          {zh ? "重置表单" : "Reset form"}
        </Button>
      </div>
    </form>
  );
}
```

## Asset table

Select the ThinkPad and search for SIGLENT. Select all affects only visible rows. Clear the search to see the ThinkPad still selected.

0 selected

<table class="w-full caption-bottom border-collapse text-copy-14 text-muted-foreground"><thead class="[&amp;_tr]:border-b [&amp;_tr]:border-gray-alpha-400" data-header-row=""><tr class="transition-colors data-[state=selected]:bg-gray-100"><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle w-10"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Asset</th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Category</th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Status</th><th scope="col" class="h-9 whitespace-nowrap px-2 text-copy-14 font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Actions</th></tr></thead><tbody class="[&amp;_td:first-child]:rounded-l-sm [&amp;_td:last-child]:rounded-r-sm"><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">ThinkPad X1 Carbon</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Office</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="blue" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-blue-900 text-white dark:bg-blue-800">On loan</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">SIGLENT SDS1104X-E</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Lab</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="green" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-badge-green text-badge-green-foreground">Available</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">RF Explorer 6G Combo</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Lab</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="green" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-badge-green text-badge-green-foreground">Available</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Motorola DP4801e</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Radio</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="amber" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-amber-500 text-black dark:bg-amber-700">In repair</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Dell U2723QE</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Office</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="blue" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-blue-900 text-white dark:bg-blue-800">On loan</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr><tr class="transition-colors data-[state=selected]:bg-gray-100"><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span class="relative inline-flex shrink-0 items-center justify-center"><span aria-hidden="true" class="relative block rounded-sm border border-gray-700 bg-background-100 transition-colors duration-(--uni-duration-base) peer-checked:border-foreground peer-checked:bg-foreground peer-indeterminate:border-foreground peer-indeterminate:bg-foreground peer-focus:shadow-[var(--focus-ring-outline)] peer-hover:enabled:peer-not-checked:peer-not-indeterminate:bg-gray-200 peer-disabled:cursor-not-allowed peer-disabled:border-gray-500 peer-disabled:bg-gray-100 peer-disabled:peer-checked:border-gray-600 peer-disabled:peer-checked:bg-gray-600 peer-disabled:peer-indeterminate:border-gray-600 peer-disabled:peer-indeterminate:bg-gray-600 size-4"></span></span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">KC901S+</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle">Lab</td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"><span data-slot="badge" data-variant="green" data-shape="pill" class="inline-flex shrink-0 items-center justify-center whitespace-nowrap pt-[calc(2px+var(--uni-ink-shift))] pb-[calc(2px-var(--uni-ink-shift))] font-medium capitalize tabular-nums tracking-normal **:data-[slot=icon]:block **:data-[slot=icon]:shrink-0 rounded-full h-6 gap-1.25 px-3 text-[12px]/[24px] **:data-[slot=icon]:size-3.5 **:data-[slot=icon]:-ml-1 **:data-[slot=icon]:data-[glyph=circular]:-ml-1.75 **:data-[slot=icon]:has-[[data-glyph=circular]]:-ml-1.75 has-[[data-glyph=circular]]:pr-2.5 bg-badge-green text-badge-green-foreground">Available</span></td><td class="whitespace-nowrap px-2 py-2.5 text-muted-foreground [&amp;:has([role=checkbox])]:pr-0 text-left align-middle"></td></tr></tbody></table>

```tsx
import { useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  SearchInput,
  Select,
  SelectItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRow,
  useI18n,
} from "@hustradio/unitary-ui";

const assets = [
  { id: "NB-2024-0012", name: "ThinkPad X1 Carbon", category: "office", status: "borrowed" },
  { id: "FA-OSC-0007", name: "SIGLENT SDS1104X-E", category: "lab", status: "available" },
  { id: "FA-RF-0012", name: "RF Explorer 6G Combo", category: "lab", status: "available" },
  { id: "RAD-0009", name: "Motorola DP4801e", category: "radio", status: "maintenance" },
  { id: "FA-DIS-0003", name: "Dell U2723QE", category: "office", status: "borrowed" },
  { id: "FA-RF-0021", name: "KC901S+", category: "lab", status: "available" },
] as const;

export function DataTableExample() {
  const zh = useI18n().locale === "zh-CN";
  const categories = {
    office: zh ? "办公设备" : "Office",
    lab: zh ? "仪器设备" : "Lab",
    radio: zh ? "通信设备" : "Radio",
  };
  const statuses = {
    available: { label: zh ? "可借" : "Available", variant: "green" },
    borrowed: { label: zh ? "借出中" : "On loan", variant: "blue" },
    maintenance: { label: zh ? "维修中" : "In repair", variant: "amber" },
  } as const;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState("");
  const rows = assets.filter(
    ({ name, id, status, category }) =>
      (filter === "all" || status === filter) &&
      [name, id, categories[category]].some((value) =>
        value.toLowerCase().includes(query.trim().toLowerCase()),
      ),
  );
  const visible = rows.map((row) => row.id);
  const count = visible.filter((id) => selected.includes(id)).length;
  const allChecked = visible.length > 0 && count === visible.length;

  function toggle(ids: readonly string[], checked: boolean) {
    setSelected((previous) =>
      checked ? previous.filter((id) => !ids.includes(id)) : [...new Set([...previous, ...ids])],
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          layout={{ width: "min(100%, 16rem)" }}
          placeholder={zh ? "搜索名称、编号、类别" : "Search name, ID or category"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={zh ? "搜索资产" : "Search assets"}
        />
        <Select
          layout={{ width: 128 }}
          value={filter}
          onValueChange={setFilter}
          aria-label={zh ? "按状态筛选" : "Filter by status"}
        >
          <SelectItem value="all">{zh ? "全部" : "All"}</SelectItem>
          {Object.entries(statuses).map(([key, { label }]) => (
            <SelectItem key={key} value={key}>
              {label}
            </SelectItem>
          ))}
        </Select>
        <span className="text-copy-14 text-muted-foreground" role="status">
          {zh ? `已选择 ${selected.length} 项` : `${selected.length} selected`}
        </span>
      </div>
      <TableRoot>
        <Table headerRow>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  size="sm"
                  aria-label={zh ? "全选" : "Select all"}
                  disabled={!visible.length}
                  checked={allChecked}
                  indeterminate={count > 0 && !allChecked}
                  onChange={() => toggle(visible, allChecked)}
                />
              </TableHead>
              <TableHead>{zh ? "资产" : "Asset"}</TableHead>
              <TableHead>{zh ? "类别" : "Category"}</TableHead>
              <TableHead>{zh ? "状态" : "Status"}</TableHead>
              <TableHead>{zh ? "操作" : "Actions"}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map(({ id, name, category, status }) => {
              const checked = selected.includes(id);
              return (
                <TableRow key={id} data-state={checked ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox
                      size="sm"
                      aria-label={`${zh ? "选择" : "Select"} ${name}`}
                      checked={checked}
                      onChange={() => toggle([id], checked)}
                    />
                  </TableCell>
                  <TableCell>
                    {name}
                    {detail === id && <div className="font-mono text-copy-13">{id}</div>}
                  </TableCell>
                  <TableCell>{categories[category]}</TableCell>
                  <TableCell>
                    <Badge variant={statuses[status].variant}>{statuses[status].label}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      typeName="button"
                      type="tertiary"
                      size="small"
                      aria-label={`${zh ? "查看" : "View"} ${name}`}
                      aria-expanded={detail === id}
                      onClick={() => setDetail(detail === id ? "" : id)}
                    >
                      {zh ? "查看资产" : "View asset"}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {!rows.length && (
              <TableRow>
                <TableCell colSpan={5}>{zh ? "没有匹配的资产" : "No matching assets"}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableRoot>
    </div>
  );
}
```

## Loan approvals

Filter requests by status. Simulate approval and check the steps and request counts.

### REQ-0081 · ThinkPad X1 Carbon

1.  Submit request
2.  Department approval
3.  Admin confirmation
4.  Issue equipment

- ThinkPad X1 Carbon

  REQ-0081

  Pending

```tsx
import { useState } from "react";
import { Badge, Button, StepPoint, Tabs, useI18n } from "@hustradio/unitary-ui";

export function WorkflowExample() {
  const zh = useI18n().locale === "zh-CN";
  const [tab, setTab] = useState("pending");
  const [approved, setApproved] = useState(false);
  const requests = [
    { id: "REQ-0081", title: "ThinkPad X1 Carbon", status: approved ? "approved" : "pending" },
    { id: "REQ-0080", title: "SIGLENT SDS1104X-E", status: "approved" },
    { id: "REQ-0079", title: "Motorola DP4801e", status: "rejected" },
    { id: "REQ-0078", title: "KC901S+", status: "approved" },
  ] as const;
  const statuses = {
    pending: { title: zh ? "待审批" : "Pending", variant: "amber" },
    approved: { title: zh ? "已通过" : "Approved", variant: "green" },
    rejected: { title: zh ? "已驳回" : "Rejected", variant: "red" },
  } as const;

  function setApproval(value: boolean) {
    setApproved(value);
    setTab(value ? "approved" : "pending");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="material-base p-4">
        <h3 className="text-label-16">REQ-0081 · ThinkPad X1 Carbon</h3>
        <ol className="my-3">
          <StepPoint status="done">{zh ? "提交申请" : "Submit request"}</StepPoint>
          <StepPoint status={approved ? "done" : "active"}>
            {zh ? "部门审批" : "Department approval"}
          </StepPoint>
          <StepPoint status={approved ? "done" : "idle"}>
            {zh ? "管理员确认" : "Admin confirmation"}
          </StepPoint>
          <StepPoint status={approved ? "done" : "idle"}>
            {zh ? "完成出借" : "Issue equipment"}
          </StepPoint>
        </ol>
        <div className="flex flex-wrap gap-2">
          <Button
            typeName="button"
            size="small"
            disabled={approved}
            onClick={() => setApproval(true)}
          >
            {zh ? "模拟全部通过" : "Simulate approval"}
          </Button>
          <Button typeName="button" size="small" type="tertiary" onClick={() => setApproval(false)}>
            {zh ? "重置流程" : "Reset workflow"}
          </Button>
        </div>
      </div>
      <div className="min-w-0 space-y-2">
        <Tabs
          tabs={Object.entries(statuses).map(([value, { title }]) => ({
            value,
            title: `${title} (${requests.filter((req) => req.status === value).length})`,
          }))}
          selected={tab}
          setSelected={setTab}
          ariaLabel={zh ? "审批状态" : "Approval status"}
        />
        <ul className="divide-y divide-border">
          {requests
            .filter((req) => req.status === tab)
            .map((req) => (
              <li key={req.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-label-14">{req.title}</p>
                  <p className="text-copy-13 text-muted-foreground">{req.id}</p>
                </div>
                <Badge variant={statuses[req.status].variant}>{statuses[req.status].title}</Badge>
              </li>
            ))}
        </ul>
        {!requests.some((req) => req.status === tab) && (
          <p>{zh ? "没有待审批的申请" : "No pending requests"}</p>
        )}
      </div>
    </div>
  );
}
```

## Preferences

Edit notifications and the organization name, then try saving and restoring defaults. The language selection applies only to this example.

Email notifications

Receive approval decisions by email

Desktop notifications

Notify me about new tasks

Weekly digest

Receive an asset report every Monday

Interface language

Organization name

```tsx
import { useState } from "react";
import { Button, Input, Select, SelectItem, Toggle, useI18n } from "@hustradio/unitary-ui";

const defaults = {
  email: true,
  push: false,
  weekly: true,
  language: "zh",
  organization: "HUST Radio",
};

export function SettingsExample() {
  const zh = useI18n().locale === "zh-CN";
  const [settings, setSettings] = useState(defaults);
  const [saved, setSaved] = useState(false);
  const notifications = [
    {
      key: "email",
      title: zh ? "邮件通知" : "Email notifications",
      description: zh ? "通过邮件接收审批结果" : "Receive approval decisions by email",
    },
    {
      key: "push",
      title: zh ? "桌面推送" : "Desktop notifications",
      description: zh ? "有新待办时提醒我" : "Notify me about new tasks",
    },
    {
      key: "weekly",
      title: zh ? "每周摘要" : "Weekly digest",
      description: zh ? "每周一接收资产周报" : "Receive an asset report every Monday",
    },
  ] as const;
  function update(values: Partial<typeof defaults>) {
    setSettings((previous) => ({ ...previous, ...values }));
    setSaved(false);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="divide-y divide-border">
        {notifications.map(({ key, title, description }) => (
          <div key={key} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="text-label-14">{title}</p>
              <p className="text-copy-13 text-muted-foreground">{description}</p>
            </div>
            <Toggle
              checked={settings[key]}
              onChange={() => update({ [key]: !settings[key] })}
              aria-label={title}
            />
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label={zh ? "界面语言" : "Interface language"}
          value={settings.language}
          onValueChange={(language) => update({ language })}
        >
          <SelectItem value="zh">简体中文</SelectItem>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="ja">日本語</SelectItem>
        </Select>
        <Input
          label={zh ? "组织名称" : "Organization name"}
          value={settings.organization}
          onChange={(event) => update({ organization: event.target.value })}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button typeName="button" onClick={() => setSaved(true)}>
          {saved ? (zh ? "已保存" : "Saved") : zh ? "保存更改" : "Save changes"}
        </Button>
        <Button typeName="button" type="tertiary" onClick={() => update(defaults)}>
          {zh ? "恢复默认设置" : "Restore defaults"}
        </Button>
      </div>
    </div>
  );
}
```
