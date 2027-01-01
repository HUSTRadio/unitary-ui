# 面积图

> Route: `/charts/area-chart`

用面积填充显示时间趋势，支持堆叠、百分比和自定义提示。

[返回图表](#/charts)

# 面积图

area-chart

用面积填充显示时间趋势，支持堆叠、百分比和自定义提示。

## 何时使用

- 展示一个或多个序列随时间的趋势，且希望填充增强量感。
- 需要表达总量（stacked）或份额（percent）而非单序列数值。

## 何时不应使用

- 只需要干净的走势对比——用 LineChart。
- 跨类目比较——用 BarChart。

## 示例

### 默认面积图

双系列渐变填充，valueFormatter 统一货币格式。

### 堆叠面积

type="stacked" 表达渠道构成的总访问量。

### 自定义提示

用 customTooltip 显示线上和门店的订单总数。

### 图表卡模式

卡片头部承载标题与区间筛选，图表用 customTooltip 输出合计卡片。

## 无障碍

- 传入 onValueChange 后，按 Tab 聚焦图例按钮，再按 Enter 或空格键选中系列。选中项带下划线，按钮的 aria-pressed 为 true。再次按键可取消选择。图例可滚动时，按左右方向键在系列之间移动焦点。
- 用 valueFormatter 给坐标轴和提示框中的数值加上单位。

## 受控行为

不适用: 图表在内部管理高亮状态。onValueChange 返回用户选中的内容，取消选择时返回 null。

## 响应式行为

- 宽度随 ResponsiveContainer 自适应父容器；示例容器需显式高度（默认 h-80）。

## 主题行为

- 坐标轴、网格与提示卡片使用语义 token，明暗主题自动适配；系列色为固定 9 色调色板。
- 提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。

## 实时示例

1.  销售额
2.  付款额

```tsx
import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

export function AreaChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "付款额"] : ["Sales", "Payments"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <AreaChart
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
import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [1243, 954, 312],
  [1101, 1001, 367],
  [1452, 1213, 420],
  [1390, 1345, 452],
  [1612, 1490, 511],
  [1705, 1621, 598],
];

export function AreaChartStacked5E4F2A9BExample() {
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
    <AreaChart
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

## 自定义提示

1.  线上订单
2.  门店订单

```tsx
import {
  useI18n,
  AreaChart,
  type AreaChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  const total = payload.reduce((sum, item) => sum + (item.value ?? 0), 0);
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      <p className="mt-1 text-muted-foreground tabular-nums">
        {locale === "zh-CN" ? "合计" : "Total"}{" "}
        <span className="font-medium text-foreground">{total.toLocaleString(locale)}</span>
      </p>
    </div>
  );
}

export function AreaChartCustomTooltip8C1D4E7FExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["线上订单", "门店订单"] : ["Online orders", "In-store orders"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <AreaChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={new Intl.NumberFormat(locale).format}
      customTooltip={CustomTooltip}
    />
  );
}
```

## 图表卡片

### 各类设备的会话数

2025 年 3月至8月

1.  桌面端
2.  移动端

```tsx
import * as React from "react";

import {
  useI18n,
  AreaChart,
  type AreaChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";
import { getColorClassName } from "@hustradio/unitary-ui";
import { Button } from "@hustradio/unitary-ui";
import { cn } from "@hustradio/unitary-ui";

/**
 * 图表卡模式：卡片头部承载标题与区间筛选，图表用 customTooltip 输出合计卡片。
 * 数据与筛选逻辑都在示例内，组件本身保持展示型契约。
 */

const SERIES = [
  { month: "Jan", desktop: 1860, mobile: 1240 },
  { month: "Feb", desktop: 2010, mobile: 1390 },
  { month: "Mar", desktop: 2240, mobile: 1610 },
  { month: "Apr", desktop: 2120, mobile: 1740 },
  { month: "May", desktop: 2480, mobile: 1980 },
  { month: "Jun", desktop: 2690, mobile: 2210 },
  { month: "Jul", desktop: 2810, mobile: 2350 },
  { month: "Aug", desktop: 3040, mobile: 2520 },
];

/** 合计提示卡：把两条系列汇总成一个总量 + 明细行。 */
function TotalTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload?.length) return null;
  const total = payload.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-13 shadow-[var(--material-shadow-menu)]">
      <p className="font-medium text-foreground">{label}</p>
      <p className="mt-1 text-muted-foreground">
        {locale === "zh-CN" ? "会话数" : "Sessions"}{" "}
        <span className="ml-2 font-medium tabular-nums text-foreground">
          {total.toLocaleString(locale)}
        </span>
      </p>
      <ul className="mt-1 space-y-0.5">
        {payload.map((item) => (
          <li key={item.category} className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 shrink-0 rounded-full", getColorClassName(item.color, "bg"))}
            />
            <span className="text-muted-foreground">{item.category}</span>
            <span className="ml-auto tabular-nums text-foreground">
              {item.value.toLocaleString(locale)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AreaChartChartCardE6B2D9F1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const [months, setMonths] = React.useState(6);
  const categories = zh ? ["桌面端", "移动端"] : ["Desktop", "Mobile"];
  const data = SERIES.map(({ month, desktop, mobile }, index) => ({
    month: zh ? `${index + 1}月` : month,
    [categories[0]]: desktop,
    [categories[1]]: mobile,
  })).slice(-months);
  const period = zh
    ? `2025 年 ${data[0].month}至${data.at(-1)!.month}`
    : `${data[0].month} to ${data.at(-1)!.month} 2025`;

  return (
    <article className="rounded-lg border border-border bg-background-100">
      <header className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-label-16 font-medium text-foreground">
            {zh ? "各类设备的会话数" : "Sessions by device"}
          </h3>
          <p className="mt-0.5 text-copy-13 text-muted-foreground">{period}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[3, 6, SERIES.length].map((count) => (
            <Button
              key={count}
              typeName="button"
              size="small"
              type={count === months ? "secondary" : "tertiary"}
              aria-pressed={count === months}
              onClick={() => setMonths(count)}
            >
              {zh ? `${count} 个月` : `${count} months`}
            </Button>
          ))}
        </div>
      </header>
      <div className="p-4">
        <AreaChart
          key={months}
          data={data}
          index="month"
          categories={categories}
          colors={["blue", "violet"]}
          valueFormatter={new Intl.NumberFormat(locale).format}
          customTooltip={TotalTooltip}
          className="h-72"
        />
      </div>
    </article>
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { AreaChart } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">数据记录；每个索引值一条。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">x 轴所用字段。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">渲染为面积系列的字段名。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">系列取色顺序。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default" | "stacked" | "percent"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">系列组合模式。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">fill</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"gradient" | "solid" | "none"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">面积填充形态。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"gradient"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">格式化坐标轴与提示数值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: AreaChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">回报数据点 / 图例交互。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">替换内置提示卡片。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 面积图适合表达时间趋势的构成；当总量或占比比单系列更重要时，切换 type="stacked" 或 "percent"。
- 给图表容器显式高度（默认 h-80），避免 ResponsiveContainer 塌缩为零高。
- 提供 valueFormatter 统一单位或货币格式，让坐标轴与提示保持一致。
