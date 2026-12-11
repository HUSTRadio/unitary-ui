# 测试指南

在仓库根目录运行测试。改动集中在一个组件时，先运行对应测试文件。下面以 Button 为例。

```sh
pnpm run test -- tests/button-api.test.ts
```

## 选测试工具

- **Vitest** 适合纯函数、设计变量、公开 API 和可用 jsdom 验证的组件行为。测试放在 `tests/*.test.{ts,tsx}`。图像审计和台账测试在 `tests/audit/`。需要读取组件文档页源码时，复用 `tests/helpers/docs-page-source.ts`。
- **Playwright** 适合实际浏览器中才能观察到的行为，例如滚动边界、浮层位置、触控目标和不同主题的计算样式。浏览器测试放在 `tests/e2e/`。添加布局断言时，读取真实元素的几何和样式。

## 跑全量或浏览器检查

要运行完整单测，先用 Python 3.12 安装图像审计依赖。

```sh
python -m pip install --requirement tests/audit/requirements.txt
pnpm run test
```

要检查文档站布局和交互，先安装浏览器，再运行检查。Playwright 会自行启动端口 5211 上的文档站并在结束后关闭它。

```sh
pnpm exec playwright install chromium firefox webkit
pnpm run test:docs-layout
```

布局汇总在 `.scratch/docs-layout-audit.json`，失败的截图和 trace 在 `.scratch/playwright-results/`。出现横向溢出时，可从报告中的页面、视口和元素入手定位原因。

如果一次修改涉及多个文件，可按[贡献指南](../docs/guides/contributing.md#改组件或样式)预览并运行本次改动的验证计划。
