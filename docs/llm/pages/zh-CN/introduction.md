# 介绍

> Route: `/`

# Unitary

Unitary 是一个基于 Vercel Geist 设计语言构建的 React 组件库。

[GitHub 仓库](https://github.com/HUSTRadio/unitary-ui)

[

### 图标

为开发者工具定制的图标集合。

](#/icons)[

### 颜色

兼顾对比度与可读性的颜色系统。

](#/colors)[

OPPO Sans 4.0

HarmonyOS Sans SC

JetBrains Maple Mono

### 字体

专为开发者和设计师设计。

](#/layout/typography)[

### 材质

圆角、填充、描边与阴影的预设。

](#/materials)[

$ vp dev docs

协作

项目名称

unitary-docs

### 组件

构建 React 应用的基础组件。

](#/components)

## 开始使用

安装组件库，在浏览器应用入口引入样式，然后开始使用组件。

`$ pnpm add @hustradio/unitary-ui@beta`

```tsx
import { Button } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function App() {
  return <Button>Create the One.</Button>;
}
```

## 动效与插画

使用可控制的插画预设与局部交互动效。

```tsx
import { IllustrationScene } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export default function Example() {
  return <IllustrationScene scene="message" defaultPlay aria-label="消息送出" />;
}
```
