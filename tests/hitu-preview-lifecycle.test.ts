import { spawnSync } from "node:child_process";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "..");
const moduleUrl = (file: string) => pathToFileURL(path.join(root, file)).href;

it.each(["startup", "failure", "timeout", "signal"])("releases owned preview resources after %s", mode => {
  // Run signal handling in a separate parent process, keeping Vitest isolated.
  const script = `
    import assert from 'node:assert/strict';
    import fs from 'node:fs';
    import path from 'node:path';
    import net from 'node:net';
    import {withCharacterWorkspace} from ${JSON.stringify(moduleUrl("scripts/hitu/character-tools.mjs"))};
    import {startDocsPreview} from ${JSON.stringify(moduleUrl("scripts/lib/docs-preview.mjs"))};
    import {runConsumerCommand} from ${JSON.stringify(moduleUrl("scripts/lib/docs-package-consumer.mjs"))};
    let owned, port, childPid;
    const mode=${JSON.stringify(mode)};
    await assert.rejects(withCharacterWorkspace(async directory=>{
      owned=directory;
      if(mode==='startup') return startDocsPreview(directory);
      fs.writeFileSync(path.join(directory,'index.html'),'preview');
      const preview=await startDocsPreview(directory);
      port=Number(new URL(preview.url).port);
      let signal;
      try {
        const pidFile=path.join(directory,'pid');
        const code="require('node:fs').writeFileSync("+JSON.stringify(pidFile)+",String(process.pid));"+
          (mode==='failure'?'process.exit(7)':'setInterval(()=>{},1000)');
        if(mode==='signal') signal=setTimeout(()=>process.emit('SIGTERM'),750);
        await runConsumerCommand(process.execPath,['-e',code],${JSON.stringify(root)},{},{timeoutMs:mode==='timeout'?750:5000});
      } finally {
        clearTimeout(signal);
        const pidFile=path.join(directory,'pid');
        if(fs.existsSync(pidFile)) childPid=Number(fs.readFileSync(pidFile,'utf8'));
        await preview.close();
      }
    }));
    assert.equal(fs.existsSync(owned),false);
    if(mode!=='startup') {
      assert.ok(childPid,'The command must actually start');
      assert.throws(()=>process.kill(childPid,0));
      const server=net.createServer();
      await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve)});
      await new Promise(resolve=>server.close(resolve));
    }
  `;
  const result = spawnSync(process.execPath, ["--input-type=module", "-e", script], { cwd: root, encoding: "utf8", timeout: 20_000, windowsHide: true });
  expect(result.stderr, result.stdout).toBe("");
  expect(result.status, result.stdout).toBe(0);
}, 30_000);
