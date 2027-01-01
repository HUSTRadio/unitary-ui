# 状态跟踪条

> Route: `/charts/tracker`

用一系列状态块显示可用性、构建结果等事件历史。

[返回图表](#/charts)

# 状态跟踪条

tracker

用一系列状态块显示可用性、构建结果等事件历史。

## 何时使用

- 离散事件历史（uptime、构建结果）。
- 需要紧凑的时间线状态概览。

## 何时不应使用

- 连续指标——用面积图或折线图。
- 需要精确数值标签——用表格。

## 示例

### 默认跟踪条

29 天状态块序列。

## 无障碍

- 在提示框中说明日期和状态，并在图表旁列出异常日期，方便键盘和读屏用户查阅。

## 受控行为

不适用: 纯展示组件。

## 响应式行为

- 按容器宽度控制状态块数量。历史记录过多时，由外层容器提供横向滚动。

## 主题行为

- 状态色沿用功能色 token；空槽使用低对比色。

## 实时示例

第 6 天，中断 · 第 7 天，响应慢 · 第 19 天，中断。其余日期正常。

```tsx
import { useI18n, Tracker } from "@hustradio/unitary-ui";

export function TrackerDefault37A8EEC1Example() {
  const zh = useI18n().locale === "zh-CN";
  const data = Array.from({ length: 29 }, (_, index) => {
    const day = index + 1;
    const down = day === 6 || day === 19;
    const slow = day === 7;
    const status = zh
      ? down
        ? "中断"
        : slow
          ? "响应慢"
          : "正常"
      : down
        ? "outage"
        : slow
          ? "slow response"
          : "operational";
    return {
      color: down ? "bg-danger" : slow ? "bg-warning" : "bg-success",
      tooltip: zh ? `第 ${day} 天，${status}` : `Day ${day}, ${status}`,
    };
  });
  const incidents = data.filter((day) => day.color !== "bg-success");
  return (
    <figure className="w-full">
      <Tracker data={data} />
      <figcaption className="mt-2 text-copy-13 text-muted-foreground">
        {incidents.map((day) => day.tooltip).join(" · ")}
        {zh ? "。其余日期正常。" : ". All other days were operational."}
      </figcaption>
    </figure>
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { Tracker } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`React.HTMLAttributes<HTMLDivElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">TrackerBlockProps[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">状态块按顺序排列。color 接受背景类名，tooltip 提供状态说明。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">defaultBackgroundColor</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">状态块未指定颜色时使用的背景类名。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"bg-gray-400"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">hoverEffect</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">悬停时降低状态块的不透明度。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 跟踪条用于离散事件历史（可用性、CI 运行），不适合连续指标。
- 每个状态块颜色搭配 tooltip，避免仅靠颜色传达语义。
- 根据容器宽度控制状态块数量。要保留较长的历史记录，可以让外层容器横向滚动。
