# 柱状图

> Route: `/charts/bar-chart`

用柱形比较不同类别的数值，支持堆叠、百分比和横向布局。

[返回图表](#/charts)

# 柱状图

bar-chart

用柱形比较不同类别的数值，支持堆叠、百分比和横向布局。

## 何时使用

- 跨类目比较离散数值。
- 表达份额（percent）或构成（stacked）。
- 类目标签较长时使用垂直布局。

## 何时不应使用

- 连续时间趋势——用面积图或折线图。
- 占比只有两三段且空间紧张——用 CategoryBar。

## 示例

### 默认柱状图

分组双系列，valueFormatter 输出货币。

### 堆叠柱状

type="stacked" 表达平台构成。

### 垂直布局

layout="vertical" 适配长类目标签。

## 无障碍

- 传入 onValueChange 后，按 Tab 聚焦图例按钮，再按 Enter 或空格键选中系列。选中项带下划线，按钮的 aria-pressed 为 true。再次按键可取消选择。图例可滚动时，按左右方向键在系列之间移动焦点。
- 图例用于选择整个系列。需要逐项读取柱形数值时，请在图旁提供数据表。

## 受控行为

不适用: 图表在内部管理高亮状态。onValueChange 返回用户选中的内容，取消选择时返回 null。

## 响应式行为

- 宽度自适应；类目过多时建议减少类目或开启 startEndOnly。

## 主题行为

- 网格、坐标轴与提示卡片走语义 token，明暗主题自动适配。
- 提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。

## 实时示例

1.  销售额
2.  利润

```tsx
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2605],
  [4305, 2410],
  [5230, 3215],
  [5490, 3460],
  [6102, 3922],
  [6204, 4015],
];

export function BarChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "利润"] : ["Sales", "Profit"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <BarChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={
        new Intl.NumberFormat(locale, {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format
      }
    />
  );
}
```

## 堆叠布局

1.  桌面端
2.  移动端
3.  嵌入式

```tsx
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const sample = [
  [1243, 954, 312],
  [1101, 1001, 367],
  [1452, 1213, 420],
  [1390, 1345, 452],
  [1612, 1490, 511],
  [1705, 1621, 598],
];

export function BarChartStacked6B2E8D3AExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["桌面端", "移动端", "嵌入式"] : ["Desktop", "Mobile", "Embedded"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
    [categories[2]]: row[2],
  }));
  return (
    <BarChart
      className="h-72"
      data={chartData}
      index="month"
      categories={categories}
      type="stacked"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
```

## 垂直

1.  访问量

```tsx
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const verticalData = [
  { browser: "Chrome", visits: 4245 },
  { browser: "Safari", visits: 2100 },
  { browser: "Firefox", visits: 1301 },
  { browser: "Edge", visits: 876 },
];

export function BarChartVertical9F0A3C5EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <BarChart
      className="h-64"
      data={verticalData.map(({ browser, visits }) => ({
        browser,
        [zh ? "访问量" : "Visits"]: visits,
      }))}
      index="browser"
      categories={[zh ? "访问量" : "Visits"]}
      layout="vertical"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { BarChart } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">数据记录；每个索引值一条。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">类目轴所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">渲染为柱系列的字段名。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default" | "stacked" | "percent"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">柱状组合模式。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">layout</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"horizontal" | "vertical"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">柱状方向。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"horizontal"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">系列取色顺序。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">格式化坐标轴与提示数值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: BarChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">回报柱 / 图例交互。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">替换内置提示卡片。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 柱状图适合跨类目比较；类目标签较长时改用 layout="vertical"。
- 限制每个系列的类目数量，保证窄容器中柱体仍可读。
- 用 type="percent" 表达份额而非绝对值。
