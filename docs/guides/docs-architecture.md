# 文档代码结构

[English](./docs-architecture.en.md)

要修改页面，请先看[文档站入口](../site/README.md)。这份指南介绍文档站如何在本地读取库源码，以及如何用实际安装的包验证同一站点。

`@hustradio/unitary-ui-docs` 是仓库中的私有工作区，通过公开 API 使用库。组件与 token 在 `src/`，读者看到的文档在 `docs/site/`，Markdown 导出在 `docs/llm/`。

| 路径 | 职责 |
| --- | --- |
| `docs/package.json` | 文档应用直接依赖；不发布到 npm |
| `docs/vite.config.ts`、`docs/index.html` | 构建配置和站点入口 |
| `docs/site/src/components`、`pages` | 文档展示和页面外壳 |
| `docs/site/src/content`、`data` | 双语指南、API 注册表、路由元数据 |
| `docs/site/src/examples` | 真实示例及配对源码；demo ID 保持稳定 |
| `docs/site/build` | 源码预览与示例加载插件 |
| `src/styles` | 库样式和 token 的唯一维护来源 |
| `public` | 共享媒体资源的唯一维护来源 |

## 导入组件和样式

文档里的代码、类型和可复制示例统一从 `@hustradio/unitary-ui` 导入库符号。引用站点自己的模块时用相对路径。需要新 API 时，先查已有的公开类型，再看该 API 是否也适用于其他消费方。

文档 CSS 引入 `@hustradio/unitary-ui/styles.css`，再用 `@hustradio/unitary-ui/tailwind-reference.css` 引用库的主题和工具类定义，只扫描自己的源码。参考文件及其配色依赖在构建时直接复制自 canonical CSS；不维护第二份 token。根 styleguide 单独扫描共享 docs 示例。站点几何常量留在 docs CSS 中。

## 本地预览和包模式

本地默认从源码读取库，组件和文档修改都能即时预览。`docs/site/tsconfig.source.json` 检查源码模式。`docs/site/tsconfig.json` 在包模式下检查已安装的类型声明，此时关闭源码映射。

源码模式的样式入口已提供完整主题，reference 映射到空文件，以免重复引用同一份 CSS 而丢失运行时变量。包模式读取随包发布的 reference 文件。

## 检查静态站点和发布包

```sh
pnpm run build:docs
pnpm run test:docs:package
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

`test:docs:package` 复用 `test:package` 的一次打包：同一 tarball 同时接受库入口检查和完整 docs 消费检查。独立消费者只复制站点源码、配置、插件和六个明确声明的共享媒体文件；不复制库源码、根配置或根 public 的字体。依赖从独立锁文件冻结安装，静态产物接受全量浏览器和双语语料比较；证据保存在 `.scratch/npm-release/`，不提交。

发布成功后，`build:docs:registry` 读取发布回执，核对提交、精确版本和 tarball integrity，再使用候选消费者相同的依赖树构建可部署文件。`publish.yml` 保存静态产物及验证元数据；托管部署另行配置。静态构建失败时重跑产物阶段，不能重新发布已存在的 npm 版本。详见[发布指南](./npm-release.md)。

新增页面或组件文档时，同步 API 注册表、双语指南、示例 ID 和生成语料。AST 导入检查、包消费者和统一 `verify` 是结构约束的验收门禁；测试可直接读取源码验证内部合同，但不能替代真实包消费检查。
