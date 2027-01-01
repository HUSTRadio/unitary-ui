# 条形列表

> Route: `/charts/bar-list`

用条形和数值展示排名，条目名称可链接到详情页。

[返回图表](#/charts)

# 条形列表

bar-list

用条形和数值展示排名，条目名称可链接到详情页。

## 何时使用

- 在同一行显示名称、数值和详情链接。
- 页面流量、来源榜等榜单场景。

## 何时不应使用

- 占比结构——用环形图或分类条。
- 连续趋势——用迷你趋势图。

## 示例

### 默认条形列表

页面访问量排行，数值格式化输出。

## 无障碍

- 每行都显示名称和数值。数值为零时保留该行，条形宽度为零。
- value 必须是非负有限数。任意一项无效时，列表显示错误提示，整组数据都不绘制。空数组显示“暂无数据”。

## 受控行为

不适用: 数据由调用方提供。设置 onValueChange 后，点击条形会返回对应条目。

## 响应式行为

- 宽度自适应；名称过长自动截断省略。

## 主题行为

- 文字使用主题前景色，条形在浅色和深色主题中使用不同深浅的蓝色。

## 实时示例

/home

123,456

/discover

98,765

/checkout

76,543

/search

54,321

/account

23,456

```tsx
import { useI18n, BarList } from "@hustradio/unitary-ui";

const pagesData = [
  { name: "/home", value: 123456 },
  { name: "/discover", value: 98765 },
  { name: "/checkout", value: 76543 },
  { name: "/search", value: 54321 },
  { name: "/account", value: 23456 },
];

export function BarListDefault37A8EEC1Example() {
  const { locale } = useI18n();
  return <BarList data={pagesData} valueFormatter={new Intl.NumberFormat(locale).format} />;
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { BarList } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">{ name: string; value: number; href?: string; key?: string }[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">排名条目的数值必须是非负有限数。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(item: { name: string; value: number; href?: string; key?: string }) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">点击条目时返回该条目的完整数据。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">格式化行尾数值。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showAnimation</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">条形宽度改变时使用较长的过渡时间。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">sortOrder</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"ascending" | "descending" | "none"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">按数值排序条目。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"descending"</td></tr></tbody></table>

## 最佳实践

- 用条形列表比较排名。每行可以同时显示名称、数值和详情链接。
- 用 valueFormatter 为数值加上货币符号或百分号。
- 静态榜单可保留默认设置。需要延长条形宽度变化时的过渡时间，可以开启 showAnimation。
