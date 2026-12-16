#!/usr/bin/env node
import { spawn } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import {
  affectsPush,
  classifyScreenshotImpact,
  documentationPlan,
} from "./lib/pre-push-classifier.mjs";
import {
  assertPushedCheckout,
  parsePushedRefs,
  pushedPaths,
  pushGit,
  worktreeChanges,
} from "./lib/pre-push-context.mjs";
import {
  leasePackageLockProcess,
  packageLockEnvironment,
  withPackageLock,
} from "./lib/package-script-lock.mjs";

const ROOT = process.cwd();
const SCRIPT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ZERO_SHA = /^0+$/;
const SKIP_ENV = "UNITARY_DOCS_HOOK_SKIP";
const TEST_MODE = process.env.NODE_ENV === "test" && process.env.UNITARY_PRE_PUSH_TEST_MODE === "1";
const SCREENSHOT_SCRIPT =
  TEST_MODE && process.env.UNITARY_PRE_PUSH_SCREENSHOT_SCRIPT
    ? path.resolve(process.env.UNITARY_PRE_PUSH_SCREENSHOT_SCRIPT)
    : path.join(SCRIPT_ROOT, "scripts", "capture-readme-screenshots.mjs");
const LOCKED_SCRIPT = path.join(SCRIPT_ROOT, "scripts", "run-locked-script.mjs");

// No remote URLs, Git overrides, agent configuration or account credentials.
function checkEnvironment() {
  const environment = packageLockEnvironment();
  const allowed =
    /^(?:PATH|PATHEXT|SYSTEMROOT|WINDIR|COMSPEC|HOME|USERPROFILE|APPDATA|LOCALAPPDATA|TEMP|TMP|TMPDIR|LANG|LC_ALL|LC_CTYPE|LC_MESSAGES|LC_TIME|LC_NUMERIC|TZ|TERM|NO_COLOR|FORCE_COLOR|XDG_CACHE_HOME|PLAYWRIGHT_BROWSERS_PATH|CI|UNITARY_PACKAGE_LOCKS)$/i;
  return Object.fromEntries(
    Object.entries(environment).filter(
      ([key]) => allowed.test(key) || (TEST_MODE && /^(?:FAKE_|GATE_NAME$)/.test(key)),
    ),
  );
}

function printRecovery(missing, steps) {
  process.stderr.write(
    [
      `[pre-push] 未完成：${missing}`,
      "[pre-push] 要继续推送，请执行：",
      ...steps.map((step, index) => `  ${index + 1}. ${step}`),
      "",
    ].join("\n"),
  );
}

function fail(message, options = {}) {
  const {
    status = 1,
    missing = "pre-push 自动检查没有完成",
    steps = [
      "阅读上方错误并修复对应问题",
      "pnpm run docs:readme:screenshots:check",
      "修复后重新执行 git push",
    ],
  } = options;
  process.stderr.write(`[pre-push] ${message}\n`);
  printRecovery(missing, steps);
  process.exit(status);
}

function git(args) {
  return pushGit(ROOT, args);
}

function commitMessages(ref) {
  if (ZERO_SHA.test(ref.localSha)) return [];
  const range = ZERO_SHA.test(ref.remoteSha) ? ref.localSha : `${ref.remoteSha}..${ref.localSha}`;
  return git(["log", "--format=%B%x1e", range])
    .split("\x1e")
    .map((message) => message.trim())
    .filter(Boolean);
}

async function runNode(script, args, options = {}) {
  const { input, ...spawnOptions } = options;
  const child = spawn(process.execPath, [script, ...args], {
    cwd: ROOT,
    env: checkEnvironment(),
    ...spawnOptions,
  });
  const release = child.pid ? leasePackageLockProcess(child.pid) : () => {};
  let stdout = "";
  let stderr = "";
  child.stdout?.on("data", (chunk) => {
    stdout += chunk;
  });
  child.stderr?.on("data", (chunk) => {
    stderr += chunk;
  });
  child.stdin?.on("error", (error) => {
    if (error.code !== "EPIPE") throw error;
  });
  child.stdin?.end(input);
  const interrupt = () => child.kill("SIGINT");
  const terminate = () => child.kill("SIGTERM");
  process.on("SIGINT", interrupt);
  process.on("SIGTERM", terminate);
  try {
    return await new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("close", (status, signal) =>
        resolve({
          status: status ?? (signal === "SIGINT" ? 130 : 143),
          stdout,
          stderr,
        }),
      );
    });
  } finally {
    process.removeListener("SIGINT", interrupt);
    process.removeListener("SIGTERM", terminate);
    release();
  }
}

async function runScreenshotGate(context) {
  const decision = classifyScreenshotImpact(context);
  if (!decision.required) {
    const detail = decision.commitMatch ? "（检测到视觉 commit 信号，但无权威影响路径）" : "";
    process.stderr.write(`[pre-push] README 截图无影响，跳过浏览器检查${detail}。\n`);
    return;
  }

  process.stderr.write(
    `[pre-push] README 截图检查已触发（路径=${decision.pathMatch ? "yes" : "no"}, commit=${decision.commitMatch ? "yes" : "no"}）。\n`,
  );
  const check = await runNode(SCREENSHOT_SCRIPT, ["--check", "--update-on-drift"]);
  if (check.stdout) process.stderr.write(check.stdout);
  if (check.status === 0) return;
  if (check.status !== 2) {
    if (check.stderr) process.stderr.write(check.stderr);
    fail(`截图检查失败，状态 ${check.status ?? "error"}`, {
      missing: "README 截图漂移检查没有完成",
      steps: [
        "pnpm run docs:readme:screenshots:check",
        "根据检查输出修复页面、浏览器或截图生成问题",
        "修复后重新执行 git push",
      ],
    });
  }

  if (check.stderr) process.stderr.write(check.stderr);
  const managedChanges = worktreeChanges(ROOT).filter(({ file }) =>
    /^(?:README(?:\.en)?\.md|images\/styleguide\/.+\.png)$/.test(file),
  );
  if (managedChanges.length === 0) {
    // 没有实际改动时不能要求空提交；只读复核仍失败则报告不稳定。 / Never request an empty commit.
    process.stderr.write("[pre-push] 截图更新后无实际改动，正在只读复核。\n");
    const verify = await runNode(SCREENSHOT_SCRIPT, ["--check"]);
    if (verify.stdout) process.stderr.write(verify.stdout);
    if (verify.stderr) process.stderr.write(verify.stderr);
    if (verify.status === 0) return;
    fail(`截图复核失败，状态 ${verify.status ?? "error"}`, {
      missing: "截图结果不稳定或复核没有完成，当前没有可提交的截图变更",
      steps: [
        "pnpm run docs:readme:screenshots:check",
        "根据输出检查图片加载、字体与页面渲染是否稳定",
        "修复后重新执行 git push",
      ],
    });
  }

  process.stderr.write("[pre-push] README 截图已更新，本次 push 已中止。\n");
  printRecovery("生成后的 README 截图尚未提交", [
    "git status --short",
    "git add README.md README.en.md images/styleguide",
    'git commit -m "docs: 更新 README 示例截图"',
    "提交后重新执行 git push",
  ]);
  process.exit(2);
}

async function runDocsGate(paths, input) {
  const plan = documentationPlan(paths);
  const checks = [];
  if (plan.tasks) checks.push(["本地任务配置（不调用模型）", "llm", "check"]);
  if (plan.tests.length) checks.push(["文档契约", "test", ...plan.tests]);
  if (plan.corpus) checks.push(["文档语料", "docs:llm:check", "--reuse-verified"]);

  for (const [label, name, ...args] of checks) {
    const command =
      name === "llm"
        ? [path.join(SCRIPT_ROOT, "scripts/run-llm-task.mjs"), ...args]
        : [LOCKED_SCRIPT, name, ...args];
    const [script, ...argv] = command;
    process.stderr.write(`[pre-push] 正在校验${label}。\n`);
    const testAdapter = TEST_MODE && process.env.UNITARY_PRE_PUSH_DOCS_ADAPTER;
    // A missing Vitest filter can be silently ignored if another filter matches.
    if (!testAdapter && name === "test") {
      for (const file of args) {
        if (!lstatSync(file, { throwIfNoEntry: false })?.isFile()) {
          fail(`缺少文档契约测试：${file}`, {
            missing: "文档契约测试文件不完整",
            steps: ["恢复该测试或更新门禁中的测试路径", "审查并提交后重新执行 git push"],
          });
        }
      }
    }
    const result = await runNode(testAdapter || script, argv, {
      input: testAdapter ? input : undefined,
      stdio: ["pipe", "inherit", "inherit"],
    });
    if (result.status === 0) continue;
    const recovery =
      name === "docs:llm:check"
        ? [
            "确认出现语料漂移后运行 pnpm run docs:llm:generate，浏览器或构建错误请先修复",
            "pnpm run docs:llm:check",
          ]
        : [["pnpm run", name, "--", ...args].join(" ")];
    if (name === "test" && plan.corpus) {
      recovery.push("若语料已过期，运行 pnpm run docs:llm:generate 和 pnpm run docs:llm:check");
    }
    fail(`${label}检查失败，状态 ${result.status}`, {
      missing: `${label}校验没有完成`,
      steps: [
        "查看上方失败详情，运行 git status --short 核对改动",
        ...recovery,
        "修复并提交后重新执行 git push",
      ],
    });
  }
}

async function main() {
  if (
    !TEST_MODE &&
    (process.env.UNITARY_PRE_PUSH_SCREENSHOT_SCRIPT || process.env.UNITARY_PRE_PUSH_DOCS_ADAPTER)
  ) {
    fail("runner overrides are test-only", {
      missing: "测试专用 runner override 尚未移除",
      steps: [
        "清除 UNITARY_PRE_PUSH_SCREENSHOT_SCRIPT 与 UNITARY_PRE_PUSH_DOCS_ADAPTER",
        "重新执行 git push",
      ],
    });
  }
  if (process.env[SKIP_ENV] === "1") {
    process.stderr.write(
      "[pre-push] ⚠️ UNITARY_DOCS_HOOK_SKIP=1：已跳过截图与文档检查；这不代表验证通过。\n",
    );
    return;
  }

  const input = readFileSync(0, "utf8");
  return withPackageLock(ROOT, "pre-push", () => checkPush(input));
}

async function checkPush(input) {
  const refs = parsePushedRefs(input);
  if (refs.length === 0) {
    process.stderr.write("[pre-push] 没有待推送的 ref，跳过检查。\n");
    return;
  }

  const paths = new Set();
  const commits = [];
  const affectedRefs = [];
  for (const ref of refs) {
    const changed = pushedPaths(ROOT, ref);
    for (const file of changed) paths.add(file);
    if (changed.some(affectsPush)) affectedRefs.push(ref);
    commits.push(...commitMessages(ref));
  }

  assertPushedCheckout(ROOT, affectedRefs, affectsPush);
  await runScreenshotGate({ changedPaths: [...paths].sort(), commits });
  assertPushedCheckout(ROOT, affectedRefs, affectsPush);
  await runDocsGate([...paths], input);
  assertPushedCheckout(ROOT, affectedRefs, affectsPush);
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  const refInputError = /(?:ref record|object id|ref 更新记录)/i.test(message);
  const checkoutError = /(?:pushed commit does not match HEAD|worktree has tracked changes)/.test(
    message,
  );
  fail(message, {
    missing: "pre-push 自动检查没有完成",
    steps: checkoutError
      ? [
          "git status --short",
          "保存或提交当前改动，确保检出的 HEAD 就是待推送的提交；不同提交的 refs 请分别推送",
          "切换到对应提交后重新执行 git push",
        ]
      : refInputError
        ? [
            "通过 git push 触发 hook，不要手动构造 ref 输入",
            "如果正常 git push 仍出现该错误，执行 pnpm run hooks:install 后重试",
          ]
        : [
            "阅读上方错误并修复对应问题",
            "pnpm run docs:readme:screenshots:check",
            "修复后重新执行 git push",
          ],
  });
});
