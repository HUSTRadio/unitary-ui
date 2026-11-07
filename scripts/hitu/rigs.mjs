// Human-authored joint locations, in the pinned HiTu artwork coordinates.
// Bone hierarchy and paint order are deliberately independent.
export const rigs = {
  wave: {
    person: "designer", center: [230, 548], floor: 858, scale: 0.58,
    bones: [
      { name: "pelvis", pivot: [230, 435], tip: [230, 435] },
      { name: "chest", parent: "pelvis", pivot: [230, 435], tip: [220, 325] },
      { name: "head", parent: "chest", pivot: [220, 325], tip: [220, 265] },
      { name: "farUpperArm", parent: "chest", pivot: [255, 343], tip: [300, 410], rest: 1.10 },
      { name: "farForearm", parent: "farUpperArm", pivot: [300, 410], tip: [318, 330], rest: 1.30 },
      { name: "farHand", parent: "farForearm", pivot: [318, 330], tip: [320, 300], rest: 1.40 },
      { name: "nearUpperArm", parent: "chest", pivot: [176, 347], tip: [163, 423] },
      { name: "nearForearm", parent: "nearUpperArm", pivot: [163, 423], tip: [174, 516] },
      { name: "nearHand", parent: "nearForearm", pivot: [174, 516], tip: [180, 545] },
      { name: "farLeg", pivot: [251, 485], tip: [251, 485] },
      { name: "nearLeg", pivot: [208, 492], tip: [208, 492] },
    ],
    parts: [
      { bone: "farLeg", ids: ["Fill-55", "Fill-1", "Fill-3", "Stroke-5", "Fill-7", "Fill-9", "Fill-11", "Stroke-13", "Stroke-15", "Stroke-17"] },
      { bone: "nearLeg", ids: ["Fill-19", "Fill-21", "Fill-23", "Stroke-25", "Fill-27", "Fill-29", "Fill-31", "Stroke-33", "Stroke-35", "Stroke-37"] },
      { bone: "head", ids: ["Fill-39", "Fill-41", "Stroke-43", "Stroke-45", "Stroke-47", "Stroke-49", "Stroke-51", "Stroke-53"] },
      { bone: "pelvis", ids: ["Fill-57", "Stroke-59", "Stroke-61", "Stroke-63", "Stroke-65", "Stroke-67", "Fill-69", "Stroke-71"] },
      { bone: "farUpperArm", ids: ["Fill-73", "Fill-75", "Stroke-77"] },
      { bone: "farForearm", ids: ["Fill-79"] },
      { bone: "farHand", sourcePart: "farHand", visibility: "palm", ids: ["Fill-81", "Stroke-83", "Stroke-85", "Stroke-87", "Stroke-89"] },
      { bone: "farHand", sourcePart: "farHandRest", visibility: "rest" },
      { bone: "chest", ids: ["Fill-91", "Stroke-93", "Stroke-95", "Fill-97", "Fill-99", "Fill-101", "Stroke-103"] },
      { bone: "nearUpperArm", ids: ["Fill-105", "Fill-107", "Stroke-109"] },
      { bone: "nearForearm", ids: ["Fill-111", "Fill-113", "Fill-117"] },
      { bone: "nearHand", ids: ["Fill-119", "Stroke-121", "Stroke-123", "Stroke-125"] },
    ],
  },
  walk: {
    person: "product-manager", center: [225, 550], floor: 853, scale: 0.58,
    bones: [
      { name: "pelvis", pivot: [225, 550], tip: [225, 550], restY: 540 },
      { name: "chest", parent: "pelvis", pivot: [225, 512], tip: [222, 387] },
      { name: "head", parent: "chest", pivot: [222, 387], tip: [225, 325] },
      { name: "farUpperArm", parent: "chest", pivot: [266, 411], tip: [280, 480], rest: 1.50 },
      { name: "farForearm", parent: "farUpperArm", pivot: [280, 480], tip: [334, 493], length: 78, rest: 1.34 },
      { name: "farHand", parent: "farForearm", pivot: [352, 491], tip: [392.531, 498.369], rest: 1.40 },
      { name: "nearUpperArm", parent: "chest", pivot: [181, 410], tip: [165, 481], rest: 1.68 },
      { name: "nearForearm", parent: "nearUpperArm", pivot: [165, 481], tip: [242, 494], rest: 1.49 },
      { name: "nearHand", parent: "nearForearm", pivot: [242, 494], tip: [283, 498], rest: 1.55 },
      { name: "farThigh", parent: "pelvis", pivot: [201, 560], tip: [252, 673], attach: [238, 550], length: 135, rest: 1.42 },
      { name: "farShin", parent: "farThigh", pivot: [252, 673], tip: [284, 801], length: 140, rest: 1.69 },
      { name: "farFoot", parent: "farShin", pivot: [284, 801], tip: [324, 811], rest: 0 },
      { name: "nearThigh", parent: "pelvis", pivot: [201, 560], tip: [252, 673], attach: [212, 550], length: 135, rest: 1.67 },
      { name: "nearShin", parent: "nearThigh", pivot: [252, 673], tip: [284, 801], length: 140, rest: 1.43 },
      { name: "nearFoot", parent: "nearShin", pivot: [284, 801], tip: [324, 811], rest: 0 },
    ],
    parts: [
      { bone: "farThigh", ids: ["Fill-70"], shade: true },
      { bone: "farShin", ids: ["Fill-76"], shade: true },
      { bone: "farFoot", ids: ["Fill-72", "Fill-74"], shade: true },
      { bone: "farUpperArm", ids: ["Fill-11"] },
      { bone: "farForearm", ids: ["Fill-1"] },
      { bone: "farHand", ids: ["Fill-112", "Stroke-114", "Stroke-116", "Stroke-118", "Stroke-120"] },
      { bone: "head", ids: ["Fill-13", "Fill-15", "Fill-17", "Stroke-19", "Stroke-21", "Fill-23", "Stroke-25", "Fill-27", "Stroke-29", "Stroke-31", "Fill-33", "Stroke-35", "Stroke-37", "Stroke-39", "Stroke-41", "Stroke-43", "Fill-45", "Stroke-47", "Stroke-48", "Stroke-50", "Stroke-52", "Stroke-54", "Stroke-56", "Stroke-58", "Stroke-60"] },
      { bone: "nearThigh", ids: ["Fill-70"] },
      { bone: "nearShin", ids: ["Fill-76"] },
      { bone: "nearFoot", ids: ["Fill-72", "Fill-74"] },
      { bone: "pelvis", ids: ["Fill-78", "Fill-80", "Stroke-82", "Stroke-84", "Stroke-86", "Stroke-88", "Stroke-122"] },
      { bone: "chest", ids: ["Fill-62", "Stroke-64", "Stroke-66", "Stroke-68"] },
      { bone: "nearUpperArm", ids: ["Fill-94", "Stroke-96"] },
      { bone: "nearForearm", ids: ["Fill-106", "Fill-108", "Stroke-110"] },
      { bone: "nearHand", ids: ["Fill-98", "Stroke-100", "Stroke-102", "Stroke-104"] },
    ],
  },
};

export function angle(bone) { return Math.atan2(bone.tip[1] - bone.pivot[1], bone.tip[0] - bone.pivot[0]); }
export function length(bone) { return bone.length ?? Math.hypot(bone.tip[0] - bone.pivot[0], bone.tip[1] - bone.pivot[1]); }
export function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (6 * t - 15) + 10); }
export function mix(a, b, t) { return a + (b - a) * t; }
export function wavePose(t) {
  const raise = smooth((t - 0.10) / 0.27), lower = smooth((t - 0.98) / 0.30);
  const envelope = raise * (1 - lower);
  const handEnvelope = smooth((t - 0.37) / 0.10) * (1 - smooth((t - 0.89) / 0.10));
  const oscillation = Math.sin((t - 0.43) / 0.55 * Math.PI * 4);
  return {
    palm: smooth((t - 0.24) / 0.14) * (1 - smooth((t - 1.02) / 0.14)),
    chest: -0.018 * envelope + 0.009 * Math.sin(t / 1.4 * Math.PI * 2) * Math.sin(t / 1.4 * Math.PI),
    head: 0.035 * envelope,
    farUpperArm: mix(1.10, 0.93, envelope),
    farForearm: mix(1.30, -1.35, smooth((t - 0.14) / 0.30) * (1 - smooth((t - 1.01) / 0.30))) + 0.045 * Math.sin((t - 0.40) / 0.55 * Math.PI * 4) * handEnvelope,
    farHand: mix(1.40, -1.50, envelope) + 0.22 * oscillation * handEnvelope,
    nearUpperArm: -0.012 * envelope,
    nearForearm: 0.020 * envelope,
  };
}

// Normal walking: about 60% support, 40% swing, with the other side offset
// half a cycle. Swing folds early and passes low rather than tracing an arc.
// Timing references and the limits of this stylized projection are documented
// in docs/audits/hitu-human-motion-2026-10-24.md.
export function phaseCurve(p, keys) {
  const end = keys.findIndex(([phase]) => phase >= p);
  if (end <= 0) return keys[end < 0 ? keys.length - 1 : 0][1];
  const secants = keys.slice(1).map(([x, y], i) => (y - keys[i][1]) / (x - keys[i][0]));
  const tangent = i => {
    if (i === 0 || i === keys.length - 1) return 0;
    const before = secants[i - 1], after = secants[i];
    if (before * after <= 0) return 0;
    const left = keys[i][0] - keys[i - 1][0], right = keys[i + 1][0] - keys[i][0];
    const w1 = 2 * right + left, w2 = right + 2 * left;
    return (w1 + w2) / (w1 / before + w2 / after);
  };
  const [a, av] = keys[end - 1], [b, bv] = keys[end];
  const h = b - a, u = (p - a) / h;
  return (2*u**3 - 3*u**2 + 1) * av + (u**3 - 2*u**2 + u) * h * tangent(end - 1)
    + (-2*u**3 + 3*u**2) * bv + (u**3 - u**2) * h * tangent(end);
}
export function strideFoot(phase) {
  const p = ((phase % 1) + 1) % 1;
  if (p <= 0.60) return { x: 60 - 200 * p, lift: 0, contact: true };
  const u = (p - 0.60) / 0.40;
  const x = (2*u**3 - 3*u**2 + 1)*-60 + (u**3 - 2*u**2 + u)*-80 + (-2*u**3 + 3*u**2)*60 + (u**3 - u**2)*-80;
  return { x, lift: phaseCurve(p, [[0.6, 0], [0.70, 30], [0.83, 12], [0.92, 5], [1, 0]]), contact: false };
}

export const footContacts = { heel: [-8, 39], toe: [49, 39] };
export function footTarget(phase, center = 225) {
  const p = ((phase % 1) + 1) % 1, foot = strideFoot(p);
  const rotation = phaseCurve(p, [[0, -0.18], [0.08, 0], [0.35, 0], [0.50, 0.09], [0.60, 0.40], [0.70, 0.14], [0.83, -0.03], [0.93, -0.12], [1, -0.18]]);
  const anchorX = p < 0.08 ? -8 : p < 0.35 ? 0 : p <= 0.60 ? 49 : mix(49, -8, smooth((p - 0.60) / 0.40));
  const cos = Math.cos(rotation), sin = Math.sin(rotation);
  // A planted shoe uses its lowest point. In the air, keep one continuous
  // reference rather than snapping from toe to heel when its angle crosses 0.
  const referenceY = foot.contact
    ? Math.max(...Object.values(footContacts).map(([x, y]) => x * sin + y * cos))
    : anchorX * sin + 39 * cos;
  return { x: center + foot.x + anchorX - (anchorX * cos - 39 * sin), y: 853 - foot.lift - referenceY, rotation };
}

function pelvisHeight(t) {
  const p = ((t % 0.5) + 0.5) % 0.5;
  const keys = [[0, 544, 15], [0.10, 546, -15.3333333333], [0.30, 539.4, -5], [0.50, 544, 15]];
  const end = keys.findIndex(([time]) => time >= p);
  if (end <= 0) return 544;
  const [a, av, ad] = keys[end - 1], [b, bv, bd] = keys[end];
  const u = (p - a) / (b - a), h = b - a;
  return (2*u**3-3*u**2+1)*av+(u**3-2*u**2+u)*h*ad+(-2*u**3+3*u**2)*bv+(u**3-u**2)*h*bd;
}

const softMaximum = (a, b) => (a + b + Math.sqrt((a - b)**2 + 1)) / 2;
export function walkPose(t, amplitude = 1) {
  const cycle = ((t % 1) + 1) % 1;
  const sway = Math.sin(cycle * Math.PI * 2);
  // A leg reaching forward accompanies the same-side arm reaching backward.
  const arm = side => {
    const offset = side === "near" ? 0.5 : 0;
    const base = side === "near" ? 1.68 : 1.50;
    const upper = base + 0.16 * Math.cos((cycle + offset) * Math.PI * 2);
    const delayed = base + 0.16 * Math.cos((cycle + offset - 0.025) * Math.PI * 2);
    const forearm = delayed - (0.17 + 0.035 * (1 + Math.cos((cycle + offset) * Math.PI * 2)));
    return { upper, forearm, hand: forearm + 0.055 + 0.025 * Math.sin((cycle + offset - 0.04) * Math.PI * 2) };
  };
  const near = arm("near"), far = arm("far");
  const pelvis = 0.022 * sway;
  // Preserve the physical leg reach when projecting this three-quarter rig.
  // A soft maximum avoids a hard velocity corner as the loaded leg changes.
  const minimums = [[13, 0], [-13, 0.5]].map(([dx, offset]) => {
    const target = footTarget(cycle + offset, 225 + dx);
    const horizontal = target.x - (225 + dx * Math.cos(pelvis));
    return target.y - Math.sqrt(274.75 ** 2 - horizontal ** 2) - dx * Math.sin(pelvis);
  });
  const hipY = softMaximum(pelvisHeight(cycle), softMaximum(...minimums));
  return {
    hipY: mix(540, hipY, amplitude),
    pelvis: amplitude * pelvis,
    chest: amplitude * (0.025 - 0.015 * Math.sin(cycle * Math.PI * 2 - 0.18)),
    head: -amplitude * 0.006 * Math.sin(cycle * Math.PI * 2 - 0.10),
    farUpperArm: mix(1.50, far.upper, amplitude), nearUpperArm: mix(1.68, near.upper, amplitude),
    farForearm: mix(1.34, far.forearm, amplitude), nearForearm: mix(1.49, near.forearm, amplitude),
    farHand: mix(1.40, far.hand, amplitude), nearHand: mix(1.55, near.hand, amplitude),
  };
}
