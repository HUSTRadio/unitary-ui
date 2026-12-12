# 贡献指南

[English](./contributing.en.md)

第一次在本地运行项目，请先按 [README 的开发步骤](../../README.md#开发)安装依赖，再启动你要改的页面。

## 改组件或样式

在 `src/components/ui/` 修改组件，在 `src/styles/` 查找共用样式和设计变量。先在 styleguide 打开对应示例，确认改动前后的行为。若改了布局或交互，用浏览器检查受影响的页面、视口和主题。

提交前先跑对应测试。想知道这次改动还需要哪些检查，可以预览验证计划。以下以 Button 为例，请把两个路径替换成自己的改动文件，每个文件用一个 `--path`。

```sh
pnpm run verify -- --dry-run --path src/components/ui/button.tsx --path tests/button-api.test.ts
pnpm run verify -- --path src/components/ui/button.tsx --path tests/button-api.test.ts
```

如果计划提示 `BLOCKED_SCOPE`，先看它为什么扩大范围。可按改动选用[测试指南](../../tests/README.md)里的定向命令。运行报告在 `.scratch/verification/`。

## 改文档或示例

在[文档站源码](../site/README.md)找到对应页面。本地打开中文和英文，看读者是否能找到适用条件、复制示例并得到文中描述的结果。改组件 API 时一并更新两种语言的说明和示例。

改动文档站内容后，从渲染结果重新生成参考语料并检查一致性。首次运行需要安装 Chromium。

```sh
pnpm exec playwright install chromium
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

`docs-update` 会检查已有的语料和截图。若检查提示内容过期，先审阅工作区的修改，再运行上面的命令更新语料。若 styleguide 的画面或 README 截图列表发生变化，按[截图维护说明](../../scripts/README.md#readme-截图--readme-screenshots)更新明暗两套截图。

## 查 CI 或准备发布

- [CI](../../.github/workflows/ci.yml) 检查类型、单测、构建和包消费等契约。[夜间浏览器工作流](../../.github/workflows/e2e-nightly.yml)检查多视口、两种主题和 README 截图。若要在本地跑全量单测，图像审计需要 Python 3.12，依赖见 [requirements.txt](../../tests/audit/requirements.txt)。
- 若要构建待发布的库、验证安装后的行为或恢复失败的发布，见 [npm 发布指南](./npm-release.md)。
- 若要在组件预览旁使用开发工作台，见[工作台接入指南](./dev-shell.md)。
