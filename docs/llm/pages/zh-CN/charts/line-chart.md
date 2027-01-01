# 折线图

> Route: `/charts/line-chart`

用折线比较连续趋势，支持坐标轴标题和自定义提示。

[返回图表](#/charts)

# 折线图

line-chart

用折线比较连续趋势，支持坐标轴标题和自定义提示。

## 何时使用

- 连续趋势且不希望面积填充带来量感干扰。
- 需要标注坐标轴语义（xAxisLabel / yAxisLabel）。

## 何时不应使用

- 强调构成或总量——用面积图。
- 类目比较——用柱状图。

## 示例

### 默认折线

比较两座城市的月降水量，单位为毫米。

### 自定义提示

customTooltip 输出自定义样式的数值卡。

## 无障碍

- 传入 onValueChange 后，按 Tab 聚焦图例按钮，再按 Enter 或空格键选中系列。选中项带下划线，按钮的 aria-pressed 为 true。再次按键可取消选择。图例可滚动时，按左右方向键在系列之间移动焦点。
- 用 valueFormatter 给坐标轴和提示框中的数值加上单位。

## 受控行为

不适用: 图表在内部管理高亮状态。onValueChange 返回用户选中的内容，取消选择时返回 null。

## 响应式行为

- 宽度自适应父容器；容器需显式高度。

## 主题行为

- 坐标轴、网格与提示卡片使用语义 token。
- 提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。

## 实时示例

1.  甲市
2.  乙市

```tsx
import { useI18n, LineChart } from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

export function LineChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["甲市", "乙市"] : ["City A", "City B"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <LineChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={(value) => `${value.toLocaleString(locale, { minimumFractionDigits: 1 })} mm`}
      xAxisLabel={zh ? "月份" : "Month"}
      yAxisLabel={zh ? "降水量" : "Rainfall"}
    />
  );
}
```

## 自定义提示

1.  甲市
2.  乙市

```tsx
import {
  cn,
  getColorClassName,
  useI18n,
  LineChart,
  type LineChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      {payload.map((item) => (
        <p key={item.category} className="mt-1 flex items-center gap-2 text-muted-foreground">
          <span
            className={cn("size-2 rounded-xs", getColorClassName(item.color, "bg"))}
            aria-hidden="true"
          />
          {item.category}:{" "}
          <span className="font-medium text-foreground tabular-nums">
            {item.value?.toLocaleString(locale, { minimumFractionDigits: 1 })} mm
          </span>
        </p>
      ))}
    </div>
  );
}

export function LineChartCustomTooltip4D7B2E8AExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["甲市", "乙市"] : ["City A", "City B"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <LineChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={(value) => `${value.toLocaleString(locale)} mm`}
      customTooltip={CustomTooltip}
    />
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { LineChart } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">数据记录；每个索引值一条。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">x 轴所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">渲染为折线的字段名。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">connectNulls</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">跨接系列中的缺失值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">xAxisLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">可选的 x 轴标题。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">yAxisLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">可选的 y 轴标题。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">格式化坐标轴与提示数值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: LineChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">回报数据点 / 图例交互。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">替换内置提示卡片。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 趋势连续但不需要面积填充时使用折线图，避免面积图带来的视觉噪音。
- 当索引值本身不足以说明维度时，补充 xAxisLabel / yAxisLabel。
- 系列数量控制在 2-4 条；更多时考虑分面或表格。
