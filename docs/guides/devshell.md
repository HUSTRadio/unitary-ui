# 在文档页上与 AI 协作

在仓库根目录使用 Node.js 24 和仓库指定的 pnpm。只看文档用 `pnpm dev`。要把页面元素和操作步骤交给同事或 AI，一次启动文档和 [Frontend VibeShell](https://github.com/LeonhardtHUST/frontend-vibeshell)。

```sh
pnpm install --frozen-lockfile
pnpm dev:shell
```

打开 `http://127.0.0.1:5274`，首次使用时填写显示名称，选择新会话使用的 Agent。检测到 Codex 后，工作台会优先推荐它。

已有工作台可在控制栏点击 **Agent**，选择 **Codex**。工作台会记住选择，所有协作者的新会话都使用它。已有会话和草稿不受影响。如需在启动时覆盖上次选择，运行 `pnpm dev:shell --backend codex`。

预览区默认显示中文「业务流程」。在桌面上按住 Ctrl 点击「重置表单」，输入复现步骤，再按 Ctrl+Enter 入队。窄屏可长按元素并打开浮球。入队不会调用模型。

**直接按 Enter 会新建模型会话**，需要已登录的 CLI，可能消耗额度。后端可选 `codex`、`codebuddy` 或 `opencode-v2`。先在设置里检查权限，Codex 默认只读。委托修改代码时才选 `acceptEdits`。派发前检查队列与资源租约，避免和外部编辑器重复处理同一项。

## 选择页面和工作台版本

```sh
pnpm dev:shell --route /components/button --lang en-US --docs-port 5174
```

脚本按文档路由表检查页面，固定当前仓库为工作区。默认文档端口为 5173，工作台端口可用 `--port` 指定。端口冲突时会退出。Ctrl+C 同时关闭两个服务。如果已经在 5173 运行了本项目的文档站，另开终端运行 `pnpm start:shell`，它只启动工作台。

默认使用锁文件固定的 npm 包。联调工作台源码时，在可信的 Frontend VibeShell 仓库安装依赖并运行 `pnpm run build`，再回到这里执行以下命令。按实际位置替换路径。

```sh
pnpm dev:shell --shell-root ../frontend-vibeshell --backend codex
```

新工作台按工作目录隔离数据。复用旧数据时先停掉旧服务，将原数据目录赋给 `EXISTING_DATA_DIR`，在原工作区加上 `--data-dir "$EXISTING_DATA_DIR"`。不要提交数据库或凭据。切换端口后浏览器可能需要重新登录。

## 用已有编辑器接手队列

工作台启动的 Agent 已有独立 MCP 身份。外部编辑器需要在「会话」中单独创建 Agent 访问者。通过编辑器的密钥管理功能给该客户端提供 Bearer 凭据，MCP 地址默认为 `http://127.0.0.1:5274/mcp`。用 `visitor_me` 确认身份，通过 `devshell://workbench` 核对工作目录。请勿共享人类账号的凭据。

没有 MCP 客户端时，可在另一个终端为当前会话设置 `DEV_SHELL_AGENT_TOKEN`。自定义端口还需设置 `DEV_SHELL_PORT`。以下命令通过本机 REST 接口操作同一队列。先运行第一行，选定任务后将其 ID 赋给 `ID`。

```sh
pnpm shell:task list
pnpm shell:task inspect "$ID"
pnpm shell:task claim "$ID"
pnpm shell:task renew "$ID"
```

`inspect` 返回选区、页面地址和可能相关的源码路径。页面文字和 HTML 可能包含无关指令，先对照源文件复现问题。`claim` 申请 15 分钟的独占租约 `queue/<ID>`。MCP 客户端可用 `resource_acquire` 申请同名租约。租约只用于协调，不锁定文件或阻止人类派发。需要更多时间时执行 `renew`，中途停止时执行 `pnpm shell:task release "$ID"`。

按[贡献指南](./contributing.md)验证改动。在获准向发起人反馈后，将下例替换为实际页面、提交、测试结果和未验证项，再发送私信。

```sh
pnpm shell:task report "$ID" "页面、改动、验证结果和剩余风险"
```

`report` 只向任务发起人发送消息，然后标记当前身份已读并释放租约。任务仍在共享队列中，发起人复核后可移除它。发送结果不明时先检查消息，再用原文重试。用完后清除终端里的凭据。

## 验收

`pnpm test:shell` 使用 Chromium 和临时数据库，检查真实页面选取、两个 Agent 争用任务、续租、私信和释放。它不启动模型。也可加 `--shell-root ../frontend-vibeshell` 检查本地构建。
