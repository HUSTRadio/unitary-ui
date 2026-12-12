# 显示更多

> Route: `/components/show-more`

用按钮请求展开或收起内容；内容本身由页面管理。

[返回组件](#/components)

# 显示更多

show-more

用按钮请求展开或收起内容；内容本身由页面管理。

## 何时使用

- 让用户按需展开最近活动、仓库分支或附件等较长的列表。
- 先展示 5–10 行，让用户了解列表包含哪些内容，再决定是否展开。
- 中文界面中，按钮收起时显示“显示更多”，展开时显示“收起”。如需说明还有多少项，请在按钮旁标注。

## 何时不应使用

- 同一数据集的平行分页应使用 Pagination 而非 ShowMore；可选区块应使用 Collapse。
- 短列表直接显示；较长列表可先显示 5–10 行再提供展开按钮。
- 展开后不要自动收起，避免打断用户的阅读位置。

## 示例

### 默认状态

展示 ShowMore 默认的收起外观和触发按钮。

### 展开状态

展开后，按钮显示“收起”。

### 无边框变体

移除触发按钮的边框。

## 无障碍

- 组件提供原生 button 和 aria-expanded；调用方应通过 aria-controls 将它关联到被展开的内容区域。
- 组件不会移动焦点或创建 live region；如果新增内容必须被主动播报，应由调用方在内容区域实现。

## 受控行为

- expanded 决定按钮文案、箭头方向和 aria-expanded；onClick 等原生按钮事件由调用方更新外部状态。
- 组件只渲染触发器，不管理目标内容、展开动画或焦点位置。

## 响应式行为

不适用: ShowMore 只渲染固定 32px 高的触发按钮，不管理目标行的布局或断点行为；目标内容的响应式布局由调用方负责。

## 主题行为

- 按钮颜色、悬停态和高亮跟随 Unitary 主题变量，暗色/亮色模式下自动适配。
- noBorder 只移除默认边框；没有专用的边框色或背景色 prop，额外视觉调整通过 className 完成。

## 实时示例

```tsx
import { ShowMore } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ShowMoreDefault21B111CBExample() {
  const [expanded, setExpanded] = useState(false);

  return <ShowMore expanded={expanded} onClick={() => setExpanded(!expanded)} />;
}
```

## 展开

```tsx
import { ShowMore } from "@hustradio/unitary-ui";

export function ShowMoreExpandedE72D5D8DExample() {
  return <ShowMore expanded />;
}
```

## 无边框

```tsx
import { ShowMore } from "@hustradio/unitary-ui";

export function ShowMoreNoBorder5DEDD0A8Example() {
  return <ShowMore noBorder />;
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { ShowMore } from "@hustradio/unitary-ui";
```

还支持以下类型中定义的属性：`ButtonHTMLAttributes<HTMLButtonElement>`

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">expanded</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">由文案和箭头反映的受控展开状态。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">noBorder</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">移除触发器边框。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onClick</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">MouseEventHandler&lt;HTMLButtonElement&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">处理展开请求。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 用 ShowMore 展开较长的列表。分页浏览同一组数据时用 Pagination，展开可选区块时用 Collapse。
- 先展示 5–10 行，让用户了解列表包含哪些内容，再决定是否展开。
- 中文界面的按钮文案是“显示更多”和“收起”。如需说明还有多少项，请在按钮旁标注。
- 用户展开列表后，保留展开状态，避免自动收起导致阅读位置改变。
- 如果需要支持页内查找，请确认浏览器能搜索到折叠区域的内容。数据量较大时，可以在展开后加载其余条目。
- 触发器是带 aria-expanded 的 button；通过 aria-controls 指向被展开的区域。ShowMore 不管理目标内容、焦点移动或 live region。
