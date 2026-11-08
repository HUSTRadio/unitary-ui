import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { runConsumerCommand } from "../lib/docs-package-consumer.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const assets = "src/vendor/hitu/characters";
const study = `${assets}/expressive-study`;
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
const node = (script, args) => runConsumerCommand(process.execPath, [path.join(root, script), ...args], root);
const rive = args => runConsumerCommand(process.env.RIVE_CLI || "rive", args, root);

/** Own the exact temporary directory, including cleanup after a failed subprocess. */
export async function withCharacterWorkspace(callback) {
  const parent = fs.realpathSync(os.tmpdir());
  const directory = fs.mkdtempSync(path.join(parent, "unitary-characters-"));
  try { return await callback(directory); }
  finally {
    assert.equal(fs.realpathSync(directory), directory);
    assert.equal(path.dirname(directory), parent);
    assert.ok(path.basename(directory).startsWith("unitary-characters-"));
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

/** Prepare every replacement before writing, and restore originals on failure. */
export function replaceCharacterFiles(files) {
  const replacements = files.map(([source, target]) => ({ target, bytes: fs.readFileSync(source),
    previous: fs.existsSync(target) ? fs.readFileSync(target) : null }));
  const written = [];
  try {
    for (const file of replacements) {
      written.push(file);
      fs.writeFileSync(file.target, file.bytes);
    }
  } catch (error) {
    for (const file of written.reverse()) {
      if (file.previous === null) fs.rmSync(file.target, { force: true });
      else fs.writeFileSync(file.target, file.previous);
    }
    throw error;
  }
}

function copy(relative, destination) {
  fs.cpSync(path.join(root, relative), destination, { recursive: true });
}

async function compile(project) {
  await rive([project, "--once"]);
  const build = path.join(project, "build");
  const files = fs.readdirSync(build).filter(file => file.endsWith(".riv"));
  assert.equal(files.length, 1, "Expected one compiled Rive animation");
  const output = path.join(build, files[0]);
  assert.ok(fs.statSync(output).size > 0, "Rive did not produce its native animation");
  return output;
}

async function stage(directory) {
  const project = path.join(directory, "project");
  fs.mkdirSync(project);
  for (const file of ["original-source", "2234581.svg", "rive.yaml"]) copy(`${study}/${file}`, path.join(project, file));
  await node("scripts/hitu/author-cc-character-study.mjs", [project]);
  const native = await compile(project);
  const lottie = path.join(directory, "lottie");
  await node("scripts/hitu/bake-cc-character-lottie.mjs", [native, lottie]);
  const walk = path.join(directory, "walk");
  fs.mkdirSync(walk);
  copy(`${assets}/haider-walk/walk-native.json`, path.join(walk, "walk-native.json"));
  await node("scripts/hitu/author-haider-transitions.mjs", [walk]);
  const wavePoster = path.join(directory, "poster.png");
  await node("scripts/hitu/render-character-poster.mjs", ["--source", path.join(lottie, "wave-vector.json"), "--output", wavePoster]);
  await node("scripts/hitu/render-character-poster.mjs", ["--walk", "--source", path.join(walk, "walk-sequence.json"), "--output", path.join(walk, "poster.png")]);
  const man = path.join(directory, "man");
  fs.mkdirSync(man);
  copy(`${assets}/poritos-walk/walk-native.json`, path.join(man, "walk-native.json"));
  copy(`${assets}/poritos-walk/motion-profile.json`, path.join(man, "motion-profile.json"));
  await node("scripts/hitu/author-poritos-casual-walk.mjs", [man]);
  await node("scripts/hitu/author-haider-transitions.mjs", [man, "Poritos Roy casual walk with fades", "man-walk-sequence.json", "walk-casual.json"]);
  await node("scripts/hitu/render-character-poster.mjs", ["--walk", "--source", path.join(man, "man-walk-sequence.json"), "--output", path.join(man, "poster.png")]);
  const files = [
    [path.join(project, "scene.rml"), `${study}/scene.rml`],
    [path.join(project, "authoring-metrics.json"), `${study}/authoring-metrics.json`],
    [path.join(lottie, "wave-vector.json"), `${assets}/lottie-study/wave-vector.json`],
    [wavePoster, `${assets}/poster.png`],
    ...["walk-sequence.json", "authoring.json", "poster.png"].map(file => [path.join(walk, file), `${assets}/haider-walk/${file}`]),
    ...["walk-casual.json", "man-walk-sequence.json", "authoring.json", "poster.png"].map(file => [path.join(man, file), `${assets}/poritos-walk/${file}`]),
  ].map(([source, target]) => [source, path.join(root, target)]);
  return { files, native, project };
}

export async function characterTools(command, { previews = false } = {}) {
  assert.ok(["build", "check", "export-rev"].includes(command), "Expected build, check or export-rev");
  assert.ok(!previews || command === "build", "--previews is available with build only");
  const version = await rive(["--version"]);
  assert.match(version, /\b1\.7\.0\b/, "Character authoring requires Rive CLI 1.7.0");
  return withCharacterWorkspace(async directory => {
    if (command === "export-rev") {
      await rive(["whoami"]);
      const project = path.join(directory, "project");
      fs.mkdirSync(project);
      for (const file of ["scene.rml", "2234581.svg", "rive.yaml"]) copy(`${study}/${file}`, path.join(project, file));
      const rev = path.join(directory, "hello-corrected.rev");
      await rive([project, "--once", `--rev=${rev}`]);
      assert.ok(fs.statSync(rev).size > 0, "Rive did not export the editable REV");
      const imported = path.join(directory, "reimported");
      await rive(["create", imported, `--from-rev=${rev}`]);
      const native = await compile(imported);
      const baked = path.join(directory, "roundtrip");
      await node("scripts/hitu/bake-cc-character-lottie.mjs", [native, baked]);
      const wave = fs.readFileSync(path.join(baked, "wave-vector.json"));
      assert.deepEqual(wave, fs.readFileSync(path.join(root, assets, "lottie-study/wave-vector.json")), "REV round-trip changed the accepted wave");
      const provenanceFile = path.join(root, study, "provenance.json");
      const provenance = JSON.parse(fs.readFileSync(provenanceFile));
      const bytes = fs.readFileSync(rev);
      provenance.greetingCorrection.editorRev = {
        file: "exports/hello-corrected.rev", bytes: bytes.length, sha256: sha(bytes),
        sourceSha256: sha(fs.readFileSync(path.join(root, study, "scene.rml"))),
        roundtripWaveSha256: sha(wave),
        validation: "Reimported REV, compiled native scene, and baked wave vectors byte-identical to the current production wave",
      };
      const metadata = path.join(directory, "provenance.json");
      fs.writeFileSync(metadata, JSON.stringify(provenance, null, 2) + "\n");
      replaceCharacterFiles([[rev, path.join(root, study, "exports/hello-corrected.rev")], [metadata, provenanceFile]]);
      console.log("Exported editable REV and verified byte-identical wave round-trip");
      return;
    }
    const generated = await stage(directory);
    if (command === "check") {
      for (const [source, target] of generated.files) assert.deepEqual(fs.readFileSync(source), fs.readFileSync(target), `Generated character drift: ${path.relative(root, target)}`);
      console.log(`Character sources, vectors and posters match (${generated.files.length} files)`);
      return;
    }
    const provenanceFile = path.join(root, study, "provenance.json");
    const provenance = JSON.parse(fs.readFileSync(provenanceFile));
    provenance.sourceSha256 = sha(fs.readFileSync(path.join(generated.project, "scene.rml")));
    provenance.greetingCorrection.sha256 = sha(fs.readFileSync(generated.native));
    if (provenance.greetingCorrection.editorRev?.sourceSha256 !== provenance.sourceSha256) delete provenance.greetingCorrection.editorRev;
    const metadata = path.join(directory, "provenance.json");
    fs.writeFileSync(metadata, JSON.stringify(provenance, null, 2) + "\n");
    const replacements = [...generated.files,
      [generated.native, path.join(root, study, "exports/hello-shoulder-study.riv")], [metadata, provenanceFile]];
    if (previews) {
      const stagedRoot = path.join(directory, "preview-sources");
      for (const [source, target] of generated.files) {
        const staged = path.join(stagedRoot, path.relative(root, target));
        fs.mkdirSync(path.dirname(staged), { recursive: true });
        fs.copyFileSync(source, staged);
      }
      const media = path.join(directory, "previews");
      await node("scripts/hitu/render-character-previews.mjs", ["--source-root", stagedRoot, "--output", media]);
      for (const name of fs.readdirSync(media)) replacements.push([path.join(media, name), path.join(root, "images/hitu-characters", name)]);
    }
    replaceCharacterFiles(replacements);
    console.log("Built current character sources, vectors and posters");
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await characterTools(process.argv[2], { previews: process.argv.includes("--previews") });
}
