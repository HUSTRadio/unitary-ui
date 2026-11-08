import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { expect, it } from "vitest";
import { DOMParser } from "@xmldom/xmldom";
import { contours, readSvg } from "../scripts/hitu/svg.mjs";
import { strideFoot, wavePose, footTarget, footContacts, walkPose, rigs, length } from "../scripts/hitu/rigs.mjs";

it("reproduces both editable RML rigs and static posters from the curated vectors", () => {
  const result = spawnSync(process.execPath, ["scripts/build-illustration-characters.mjs", "--check"], { encoding: "utf8" });
  expect(result.stderr).toBe(""); expect(result.status).toBe(0);
  const manifest = JSON.parse(readFileSync("src/vendor/hitu/characters/manifest.json", "utf8"));
  expect(manifest.scripts).toBe(false);
  expect(manifest.actions).toEqual({ wave: { artboard: "Wave", duration: 1.4, cycle: 1.4 }, walk: { artboard: "Walk", duration: 1.4, cycle: 1 } });
});

it("preserves curved closed contours and inherited clipping when converting vector parts", () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="c"><path d="M0 0H9V9Z"/></clipPath></defs><g data-part="hand" fill="#FFFFFF" transform="translate(2 3)" clip-path="url(#c)"><path id="p" d="M0 0Q3 6 6 0Z"/></g></svg>';
  const [shape] = readSvg(svg);
  expect(shape.part).toBe("hand"); expect(shape.fill).toBe("#FFFFFF");
  expect(shape.clips[0]).toContain("M2 3");
  const [path] = contours(shape.d);
  expect(path.closed).toBe(true); expect(path.vertices).toHaveLength(2);
  expect(path.vertices[0].out).toEqual([4, 7]);
  expect(path.vertices[1].in).toEqual([6, 7]);
});

it("keeps planted-foot translation proportional to the ground, with continuous loop velocity", () => {
  for (let phase = 0.1; phase < 0.5; phase += 0.05) expect(strideFoot(phase + 0.01).x - strideFoot(phase).x).toBeCloseTo(-2, 8);
  const h = 1e-5;
  const before = (strideFoot(1 - h).x - strideFoot(1 - 2*h).x) / h;
  const after = (strideFoot(h).x - strideFoot(0).x) / h;
  expect(before).toBeCloseTo(after, 0);
  expect(strideFoot(1).lift).toBe(0);
  expect(wavePose(1.4).farUpperArm).toBeCloseTo(wavePose(0).farUpperArm);
  expect(wavePose(1.4).farForearm).toBeCloseTo(wavePose(0).farForearm);
});

it("plants the heel, sole and toe through the support phase instead of sliding the ankle", () => {
  for (const [from, to, anchor] of [[0.01, 0.07, footContacts.heel], [0.12, 0.30, footContacts.heel], [0.38, 0.59, footContacts.toe]] as const) {
    const contacts = [from, to].map(phase => {
      const target = footTarget(phase);
      const [x, y] = anchor;
      return { x: target.x + x * Math.cos(target.rotation) - y * Math.sin(target.rotation), y: target.y + x * Math.sin(target.rotation) + y * Math.cos(target.rotation) };
    });
    expect(contacts[0].y).toBeCloseTo(853, 8);
    expect(contacts[1].y).toBeCloseTo(853, 8);
    expect(contacts[1].x - contacts[0].x).toBeCloseTo(-200 * (to - from), 8);
  }
  expect(footTarget(0).rotation).toBeLessThan(0);
  expect(footTarget(0.4).rotation).toBeGreaterThan(0);
  expect(strideFoot(0.70).lift).toBeGreaterThan(strideFoot(0.83).lift * 2);
});

it("keeps airborne ankle velocity continuous when the foot rolls through level", () => {
  let low = 0.7, high = 0.9;
  for (let i = 0; i < 50; i++) {
    const mid = (low + high) / 2;
    if (footTarget(mid).rotation > 0) low = mid; else high = mid;
  }
  const t = (low + high) / 2, h = 1e-5;
  const before = (footTarget(t).y - footTarget(t - h).y) / h;
  const after = (footTarget(t + h).y - footTarget(t).y) / h;
  expect(Math.abs(before - after)).toBeLessThan(0.1);
  for (const t of [0.25, 0.75]) {
    const before = (walkPose(t).farForearm - walkPose(t - h).farForearm) / h;
    const after = (walkPose(t + h).farForearm - walkPose(t).farForearm) / h;
    expect(Math.abs(before - after)).toBeLessThan(0.005);
  }
});

it("extends the loaded knee and folds early in swing without exceeding either leg's reach", () => {
  const knees: { phase: number; flexion: number }[] = [];
  for (let frame = 0; frame <= 600; frame++) {
    const t = frame / 600, pose = walkPose(t);
    for (const [dx, offset] of [[13, 0], [-13, 0.5]]) {
      const target = footTarget(t + offset, 225 + dx);
      const hip = [225 + dx * Math.cos(pose.pelvis), pose.hipY + dx * Math.sin(pose.pelvis)];
      const reach = Math.hypot(target.x - hip[0], target.y - hip[1]);
      expect(reach).toBeLessThan(275);
      const flexion = 180 - Math.acos((135 ** 2 + 140 ** 2 - reach ** 2) / (2 * 135 * 140)) * 180 / Math.PI;
      knees.push({ phase: (t + offset) % 1, flexion });
    }
  }
  const midstance = knees.filter(knee => knee.phase >= 0.25 && knee.phase <= 0.35);
  expect(Math.max(...midstance.map(knee => knee.flexion))).toBeLessThan(15);
  const peak = knees.toSorted((a, b) => b.flexion - a.flexion)[0];
  expect(peak.phase).toBeGreaterThan(0.65); expect(peak.phase).toBeLessThan(0.76);
  expect(peak.flexion).toBeGreaterThan(50); expect(peak.flexion).toBeLessThan(65);
  const pose = walkPose(0);
  expect(pose.farUpperArm).toBeGreaterThan(1.50);
  expect(pose.nearUpperArm).toBeLessThan(1.68);
});

it("turns the palm toward the viewer only while greeting and restores the relaxed side hand", () => {
  expect(wavePose(0).palm).toBe(0);
  expect(wavePose(0.6).palm).toBe(1);
  expect(wavePose(1.4).palm).toBe(0);
});

it("keeps the lowered greeting hand outside the skirt throughout the return", () => {
  const upper = rigs.wave.bones.find(bone => bone.name === "farUpperArm")!;
  const forearm = rigs.wave.bones.find(bone => bone.name === "farForearm")!;
  for (let frame = 0; frame <= 840; frame++) {
    const pose = wavePose(frame / 600);
    const shoulderX = 230 + 25 * Math.cos(pose.chest) + 92 * Math.sin(pose.chest);
    const shoulderY = 435 + 25 * Math.sin(pose.chest) - 92 * Math.cos(pose.chest);
    const wristX = shoulderX + length(upper) * Math.cos(pose.farUpperArm) + length(forearm) * Math.cos(pose.farForearm);
    const wristY = shoulderY + length(upper) * Math.sin(pose.farUpperArm) + length(forearm) * Math.sin(pose.farForearm);
    if (wristY > 445) expect(wristX).toBeGreaterThan(300);
  }
});

it("uses upward-arched closed smile lids and equally proportioned empty hands", () => {
  const shapes = readSvg(readFileSync("src/vendor/hitu/characters/designer.svg", "utf8"));
  for (const id of ["head-Stroke-49", "head-Stroke-51"]) {
    const shape = shapes.find(shape => shape.id === id)!;
    const [a, b] = contours(shape.d)[0].vertices;
    const midY = (a.y + 3 * a.out[1] + 3 * b.in[1] + b.y) / 8;
    expect(midY).toBeLessThan(Math.min(a.y, b.y) - 1);
  }
  const near = rigs.walk.bones.find(bone => bone.name === "nearHand")!;
  const far = rigs.walk.bones.find(bone => bone.name === "farHand")!;
  expect(length(far) / length(near)).toBeCloseTo(1, 3);
});

it("switches hand views edge-on without overlapping translucent fingers", () => {
  const doc = new DOMParser().parseFromString(readFileSync("src/vendor/hitu/characters/scene.rml", "utf8"), "text/xml");
  const board = Array.from(doc.getElementsByTagName("Artboard")).find(node => node.getAttribute("name") === "Wave")!;
  const hands = Array.from(board.getElementsByTagName("Node")).filter(node => node.getAttribute("name") === "Hand view");
  const gesture = Array.from(board.getElementsByTagName("LinearAnimation")).find(node => node.getAttribute("name") === "Gesture")!;
  const tracks = hands.map(hand => {
    const object = Array.from(gesture.getElementsByTagName("KeyedObject")).find(node => node.getAttribute("objectId") === hand.getAttribute("id"))!;
    const opacity = Array.from(object.getElementsByTagName("KeyedProperty")).find(node => node.getAttribute("property") === "opacity")!;
    const keys = Array.from(opacity.getElementsByTagName("KeyFrameDouble"));
    for (const key of keys) expect(key.getAttribute("interpolationType")).toBe("hold");
    return keys.map(key => Number(key.getAttribute("value")));
  });
  expect(tracks).toHaveLength(2);
  for (let frame = 0; frame < tracks[0].length; frame++) {
    expect([0, 1]).toContain(tracks[0][frame]);
    expect(tracks[0][frame] + tracks[1][frame]).toBe(1);
  }
});

it("joins the authored walk segments without resetting joint or foot poses", () => {
  const doc = new DOMParser().parseFromString(readFileSync("src/vendor/hitu/characters/scene.rml", "utf8"), "text/xml");
  const board = Array.from(doc.getElementsByTagName("Artboard")).find(node => node.getAttribute("name") === "Walk")!;
  const names = new Map(Array.from(board.getElementsByTagName("*")).map(node => [node.getAttribute("id"), node.getAttribute("name")]));
  const timelines = new Map(Array.from(board.getElementsByTagName("LinearAnimation")).map(timeline => {
    const channels = new Map<string, number[]>();
    for (const object of Array.from(timeline.getElementsByTagName("KeyedObject"))) {
      for (const property of Array.from(object.getElementsByTagName("KeyedProperty"))) {
        const key = `${names.get(object.getAttribute("objectId"))}:${property.getAttribute("property")}`;
        channels.set(key, Array.from(property.getElementsByTagName("KeyFrameDouble")).map(frame => Number(frame.getAttribute("value"))));
      }
    }
    return [timeline.getAttribute("name"), channels] as const;
  }));
  for (const [before, after] of [["Idle", "Start"], ["Start", "Cycle"], ["Cycle", "Stop"], ["Stop", "Idle"]]) {
    for (const [channel, values] of timelines.get(before)!) {
      // Ground markers reset only while fully transparent; the body must match.
      if (channel === "ground:x") continue;
      expect(values.at(-1), `${before} → ${after}, ${channel}`).toBeCloseTo(timelines.get(after)!.get(channel)![0], 4);
    }
  }
  const stoppingFoot = timelines.get("Stop")!.get("nearTarget:x")!;
  expect(stoppingFoot[1]).toBeLessThan(stoppingFoot[0]);
});
