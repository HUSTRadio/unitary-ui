# Unitary UI 文档站

[English](./README.en.md)

在仓库根目录安装依赖后，运行下面的命令。打开终端显示的地址，在导航中选择组件、基础样式或「API → 集成指南」。

```sh
pnpm --filter @hustradio/unitary-ui-docs dev
```

## 修改页面

| 要改的内容 | 文件位置（相对于本目录） |
| --- | --- |
| 组件用法和中英文说明 | `src/content/component-guides/` |
| 属性表和路由信息 | `src/data/` |
| 可运行、可复制的示例 | `src/examples/` |
| 独立页面和站点布局 | `src/pages/`、`src/components/` |

站点和示例从 `@hustradio/unitary-ui` 导入组件。本地开发会把公开导入映射到仓库源码，因此可以在同一个页面上即时预览库组件和文档的修改。

在仓库根目录运行 `pnpm run typecheck:docs` 检查类型，或运行 `pnpm run build:docs` 构建静态站点。[贡献指南](../guides/contributing.md#改文档或示例)说明如何同步生成语料。[代码结构](../guides/docs-architecture.md)介绍样式、资源和包模式的工作方式。
