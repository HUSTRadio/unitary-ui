# 贡献指南

[English](./contributing.en.md)

第一次在本地运行项目，请先按 [README 的开发步骤](../../README.md#开发)安装依赖，再启动你要改的页面。

## 改组件或样式

在 `src/components/ui/` 修改组件，在 `src/styles/` 查找共用样式和设计变量。运行 `pnpm dev`，在文档站 打开对应示例，确认改动前后的行为。若改了布局或交互，用浏览器检查受影响的页面、视口和主题。

提交前先跑对应测试。想知道这次改动还需要哪些检查，可以预览验证计划。以下以 Button 为例，请把两个路径替换成自己的改动文件，每个文件用一个 `--path`。

```sh
pnpm run verify -- --dry-run --path src/components/ui/button.tsx --path tests/button-api.test.ts
pnpm run verify -- --path src/components/ui/button.tsx --path tests/button-api.test.ts
```

如果计划提示 `BLOCKED_SCOPE`，先看它为什么扩大范围。可按改动选用[测试指南](../../tests/README.md)里的定向命令。运行报告在 `.scratch/verification/`。

## 改文档或示例

在[文档站源码](../site/README.md)找到对应页面。本地打开中文和英文，看读者是否能找到适用条件、复制示例并得到文中描述的结果。改组件 API 时一并更新两种语言的说明和示例。

新增公开属性时，在 [API 表](../site/src/data/component-api.ts) 中写明用途和默认值。检查会对照 TypeScript 导出、组件属性和能直接读取的默认值。补齐[现有例外清单](../../tests/helpers/component-api-exceptions.ts)中的缺项后，删掉对应记录。对于运行时计算的默认值，用行为测试核实。

改动文档站内容后，从渲染结果重新生成参考语料并检查一致性。首次运行需要安装 Chromium。

```sh
pnpm exec playwright install chromium
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

这两条命令用浏览器抓取页面，不调用模型。若 文档站组合示例的画面或 README 截图列表发生变化，按[截图维护说明](../../scripts/README.md#readme-截图--readme-screenshots)更新明暗两套截图。

## 推送前检查

在仓库根目录执行一次 `pnpm run hooks:install`，即可为当前仓库启用 `pre-push`。首次运行浏览器检查前，按上节安装 Chromium。推送无需安装 Codex 或配置模型。

提交改动后，用 `git status --short` 检查工作区。确保待推送的提交是当前 `HEAD`，已跟踪的文件没有未提交的改动，检查要用的文件也都已纳入版本管理。执行 `git push` 时，Git 钩子会按本次推送涉及的文件选择检查。

- **文档契约检查失败时**，根据报错核对组件 API、示例、双语说明和变更记录。校验能发现缺项，仍需对照实际交互确认文案是否准确。
- **参考语料过期时**，按上节重新生成并检查。若浏览器或构建出错，先解决运行错误。
- **钩子更新截图或 README 中的清单后**，推送会暂停。检查明暗两套截图和清单，确认改动符合预期后再提交。

按提示修复问题，审查并提交相关改动后重新执行 `git push`。需要模型协助审阅文档时，可单独运行[文档维护命令](../../.agents/README.md)。如需了解哪些语料检查结果可以复用，见[脚本说明](../../scripts/README.md#llm-语料--llm-corpus)。

## 查 CI 或准备发布

- [CI](../../.github/workflows/ci.yml) 检查类型、单测、构建和包消费等契约。[夜间浏览器工作流](../../.github/workflows/e2e-nightly.yml)检查多视口、两种主题和 README 截图。若要在本地跑全量单测，图像审计需要 Python 3.12，依赖见 [requirements.txt](../../tests/audit/requirements.txt)。
- 若要构建待发布的库、验证安装后的行为或恢复失败的发布，见 [npm 发布指南](./npm-release.md)。
- 若要在组件预览旁使用开发工作台，见[工作台接入指南](./dev-shell.md)。
