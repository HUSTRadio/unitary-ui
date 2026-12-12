# Unitary UI

[English](./README.en.md)

Unitary UI 是一套基于 Vercel Geist 设计语言的 React 组件库，面向 React 19 应用。它提供明暗主题、设计变量和带 TypeScript 类型的组件，从按钮到表单、数据表格和设置面板都有可运行的示例。

[接入 React 项目](#安装) · [从源码开发](#开发)

## 安装

在已有的 React 19 项目中安装 beta 版。

```bash
pnpm add @hustradio/unitary-ui@beta
```

## 快速开始

在应用入口导入一次样式，再从包根导入组件。启动应用后，页面上应出现一个带样式的「部署项目」按钮。

```tsx
import { Button } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function App() {
  return <Button>部署项目</Button>;
}
```

使用 Next.js App Router 时，把样式导入放在 `app/layout.tsx`。页面可以直接渲染库组件。使用状态、事件回调或浏览器 API 的封装组件需要声明 `"use client"`。更多用法见[文档站](./docs/site/README.md)的「API → 集成指南」。

想从完整页面开始，可以复制[产品首页、项目后台或 Markdown 文档模板](./templates/README.md)。

## 示例截图

<!-- STYLEGUIDE_SCREENSHOTS_START -->

| 页面       | Light                                                        | Dark                                                       |
| ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| 分页与媒体 | ![分页与媒体 Light](images/styleguide/paged-media-light.png) | ![分页与媒体 Dark](images/styleguide/paged-media-dark.png) |
| 组件总览   | ![组件总览 Light](images/styleguide/components-light.png)    | ![组件总览 Dark](images/styleguide/components-dark.png)    |
| 表单示例   | ![表单示例 Light](images/styleguide/form-light.png)          | ![表单示例 Dark](images/styleguide/form-dark.png)          |
| 数据表格   | ![数据表格 Light](images/styleguide/table-light.png)         | ![数据表格 Dark](images/styleguide/table-dark.png)         |
| 审批流程   | ![审批流程 Light](images/styleguide/workflow-light.png)      | ![审批流程 Dark](images/styleguide/workflow-dark.png)      |
| 设置面板   | ![设置面板 Light](images/styleguide/settings-light.png)      | ![设置面板 Dark](images/styleguide/settings-dark.png)      |
| 全局 Token | ![全局 Token Light](images/styleguide/tokens-light.png)      | ![全局 Token Dark](images/styleguide/tokens-dark.png)      |
| 动效与插画 | ![动效与插画 Light](images/styleguide/motion-light.png)      | ![动效与插画 Dark](images/styleguide/motion-dark.png)      |

<!-- STYLEGUIDE_SCREENSHOTS_END -->

## 文档

- 查组件参数、交互示例和接入说明，请启动[文档站](./docs/site/README.md)。
- 在应用里使用动效、Hitu 插画或自定义曲线，可查[插画指南](./docs/guides/illustration.md)和[动效曲线规范](./docs/design/apple-motion-curves.md)。
- 查版本变化和升级事项，请读[变更记录](./CHANGELOG.md)。

## 开发

本地开发使用 Node.js 24 和 pnpm 12.29.0（版本见 [package.json](./package.json)）。克隆仓库后，在根目录安装依赖。

```bash
pnpm install --frozen-lockfile
```

按要改的内容启动对应应用，再打开终端显示的地址。

| 我想改什么 | 启动命令 | 从哪里改 |
| --- | --- | --- |
| 库组件、样式或示例 | `pnpm dev` | `src/components/ui/`、`src/styles/`、`src/examples/`。打开组件示例页查看效果。 |
| 组件文档或 API 示例 | `pnpm --filter @hustradio/unitary-ui-docs dev` | `docs/site/src/`。打开对应文档页，可预览中英文。 |
| 产品首页 | `pnpm run dev:website` | `website/src/`。首页可以直接跳到本地文档站。 |

提交组件修改前，先运行对应的测试。下面以 Button 为例。

```bash
pnpm run test -- tests/button-api.test.ts
```

选择范围更广的检查，以及修改双语文档、构建或发布的步骤，见[贡献指南](./docs/guides/contributing.md)。

## 颜色规范

基础色阶采用 Vercel Geist Colors，定义在 `src/styles/index.css`。`--uni-*` 按具体用途映射这些颜色。Apple HIG 用于指导布局、交互和无障碍，不提供额外调色盘。覆盖颜色时需注明来源、理由和适用范围。[Geist 色阶参考](./docs/geist-markdown-refs/foundations/colors.md)

## 致谢

设计参考和第三方资产见[致谢](./CREDITS.md)。OPPO Sans 与 HarmonyOS Sans 的再分发存在许可风险，详见[第三方声明](./THIRD_PARTY_NOTICES.md)。

## 许可证

MIT © 2026 HUSTRadio。[许可证原文](./LICENSE) · [中文阅读入口](./LICENSE.zh-CN.md)
