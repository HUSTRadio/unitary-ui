import { task } from "./lib/dev-shell.mjs";

try {
  const [action = "list", id, ...notes] = process.argv.slice(2);
  const result = await task(action, id, notes.join(" "), {
    token: process.env.DEV_SHELL_AGENT_TOKEN,
    port: process.env.DEV_SHELL_PORT,
  });
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
