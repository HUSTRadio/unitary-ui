# 危险操作确认框

> Route: `/components/destructive-action-modal`

确认删除等高风险操作；输入指定短语后才能提交。

[返回组件](#/components)

# 危险操作确认框

destructive-action-modal

确认删除等高风险操作；输入指定短语后才能提交。

## 何时使用

- 删除项目、吊销密钥或降级套餐前，如果需要用户输入指定短语来确认操作，请使用 DestructiveActionModal。
- 即使数据可以恢复，删除操作也可能影响整个团队。用标题说明影响范围，并省略不可逆操作的警告。
- 用户输入的内容与 verificationPhrase 完全一致后，才能提交。

## 何时不应使用

- 保存草稿通常无需弹窗。确需确认丢弃更改时，用普通 Modal，无需输入确认短语。
- 操作结果仅涉及轻度界面刷新或可立即撤销的情况不应引入额外的输入门槛。
- 非阻塞式轻量提示应使用 Toast 而非 Modal。

## 示例

### 默认危险操作确认

弹窗说明删除项目的后果。输入 verificationPhrase 指定的项目名 next-year-boilerplate 后，才能确认删除。

### 可恢复的危险操作

操作本身可撤销但仍需谨慎处理，使用此模式并移除不可恢复警告横幅。

### 加载中状态

按钮处于加载时两个按钮均禁用，调用方管理打开状态并在 API 完成后关闭。

### 错误状态处理

API 失败时保持模态框打开让用户可以重试，而不是静默关闭。

## 无障碍

- 输入验证在打开时获取焦点以便用户立即开始输入，提交按钮在值完全匹配前禁用。
- 标题应使用 Title Case 命名陈述句（如 Delete Project），而非疑问句。
- loading 状态会禁用两个按钮以防止重复提交。

## 受控行为

- 由父组件控制 open：请求成功后关闭，失败时保持打开以便重试。
- loading 属性同时禁用两个按钮，由父组件管理交互状态。
- 输入字段在打开时自动聚焦并持续校验匹配性。

## 响应式行为

- 弹窗在不同尺寸的屏幕上都居中显示。内容超出高度限制时，可在弹窗内滚动。
- 高度上限取 800px 和 80vh 中较小的值。浏览器支持动态视口单位时，用 80dvh 代替 80vh。

## 主题行为

- 不可逆操作的警告和确认按钮使用红色，提醒用户留意操作后果。
- 支持暗色/亮色主题切换，红色警示信号在所有主题下保持一致。

## 实时示例

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalDefault21B111CBExample() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description={
          <>
            <span className="font-medium">next-year-boilerplate</span> and all its deployments,
            domains, and environment variables will be permanently deleted.
          </>
        }
        irreversibleDescription="Deleting next-year-boilerplate cannot be undone."
        loading={loading}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="next-year-boilerplate"
      />
    </>
  );
}
```

## 可撤销操作

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalReversible6E7D6697Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Disable Unitary Authentication
      </Button>
      <DestructiveActionModal
        confirmLabel="Disable Unitary Authentication"
        description="Anyone signed in will be able to manage this integration without being a member of your workspace."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Disable Unitary Authentication"
        verificationPhrase="disable unitary authentication"
      />
    </>
  );
}
```

## 加载中

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalLoadingDC380888Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description="my-project and all its deployments will be permanently deleted."
        irreversibleDescription="Deleting my-project cannot be undone."
        loading
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          /* no-op while loading */
        }}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="my-project"
      />
    </>
  );
}
```

## 带错误

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalWithError3E9E4249Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description="my-project and all its deployments will be permanently deleted."
        error="Couldn’t delete project. Try again."
        irreversibleDescription="Deleting my-project cannot be undone."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="my-project"
      />
    </>
  );
}
```

## API 参考

组件的导入方式和 API 如下。\* 表示必填属性。

导入

```tsx
import { DestructiveActionModal } from "@hustradio/unitary-ui";
```

### 属性与回调

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">名称</th><th class="px-3 py-2 font-medium">类型</th><th class="px-3 py-2 font-medium">说明</th><th class="px-3 py-2 font-medium">默认值</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">open</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">受控对话框状态。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onCancel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">处理取消与关闭。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onConfirm</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">负责执行破坏性操作。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">title</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">对话框标题。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">description</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">后果说明。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">confirmLabel</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">确认按钮文案。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">verificationPhrase</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">解锁确认所需精确输入的短语。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">verificationLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">验证提示中使用的名词。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">irreversibleDescription</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">可选的不可撤销操作警告带。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">loading</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">禁用两个操作并显示加载状态。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">error</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string | Error</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">行内确认错误。</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## 最佳实践

- 删除项目、轮换密钥或降级套餐前，如果需要用户输入指定短语来确认操作，请使用 DestructiveActionModal。
- 即使操作可以撤销，也可以要求用户输入短语来确认影响范围。此时请省略 irreversibleDescription。
- 保存草稿通常无需弹窗。需要确认是否丢弃更改时，用普通 Modal 即可。
- 在标题中写清操作和对象，例如“删除项目”。
- confirmLabel 与标题保持一致，让用户看清将要执行的操作。
- 提交期间设置 loading，禁用两个按钮。请求成功后再将 open 设为 false，失败时保留弹窗，方便用户重试。
- 弹窗打开后，输入框自动获得焦点。输入内容与 verificationPhrase 完全匹配后才能提交。
- 本组件是库内仅有的两处模糊遮罩之一。遮罩模糊用于表达前景层级——主屏、AI 建议或临时前台——且必须走共享的遮罩模糊 token（--uni-overlay-backdrop-blur），绝不写裸模糊档位。新增任何模糊遮罩都需要设计确认。
