# 文档维护命令

[English](./README.en.md)

[推送前检查](../docs/guides/contributing.md#推送前检查)不调用模型。需要 Codex 帮忙核对中英文说明、示例和参考语料时，可单独运行 `docs-update`。它也会按读者的操作顺序检查页面，找出缺失的前置条件、重复段落和放错位置的细节。

## 运行文档检查

在仓库根目录执行。手动运行需要可用的 Codex CLI，已跟踪文件需处于干净状态。先用 `--dry-run` 查看任务会加载哪些提示词、允许编辑哪些文件、会运行哪些检查。

```sh
pnpm run llm -- docs-update --dry-run
pnpm run llm -- docs-update --manual
```

`pnpm run docs:agent:update` 是上面手动命令的简写。默认会审阅允许修改的全部文档。如果只想审阅这批提交影响的页面，先确认本地的基准引用指向预期版本，再指定 `--base`。以下命令比较本地 `origin/master` 与 `HEAD` 之间已提交的改动。

```sh
pnpm run docs:agent:update -- --base origin/master
```

任务可以修改文档和示例，提交和推送由你决定。

退出码 0 表示检查通过且没有改动，2 表示检查通过且有文档改动需要审阅和提交。检查失败时先看终端给出的校验器名称，再查看工作区里的改动。若提示生成的语料有差异，按[贡献指南](../docs/guides/contributing.md#改文档或示例)重新生成并检查。成功的运行可在 `.scratch/llm-runs/` 中查到记录。

## 维护任务配置

```sh
pnpm run llm -- list
pnpm run llm -- check
```

`list` 列出可运行的任务。`check` 验证注册表、任务定义、提示词路径和校验器。单个任务的配置在 `tasks/<task-id>/task.json`，入口在 [registry.json](./registry.json)。新增任务时复用 [policies/](./policies/)，把需要的校验命令注册到 [runner](../scripts/lib/llm-task-runner.mjs)，再更新[任务测试](../tests/llm-task-contract.test.ts)并执行 `check`。任务配置填校验器 ID，便于从 runner 查到实际命令。

[AGENTS.md](../AGENTS.md) 是 AI 助手的工作入口。[参考语料说明](../docs/llm/README.md)介绍如何查阅和更新生成的页面。
