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
