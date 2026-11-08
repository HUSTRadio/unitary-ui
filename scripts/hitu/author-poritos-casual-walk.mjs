import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";

const root = path.resolve(import.meta.dirname, "../..");
const directory = path.resolve(process.argv[2] ?? path.join(root, "src/vendor/hitu/characters/poritos-walk"));
const require = createRequire(import.meta.url);
const drawingBytes = fs.readFileSync(path.join(directory, "walk-native.json"));
const referenceBytes = fs.readFileSync(path.join(root, "src/vendor/hitu/characters/haider-walk/walk-native.json"));
const profile = JSON.parse(fs.readFileSync(path.join(directory, "motion-profile.json")));
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
assert.equal(hash(drawingBytes), profile.drawingSha256, "The pinned Poritos drawing changed");
assert.equal(hash(referenceBytes), profile.referenceSha256, "The pinned Haider motion changed");
const drawing = JSON.parse(drawingBytes), reference = JSON.parse(referenceBytes);
const rest = profile.rest;

// Sample the reference's rendered hierarchy, including its nested arm transforms.
// Joint trajectories remain offline authoring data in the generated Lottie file.
const browser = await chromium.launch({ headless: true });
let referencePoses;
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 1100 } });
  await page.setContent(`<div id="stage" style="width:${reference.w}px;height:${reference.h}px"></div>`);
  await page.addScriptTag({ content: fs.readFileSync(require.resolve("lottie-web/build/player/lottie_light.min.js"), "utf8") });
  referencePoses = await page.evaluate(async ({ data, step, cycle }) => {
    const player = lottie.loadAnimation({ renderer: "svg", container: document.querySelector("#stage"),
      animationData: data, autoplay: false, loop: false });
    await new Promise((resolve, reject) => {
      player.addEventListener("DOMLoaded", resolve);
      player.addEventListener("data_failed", () => reject(new Error("Reference animation failed")));
    });
    const poses = [];
    for (let frame = 0; frame < cycle; frame += step) {
      player.goToAndStop(frame, true);
      const joints = {};
      for (const element of player.renderer.elements) {
        if (![3, 4, 5, 6, 7, 11, 15, 16, 17, 18].includes(element.data.ind)) continue;
        const matrix = element.layerElement.getCTM();
        const anchor = element.data.ks.a.k;
        const point = new DOMPoint(...anchor.slice(0, 2)).matrixTransform(matrix);
        joints[element.data.ind] = { point: [point.x, point.y], angle: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI };
      }
      poses.push({ frame, joints });
    }
    poses.push({ frame: cycle, joints: structuredClone(poses[0].joints) });
    player.destroy();
    return poses;
  }, { data: reference, step: profile.sampleStep, cycle: profile.cycleFrames });
} finally { await browser.close(); }

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const subtract = (a, b) => [a[0] - b[0], a[1] - b[1]];
const distance = (a, b) => Math.hypot(...subtract(a, b));
const angle = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
const rotate = (point, degrees) => {
  const radians = degrees * Math.PI / 180;
  return [point[0] * Math.cos(radians) - point[1] * Math.sin(radians),
    point[0] * Math.sin(radians) + point[1] * Math.cos(radians)];
};
const source = id => drawing.layers.find(layer => layer.ind === id);
const shoeAnchor = rotate(subtract(rest.ankle, rest.shoePosition), -rest.shoeRotation);
const shoe = source(14).shapes[0].it.find(item => item.ty === "sh").ks.k;
const shoeOutline = [];
for (let index = 0; index < shoe.v.length; index++) {
  const next = (index + 1) % shoe.v.length;
  for (let sample = 0; sample <= 16; sample++) {
    const t = sample / 16, u = 1 - t;
    shoeOutline.push(shoe.v[index].map((value, axis) => u ** 3 * value
      + 3 * u * u * t * (value + shoe.o[index][axis])
      + 3 * u * t * t * (shoe.v[next][axis] + shoe.i[next][axis]) + t ** 3 * shoe.v[next][axis]));
  }
}
const soleExtent = rotation => Math.max(...shoeOutline.map(point => rotate(subtract(point, shoeAnchor), rotation)[1]));

const upperArmLength = distance(rest.elbow, rest.shoulder);
const forearmLength = distance(rest.wrist, rest.elbow);
const thighLength = distance(rest.knee, rest.hip);
const calfLength = distance(rest.ankle, rest.knee);
const poses = referencePoses.map(({ joints }) => {
  const body = [profile.hip[0], profile.hip[1]
    + (joints[7].point[1] - referencePoses[0].joints[7].point[1]) * profile.legScale];
  const bodyPoint = point => add(body, rotate(subtract(point, rest.hip), profile.trunkRotation));
  const arm = (upper, lower, hand, shoulderRest) => {
    const shoulder = bodyPoint(shoulderRest);
    const upperAngle = angle(joints[upper].point, joints[lower].point) + profile.trunkRotation;
    const lowerAngle = angle(joints[lower].point, joints[hand].point) + profile.trunkRotation;
    const elbow = add(shoulder, rotate([upperArmLength, 0], upperAngle));
    const wrist = add(elbow, rotate([forearmLength, 0], lowerAngle));
    return { shoulder, elbow, wrist,
      upper: upperAngle - angle(rest.shoulder, rest.elbow),
      lower: lowerAngle - angle(rest.elbow, rest.wrist),
      hand: joints[hand].angle + profile.trunkRotation + 11 };
  };
  const leg = footId => {
    const referenceHip = add(joints[7].point, [13, 0]);
    const foot = joints[footId].angle * profile.shoePitchScale + rest.flatShoeRotation;
    const ankle = [body[0] + (joints[footId].point[0] - referenceHip[0]) * profile.legScale,
      profile.ground + (profile.referenceAnkle - profile.referenceGround) * profile.legScale
      + (joints[footId].point[1] - profile.referenceAnkle) * profile.legScale * profile.swingLiftScale];
    ankle[1] = Math.min(ankle[1], profile.ground - soleExtent(foot));
    const vector = subtract(ankle, body);
    const reach = Math.min(Math.hypot(...vector), thighLength + calfLength - 0.01);
    const bend = Math.acos(Math.max(-1, Math.min(1,
      (thighLength ** 2 + reach ** 2 - calfLength ** 2) / (2 * thighLength * reach))));
    const direction = Math.atan2(vector[1], vector[0]) - bend;
    const knee = add(body, [thighLength * Math.cos(direction), thighLength * Math.sin(direction)]);
    return { hip: body, knee, ankle, foot,
      upper: angle(body, knee) - angle(rest.hip, rest.knee),
      lower: angle(knee, ankle) - angle(rest.knee, rest.ankle) };
  };
  return { body, head: bodyPoint([471.309, 202.817]), neck: bodyPoint([471.577, 214.703]),
    headRotation: joints[3].angle + profile.trunkRotation + profile.headRotationOffset,
    nearArm: arm(5, 4, 6, rest.shoulder), farArm: arm(17, 16, 18, rest.farShoulder),
    nearLeg: leg(11), farLeg: leg(15) };
});

const round = value => Math.round(value * 1e4) / 1e4;
const track = values => ({ a: 1, k: values.map((value, index) => ({ t: referencePoses[index].frame,
  s: (Array.isArray(value) ? value : [value]).map(round), i: { x: [1], y: [1] }, o: { x: [0], y: [0] } })) });
const layer = (id, name, shapes, anchor, positions, rotations) => ({
  ddd: 0, ind: id, ty: 4, nm: name, sr: 1,
  ks: { o: { a: 0, k: 100 }, p: track(positions.map(point => [...point, 0])),
    a: { a: 0, k: [...anchor, 0] }, r: track(rotations), s: { a: 0, k: [100, 100, 100] } },
  shapes: structuredClone(shapes), ip: 0, op: profile.cycleFrames + 1, st: 0, bm: 0,
});
const part = (id, name, shapes, anchor, chain, joint, rotation) => layer(id, name, shapes, anchor,
  poses.map(pose => pose[chain][joint]), poses.map(pose => pose[chain][rotation]));
// Overlap caps retain rounded cloth contours when the separated pieces rotate.
const cap = (id, name, positions, diameter, color) => layer(id, name,
  [{ ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [diameter, diameter] }, d: 1 },
    { ty: "fl", c: { a: 0, k: color }, o: { a: 0, k: 100 }, r: 1 }],
  [0, 0], positions, poses.map(() => 0));
const armAnchor = point => add(point, [8, -26]);
const upperSleeve = [source(3).shapes[0].it[1]];
const lowerSleeve = [source(3).shapes[0].it[0]];
const handDrawing = [source(3).shapes[1]];
const armLayers = (id, chain) => [
  part(id, `${chain} hand`, handDrawing, armAnchor(rest.wrist), chain, "wrist", "hand"),
  part(id + 1, `${chain} forearm`, lowerSleeve, armAnchor(rest.elbow), chain, "elbow", "lower"),
  part(id + 2, `${chain} upper arm`, upperSleeve, armAnchor(rest.shoulder), chain, "shoulder", "upper"),
  cap(id + 3, `${chain} elbow`, poses.map(pose => pose[chain].elbow), 45, [0.09411764, 0.1607843, 1, 1]),
];
const legLayers = (id, chain) => [
  part(id, `${chain} shoe`, source(14).shapes, shoeAnchor, chain, "ankle", "foot"),
  part(id + 1, `${chain} calf`, source(16).shapes, rest.knee, chain, "knee", "lower"),
  part(id + 2, `${chain} thigh`, source(19).shapes, [-20, -84], chain, "hip", "upper"),
  cap(id + 3, `${chain} knee`, poses.map(pose => pose[chain].knee), 51, [0, 0, 0.481783926, 1]),
];
const torso = layer(6, "Upright torso", source(6).shapes, subtract(rest.hip, [454.32, 341.458]),
  poses.map(pose => pose.body), poses.map(() => profile.trunkRotation));
const neck = layer(5, "Neck", source(5).shapes, [0, 0], poses.map(pose => pose.neck), poses.map(() => profile.trunkRotation));
const head = layer(13, "Head", source(13).shapes, [-22.5, 41], poses.map(pose => pose.head), poses.map(pose => pose.headRotation));
const foldOffset = rotate(subtract(source(4).ks.p.k, rest.hip), profile.trunkRotation);
const torsoFold = layer(4, "Torso fold", source(4).shapes, [0, 0],
  poses.map(pose => add(pose.body, foldOffset)), poses.map(() => profile.trunkRotation));
const animation = { ...drawing, fr: profile.fps, ip: 0, op: profile.cycleFrames,
  nm: "Poritos Roy artwork with Haider Irshad casual gait",
  layers: [...armLayers(30, "nearArm"), torsoFold, neck, torso,
    ...drawing.layers.filter(item => item.parent === 13), head,
    ...legLayers(50, "nearLeg"), ...legLayers(60, "farLeg"), ...armLayers(40, "farArm")] };
fs.writeFileSync(path.join(directory, "walk-casual.json"), JSON.stringify(animation));
console.log("Authored Poritos casual walk from the pinned Haider joint trajectories");
