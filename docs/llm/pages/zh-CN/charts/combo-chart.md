# 组合图

> Route: `/charts/combo-chart`

在同一图中组合柱形和折线，可用双轴表示不同量纲。

[返回图表](#/charts)

# 组合图

combo-chart

在同一图中组合柱形和折线，可用双轴表示不同量纲。

## 何时使用

- 两个相关指标共享同一类目轴（如收入与利润率）。
- 两系列数值范围不可比时开启 enableBiaxial。

## 何时不应使用

- 指标多于两条主线——拆成多图或用图卡组合。
- 只需要单一图表形态——直接用 BarChart / LineChart。

## 示例

### 默认组合

柱（收入）+ 线（成本）共轴。

### 双轴

enableBiaxial 让金额与百分比共存。

## 无障碍

- 传入 onValueChange 后，按 Tab 聚焦图例按钮，再按 Enter 或空格键选中系列。选中项带下划线，按钮的 aria-pressed 为 true。再次按键可取消选择。图例可滚动时，按左右方向键在系列之间移动焦点。
- 图例中的方块代表柱形，短线代表折线。

## 受控行为

不适用: 图表在内部管理高亮状态。onValueChange 返回用户选中的内容，取消选择时返回 null。

## 响应式行为

- 宽度自适应；双轴时右轴标签占位，注意窄屏留白。

## 主题行为

- 网格、轴与提示卡片走语义 token。
- 提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。

## 实时示例

1.  营收
2.  运营成本

```tsx
import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2205],
  [4305, 2310],
  [5230, 2144],
  [5490, 2360],
  [6102, 2278],
  [6204, 2465],
];

export function ComboChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "运营成本"] : ["Revenue", "Operating costs"];
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <ComboChart
      data={chartData}
      index="month"
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["amber"],
        valueFormatter: currency.format,
      }}
    />
  );
}
```

## 双轴

1.  营收
2.  利润率

```tsx
import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 0.18],
  [4305, 0.16],
  [5230, 0.21],
  [5490, 0.24],
  [6102, 0.26],
  [6204, 0.25],
];

export function ComboChartBiaxial2A9F5C3EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "利润率"] : ["Revenue", "Margin"];
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <ComboChart
      data={chartData}
      index="month"
      enableBiaxial
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["emerald"],
        valueFormatter: new Intl.NumberFormat(locale, { style: "percent" }).format,
      }}
    />
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { ComboChart } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">数据记录；每个索引值一条。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">类目轴所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">barSeries</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChartSeries &amp; { type?: "default" | "stacked" }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">柱系列配置（categories、colors、valueFormatter、轴）。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">lineSeries</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChartSeries &amp; { connectNulls?: boolean }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">折线系列配置。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">enableBiaxial</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">将折线系列渲染到第二 y 轴。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: ComboChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">回报柱 / 数据点 / 图例交互。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">替换内置提示卡片。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 两个相关指标（如收入与利润率）共享同一类目轴时使用组合图。
- 两个系列数值范围不可比时开启 enableBiaxial。
- 为两个系列显式配色，保证图例与提示可区分。
