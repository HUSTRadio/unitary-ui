import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const directory = "src/vendor/hitu/characters/poritos-walk";
const read = (file: string) => JSON.parse(readFileSync(`${directory}/${file}`, "utf8"));
const cycle = read("walk-casual.json");
const profile = read("motion-profile.json");
const layer = (name: string) => cycle.layers.find((item: { nm: string }) => item.nm === name);
const position = (name: string, frame: number): number[] =>
  layer(name).ks.p.k.find((key: { t: number }) => key.t === frame).s;

it("alternates leading legs and opposite arms on the daily-walk cadence", () => {
  expect([cycle.fr, cycle.op]).toEqual([25, 30]);
  for (const [frame, sign] of [[0, 1], [15, -1]]) {
    const hip = position("nearLeg thigh", frame)[0];
    expect(Math.sign(position("nearLeg shoe", frame)[0] - hip)).toBe(sign);
    expect(Math.sign(position("nearArm hand", frame)[0] - hip)).toBe(-sign);
    expect(Math.sign(position("farLeg shoe", frame)[0] - hip)).toBe(-sign);
  }
  const sequence = read("man-walk-sequence.json");
  expect(sequence.markers.find((marker: { cm: string }) => marker.cm === "loop")).toMatchObject({ tm: 4, dr: 30 });
  expect(sequence.markers.find((marker: { cm: string }) => marker.cm === "rest").tm).toBe(38);
});

it("uses the reference's shoulder-to-elbow direction despite its oblique drawing axes", () => {
  const shoulder = position("nearArm upper arm", 0), elbow = position("nearArm forearm", 0);
  const direction = Math.atan2(elbow[1] - shoulder[1], elbow[0] - shoulder[0]) * 180 / Math.PI;
  // Haider's rendered first pose is 107.67 degrees, with a -2 degree torso fit.
  expect(direction).toBeCloseTo(105.67, 1);
});

it("keeps the shirt fold attached to the torso through the arm swing", () => {
  const offset = (frame: number) => position("Torso fold", frame)
    .map((value, axis) => value - position("Upright torso", frame)[axis]);
  for (const frame of [7.5, 15, 22.5, 30]) {
    offset(frame).forEach((value, axis) => expect(value).toBeCloseTo(offset(0)[axis], 3));
  }
});

it("closes every authored joint at the cycle boundary and preserves both pinned originals", () => {
  for (const item of cycle.layers) for (const property of [item.ks.p, item.ks.r]) {
    if (property.a === 1) expect(property.k.at(-1).s).toEqual(property.k[0].s);
  }
  const hash = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");
  expect(hash(`${directory}/walk-native.json`)).toBe(profile.drawingSha256);
  expect(hash("src/vendor/hitu/characters/haider-walk/walk-native.json")).toBe(profile.referenceSha256);
});
