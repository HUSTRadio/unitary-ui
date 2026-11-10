# 在线安装验证补齐 / Online consumer verification

2026-11-10，验证基于 `e9109464`。Node.js 为 24.22.1，pnpm 为 11.20.0。本次关闭插画交付中遗留的普通在线安装验证尾项。

## 参数诊断

上次限时重试传入了 `--config.fetch-retries=0 --config.fetch-timeout=20000`。在隔离的 pnpm 副本中添加观察点后，实际 timeout 类型为字符串，64 个验证任务都停在发出网络请求之前。Node.js 的 `AbortSignal.timeout("20000")` 抛出 `ERR_INVALID_ARG_TYPE`。该调用在 pnpm 的异步 retry 回调中、网络异常捕获之外，外层验证 Promise 持续等待。

这是本会话限时诊断参数引入的问题。改为正式数值选项 `--fetch-retries=0 --fetch-timeout=20000` 后，未改动的 pnpm 完成 251 项供应链验证，验证耗时 4,223ms，进程退出 0。

另以默认网络参数、独立空 metadata cache 和未改动的 pnpm 再次运行，251 项供应链验证耗时 4,597ms，进程退出 0。正常路径当前恢复通过。更早一次使用默认参数的超时保留为历史失败，其唯一原因尚无足够证据。

## 普通模板路径

执行仓库现有 `node scripts/test-template-package.mjs`，使用既有在线安装参数。安装保持 frozen lockfile、正常供应链验证和公开 registry。

dashboard、docs、homepage 三个独立消费者均完成在线安装、类型检查与生产构建，并通过 portable-package 浏览器检查。浏览器记录为 3 项通过、0 重试、0 跳过、0 错误。完整脚本退出 0。三个消费者均使用同一实际 tarball，其完整性为 `sha512-QMa1fRnM6ah4BkgjfJ62NIeyJG8FyhTEy/SCK+19+PyVKrDVVMHSf8wPai8WUhpmX5C90gixX8emIlzZCoO0bw==`。

诊断副本、观察点和完整命令日志留在本地 scratch。提交内容为验证记录，任务路径规划另行复核。当前进行中的素材审阅文件单独处理。

## English

Verification on 2026-11-10 uses commit `e9109464`, Node.js 24.22.1 and pnpm 11.20.0. The outstanding normal online consumer checks now pass.

The previous bounded diagnostic passed numeric values through `--config.fetch-retries` and `--config.fetch-timeout`. An isolated instrumented pnpm copy showed a string timeout and 64 pending verification tasks before network dispatch. Node.js throws `ERR_INVALID_ARG_TYPE` for `AbortSignal.timeout("20000")`. This occurs outside the network catch inside an asynchronous retry callback, leaving the enclosing verification promise pending.

The session's diagnostic invocation introduced this problem. Using the typed options `--fetch-retries=0 --fetch-timeout=20000` with unmodified pnpm completed all 251 supply-chain entries in 4,223ms and exited 0. A separate run using default network options and a fresh metadata cache completed the same gate in 4,597ms and exited 0. The current normal path passes. The unique cause of an earlier default-options timeout remains unproven.

The existing `node scripts/test-template-package.mjs` then passed with its normal online arguments. All three isolated templates installed the actual tarball, passed type checking and production builds, and passed their portable-package browser cases. There were three passes, no retries, no skips and no errors. The complete script exited 0. The integrity above identifies the shared tarball. Local diagnostic copies and logs remain in scratch, while the separately active asset review follows its own verification and commit scope.
