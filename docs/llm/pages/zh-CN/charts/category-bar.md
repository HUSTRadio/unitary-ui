# 分类条

> Route: `/charts/category-bar`

用分段横条显示占比，可添加阈值标记和提示。

[返回图表](#/charts)

# 分类条

category-bar

用分段横条显示占比，可添加阈值标记和提示。

## 何时使用

- 在卡片等空间有限的区域比较各项占比。
- 需要标记目标线或阈值（marker）。

## 何时不应使用

- 精确数值或排名——用 BarList。
- 扇区语义或中心指标——用环形图。

## 示例

### 默认分类条

三段占比加目标标记。

## 无障碍

- values 中的每个值都必须是非负有限数，总和也必须有限。空数组显示“暂无数据”，全为零时显示“合计为零”。这两种情况下都不绘制分段和标记。
- 标签显示累计值。有效标记以 meter 表示，位置和读屏数值都限制在 0 到总和之间。悬停可查看 marker.tooltip。标记值非有限时隐藏标记。

## 受控行为

不适用: 纯展示组件。

## 响应式行为

- 宽度自适应父容器。

## 主题行为

- 分段色为调色板色；标签文字用语义 token。

## 实时示例

0

62

80

100

```tsx
import { useI18n, CategoryBar } from "@hustradio/unitary-ui";

export function CategoryBarDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <CategoryBar
      values={[62, 18, 20]}
      colors={["blue", "cyan", "gray"]}
      marker={{ value: 78, tooltip: zh ? "目标 78%" : "Target 78%" }}
    />
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { CategoryBar } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">values</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">各分段值必须是非负有限数，总和也必须有限。宽度按各段占比分配。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">各分段依次使用的颜色。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">marker</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">{ value: number; tooltip?: string; showAnimation?: boolean }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">标记位置限制在 0 到总和之间。标记值非有限或总和为零时隐藏标记。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showLabels</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">显示累计数值标签。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr></tbody></table>

## 最佳实践

- 空间有限时，用分类条展示各项占比。
- 组件按各项数值占总和的比例分配宽度。请使用单位相同的数据。
- 分段控制在 3-5 段，保证每段视觉可辨。
