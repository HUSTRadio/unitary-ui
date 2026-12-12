# 代码片段

> Route: `/components/snippet`

展示可复制的 Shell 命令或短代码。

[返回组件](#/components)

# 代码片段

snippet

展示可复制的 Shell 命令或短代码。

## 何时使用

- 用 Snippet 展示可直接执行的 shell 命令。组件自带提示符和复制按钮。
- 内联令牌（环境变量名、路径）应使用 InlineCode，多行源代码应使用 CodeBlock；单行短命令则使用 Snippet。
- 提示符只用于显示，复制时不会带上它。

## 何时不应使用

- 较长的脚本请用 CodeBlock，方便用户先读完再复制。
- 不要把 Snippet 用作文档中的伪代码或伪语法示例——它应该呈现真实的、可粘贴执行的命令。
- 不要在一个 Snippet 中组合多条命令——每条命令独立为一个 Snippet，避免复制混乱。

## 示例

### 默认片段

展示默认的 Snippet 外观，包含提示符字符和复制按钮。

### 反色变体

展示 \`dark\` 反色变体：浅色主题下为深底浅字，深色主题下自动切换为浅底深字。

### 语义颜色

比较 success、error 和 warning 三种文字颜色。

## 无障碍

- 复制按钮只显示图标，组件通过 aria-label 提供本地化的可访问名称。
- 未传入 copied 时，复制成功后会显示勾选图标，约 1.5 秒后恢复复制图标。
- 组件先尝试 navigator.clipboard.writeText。写入失败时，再通过隐藏的 textarea 和 execCommand 尝试复制。

## 受控行为

- 支持受控的已复制状态（copied），开发者可以编程式控制复制反馈的显示和隐藏。
- 只有成功写入剪贴板后才会调用 onCopy。复制失败时，组件不会自行显示成功反馈。

## 响应式行为

- 窄屏上，Snippet 的内边距和字号保持不变。命令过长时，请在页面中设置换行或横向滚动。
- 复制按钮在全屏幕上保持一致的可见性和点击区域大小。

## 主题行为

- Snippet 的背景色、边框和文字颜色跟随主题变量，在暗色/亮色模式下各有对应的配色方案。
- 反色（\`dark\`）不是固定深色皮肤，而是把整棵子树切到相反 scheme 的 color scheme：浅色主题下为深底 \`#0a0a0a\` + 浅字 \`#f2f2f2\`，深色主题下为浅底 \`#ffffff\` + 深字 \`#1a1a1a\`，两种模式下都保持可读对比度。
- 默认类型（\`type="default"\`）的代码文字与复制按钮用 \`text-inherit\` 跟随容器色链；\`success\` / \`error\` / \`warning\` 语义色不随反色翻转，与官方一致。

## 实时示例

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetDefault21B111CBExample() {
  return <Snippet text="npm init next-app" width="300px" />;
}
```

## 反色变体

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetInverted7A2F99B7Example() {
  return <Snippet dark text="npm init next-app" width="300px" />;
}
```

## 多行代码片段

```
$ cd project
$ now
```

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetMultiLine8E24895DExample() {
  return <Snippet text={["cd project", "now"]} width="100%" />;
}
```

## 无提示符

`npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetNoPromptFD175ECDExample() {
  return <Snippet prompt={false} text="npm init next-app" width="300px" />;
}
```

## 复制回调

`$ npm init next-app`

```tsx
import { useState } from "react";
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetCallback32E8D276Example() {
  const [message, setMessage] = useState("");

  return (
    <div className="flex flex-col gap-2">
      <Snippet
        onCopy={() => setMessage("Copied npm init next-app")}
        text="npm init next-app"
        width="300px"
      />
      <span role="status" className="text-copy-13 text-muted-foreground">
        {message}
      </span>
    </div>
  );
}
```

## 变体

`$ npm init next-app`

`$ npm init next-app`

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetVariants63D2643BExample() {
  return (
    <div className="flex flex-col items-stretch justify-start gap-3 flex-initial">
      <Snippet text="npm init next-app" type="success" width="300px" />
      <Snippet text="npm init next-app" type="error" width="300px" />
      <Snippet text="npm init next-app" type="warning" width="300px" />
    </div>
  );
}
```

## 受控的已复制状态

`Copy install prompt`

```tsx
"use client";

import { useCallback, useRef, useState } from "react";
import { Snippet } from "@hustradio/unitary-ui";
import type { JSX } from "react";

const COPY_TEXT = `# About
Unitary UI — a React component library built on the Vercel Geist design language

# Requirements
Install the package, import the stylesheet, and keep components on the semantic token layer so light and dark themes stay consistent across the library.`;

export function SnippetControlledCopiedStateB953E7D9Example(): JSX.Element {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleCopy = useCallback(() => {
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 1000);
  }, []);

  return (
    <Snippet
      copied={copied}
      copyText={COPY_TEXT}
      onCopy={handleCopy}
      text="Copy install prompt"
      prompt={false}
      width="300px"
    />
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { Snippet } from "@hustradio/unitary-ui";
```

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">text</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string | string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">可复制的文本；数组会渲染为多行。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">width</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number | string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">代码片段宽度；数字按像素处理。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">dark</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">使用反色表面。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">prompt</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">显示但不复制 shell 提示符。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onCopy</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">复制成功后调用。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">SnippetType</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">语义文字颜色。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">copied</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">受控的已复制状态。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">copyText</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">覆盖剪贴板内容。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 用 Snippet 展示可直接执行的 shell 命令。环境变量名和路径用 InlineCode，多行源码用 CodeBlock。
- 直接传入命令文本。提示符由组件显示，复制时不会带上它。
- 一个 Snippet 一条命令。较长脚本改用 CodeBlock，让用户复制前能阅读。
- Snippet 自带复制按钮。只有复制成功后才会触发 onCopy。
