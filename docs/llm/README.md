# 文档站 Markdown 导出

[English](./README.en.md)

如果需要全文检索文档、在本地查阅 Markdown 或为工具提供检索内容，可以使用这里的导出文件。中文在 `pages/zh-CN/`，英文在 `pages/en-US/`。[索引](./index.json)按站点路由列出每个页面的路径、标题、分类和 SHA-256 校验值。

## 修正或重新生成页面

发现导出的页面有误时，先用路由表 `docs/site/src/data/docs-routes.ts` 找到[文档站源码](../site/README.md)中的页面。涉及组件用法时，查 `src/components/ui/` 中的实现、导出类型和实际示例。修好对应源码后，在仓库根目录运行下面两条命令。

```sh
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

生成命令启动独立预览，把渲染后的 HTML 转为 Markdown，然后替换导出文件。检查命令生成一份临时副本，逐字节对照仓库文件，有差异便返回非零退出码。首次运行的浏览器依赖见[贡献指南](../guides/contributing.md#改文档或示例)。

维护自动检查流程时，见[文档维护命令](../../.agents/README.md)。
