# dashboard

[English](./README.en.md)

独立双语动态消费者模板。完整的复制方式、源码模式与包模式说明见[模板指南](../README.md)。

在仓库根目录启动：

```sh
pnpm --filter @hustradio/unitary-template-dashboard dev:source
```

复制到仓库外后，将库依赖改为 `beta`，再执行：

```sh
pnpm install
pnpm dev
pnpm run typecheck
pnpm run build
pnpm preview
```

只复制本目录即可，源码模式配置可删除。

## 替换演示数据

在 [src/data.ts](./src/data.ts) 中替换 `projects` 和 `activity`，刷新页面即可查看结果。设置只在当前页面会话中生效。

- 概览只把 `status` 为 `active` 的项目计入“进行中的项目”。资源总数是所有项目的 `resources` 之和，含已暂停和已归档的项目。
- 负责人按去掉首尾空格后的姓名去重，空白姓名不计入。同名负责人只计一次。要统计团队成员人数，请接入成员名单，按成员 ID 计数。
- 最近更新按 `updated`（`YYYY-MM-DD`）从新到旧列出前三个项目。筛选项目列表不会改变概览统计。
- 交付趋势单独统计每月完成的任务数。按月份（`YYYY-MM`）从早到晚填写 `activity`，在图表下方展开“每月完成量”即可核对数据。示例数据覆盖 2026 年 4 月至 9 月。
