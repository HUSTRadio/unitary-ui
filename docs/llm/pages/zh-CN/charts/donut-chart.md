# 环形图

> Route: `/charts/donut-chart`

用环形或饼形显示各部分占比，环形中心可显示主指标。

[返回图表](#/charts)

# 环形图

donut-chart

用环形或饼形显示各部分占比，环形中心可显示主指标。

## 何时使用

- 占比结构 ≤5 段。
- 中心主指标无需悬停即可读。

## 何时不应使用

- 精确数值比较——柱状图或条形列表更易读。
- 扇区很多——合并为「其他」或改用 BarList。

## 示例

### 默认环形

四城访客占比带中心合计。

### 饼形

variant="pie" 去除中心留白。

## 无障碍

- 提示框显示扇区数值。图表没有内置图例，建议在图旁列出各项名称和数值，方便键盘和读屏用户查阅。

## 受控行为

不适用: 展示型组件。

## 响应式行为

- 固定 h-40 w-40 方形容器，横向排列时注意留白。

## 主题行为

- 提示卡片使用语义 token，扇区颜色来自固定调色板。

## 实时示例

- 纽约95,574
- 伦敦53,925
- 多伦多40,751
- 巴黎32,457

```tsx
import { cn, DonutChart, getColorClassName, useI18n } from "@hustradio/unitary-ui";

const cities = [
  { name: "New York", nameZh: "纽约", value: 95574 },
  { name: "London", nameZh: "伦敦", value: 53925 },
  { name: "Toronto", nameZh: "多伦多", value: 40751 },
  { name: "Paris", nameZh: "巴黎", value: 32457 },
];

export function DonutChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const cityData = cities.map(({ name, nameZh, value }) => ({
    name: zh ? nameZh : name,
    value,
  }));
  const colors = ["blue", "cyan", "violet", "amber"] as const;
  const number = new Intl.NumberFormat(locale);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DonutChart
        showLabel
        data={cityData}
        category="name"
        value="value"
        colors={[...colors]}
        valueFormatter={number.format}
      />
      <ul className="space-y-1 text-copy-13" aria-label={zh ? "各城市访客数" : "Visitors by city"}>
        {cityData.map(({ name, value }, i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 rounded-full", getColorClassName(colors[i], "bg"))}
            />
            {name}
            <span className="ml-auto tabular-nums">{number.format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## 饼形

- 纽约95,574
- 伦敦53,925
- 多伦多40,751
- 巴黎32,457

```tsx
import { cn, DonutChart, getColorClassName, useI18n } from "@hustradio/unitary-ui";

const cities = [
  { name: "New York", nameZh: "纽约", value: 95574 },
  { name: "London", nameZh: "伦敦", value: 53925 },
  { name: "Toronto", nameZh: "多伦多", value: 40751 },
  { name: "Paris", nameZh: "巴黎", value: 32457 },
];

export function DonutChartPie7E3C1B6DExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const cityData = cities.map(({ name, nameZh, value }) => ({
    name: zh ? nameZh : name,
    value,
  }));
  const colors = ["blue", "cyan", "violet", "amber"] as const;
  const number = new Intl.NumberFormat(locale);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DonutChart
        variant="pie"
        data={cityData}
        category="name"
        value="value"
        colors={[...colors]}
        valueFormatter={number.format}
      />
      <ul className="space-y-1 text-copy-13" aria-label={zh ? "各城市访客数" : "Visitors by city"}>
        {cityData.map(({ name, value }, i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 rounded-full", getColorClassName(colors[i], "bg"))}
            />
            {name}
            <span className="ml-auto tabular-nums">{number.format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { DonutChart } from "@hustradio/unitary-ui";
```

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">any[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">数据记录；每条一个扇区。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">category</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">扇区标签所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">value</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">扇区大小所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">variant</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"donut" | "pie"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">环形或完整饼形渲染。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"donut"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">格式化提示数值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: DonutChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">点击扇区时返回所选数据，取消选择时返回 null。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">在环形图中心显示格式化后的合计值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">label</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">开启 showLabel 后，用此文本替代合计值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">替换内置提示卡片。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 扇区控制在 5 个以内，其余合并为「其他」。
- 开启 showLabel 可在环形图中心显示合计值。设置 label 可改为显示自定义文本。
- 仅在不需要中心指标时使用 variant="pie"。
