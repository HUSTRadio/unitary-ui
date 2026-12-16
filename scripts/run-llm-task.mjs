#!/usr/bin/env node
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { loadRunnerConfig, resolveTask, validateAllTasks } from "./lib/llm-task-contract.mjs";
import { CONTEXT_PROVIDER_IDS, VALIDATORS, matchesAny, runTask } from "./lib/llm-task-runner.mjs";

import { assertPushedCheckout, pushedPaths, pushGit } from "./lib/pre-push-context.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VALIDATOR_IDS = Object.freeze(Object.keys(VALIDATORS));

function fail(message) {
  process.stderr.write(`[llm-task] ${message}\n`);
  process.exitCode = 1;
}

function validateRepositoryTasks() {
  return validateAllTasks(REPO_ROOT, {
    validatorIds: VALIDATOR_IDS,
    contextProviderIds: CONTEXT_PROVIDER_IDS,
  });
}

function dryRunMetadata(task, runnerConfig) {
  return {
    task: task.id,
    taskVersion: task.version,
    description: task.description,
    manifestPath: task.manifestPath,
    fragmentPaths: task.fragmentPaths,
    fragmentHashes: task.fragmentHashes,
    promptBundleHash: task.promptBundleHash,
    contextProvider: task.contextProvider,
    impactGlobs: task.impactGlobs,
    allowedWriteGlobs: task.allowedWriteGlobs,
    validators: task.validators,
    agent: {
      command: runnerConfig.agent.command,
      provider: runnerConfig.agent.provider,
      model: runnerConfig.agent.model,
      thinking: runnerConfig.agent.thinking,
    },
  };
}

function comparison(task, base) {
  const commit = (ref) =>
    pushGit(REPO_ROOT, ["rev-parse", "--verify", "--end-of-options", ref + "^{commit}"]).trim();
  const ref = {
    localRef: "HEAD",
    localSha: commit("HEAD"),
    remoteRef: "base",
    remoteSha: commit(base),
  };
  const changedPaths = pushedPaths(REPO_ROOT, ref);
  const impactPaths = changedPaths.filter((file) => matchesAny(file, task.impactGlobs));
  return { mode: "manual-diff", refs: [{ ...ref, changedPaths, impactPaths }] };
}

async function main(argv) {
  if (argv.length === 1 && argv[0] === "list") {
    for (const task of validateRepositoryTasks()) {
      process.stdout.write(`${task.id}\tv${task.version}\t${task.description}\n`);
    }
    return;
  }

  if (argv.length === 1 && argv[0] === "check") {
    const tasks = validateRepositoryTasks();
    process.stdout.write(`validated ${tasks.length} LLM task${tasks.length === 1 ? "" : "s"}\n`);
    return;
  }

  const [taskId, mode, ...options] = argv;
  if (options[0] === "--") options.shift();
  if (
    argv.length < 2 ||
    (options.length &&
      (options.length !== 2 ||
        options[0] !== "--base" ||
        !options[1] ||
        options[1].startsWith("-")))
  ) {
    throw new Error(
      "usage: run-llm-task.mjs list | check | <task-id> (--dry-run | --manual) [--base <ref>]",
    );
  }

  if (mode !== "--dry-run" && mode !== "--manual") {
    throw new Error(`unknown option for ${taskId}: ${mode}`);
  }

  validateRepositoryTasks();
  const task = resolveTask(REPO_ROOT, taskId);
  const runnerConfig = loadRunnerConfig(REPO_ROOT);

  const scope = options.length ? comparison(task, options[1]) : undefined;
  if (mode === "--dry-run") {
    process.stdout.write(
      `${JSON.stringify({ ...dryRunMetadata(task, runnerConfig), scope }, null, 2)}\n`,
    );
    return;
  }

  if (scope) {
    if (!scope.refs[0].impactPaths.length) {
      process.stderr.write("[llm-task] No documentation inputs changed. Skipping agent.\n");
      return;
    }
    assertPushedCheckout(
      REPO_ROOT,
      scope.refs,
      (file) => matchesAny(file, task.impactGlobs) || matchesAny(file, task.allowedWriteGlobs),
    );
  }
  const result = await runTask({
    repoRoot: REPO_ROOT,
    resolvedTask: task,
    runnerConfig,
    runtimeContext: scope ?? {
      mode: "manual",
      note: "No push context is available. Review the documentation tree for drift.",
    },
  });
  if (result.status === 2) {
    process.stderr.write(
      `[llm-task] ${task.id} updated allowlisted files; review and commit them manually:\n${result.changedPaths
        .map((file) => `  ${file}`)
        .join("\n")}\n`,
    );
    process.exitCode = 2;
    return;
  }
  process.stderr.write(`[llm-task] ${task.id} completed with no documentation drift.\n`);
}

const rawArgs = process.argv.slice(2);
const args = rawArgs[0] === "--" ? rawArgs.slice(1) : rawArgs;

main(args).catch((error) => fail(error.message));
