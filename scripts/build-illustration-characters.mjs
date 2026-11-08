import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { spawnSync } from "node:child_process";
import svgpath from "svgpath";
import { rigs, angle, length, wavePose, walkPose, footTarget, footContacts, smooth } from "./hitu/rigs.mjs";
import { readSvg, rivePaths, escapeXml as xml, number as n } from "./hitu/svg.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const folder = path.join(root, "src/vendor/hitu/characters");
const check = process.argv.includes("--check");
let serial = 1;
const id = () => `0:${serial++}`;
const outputs = new Map();
const colors = new Map();
const palette = {
  "#597EF7": "--blue-700", "#ADC6FF": "--blue-300", "#1D39C4": "--blue-900",
  "#4E5C93": "--gray-700", "#E1E1E1": "--gray-200", "#B8B8B8": "--gray-400",
};
const viewModel = id(), defaultInstance = id(), loopProperty = id(), playProperty = id();
function color(value) {
  value = value.toUpperCase();
  if (!colors.has(value)) colors.set(value, { id: id(), name: `color${colors.size}`, value, token: palette[value] || null });
  const property = colors.get(value);
  return `<SolidColor name="${property.name}" colorValue="FF${value.slice(1)}"><DataBindContext sourcePathIds="${viewModel}-${property.id}" propertyKey="37"/></SolidColor>`;
}
const paint = (fill, stroke, thickness, shade) => {
  if (shade && fill === "#597EF7") fill = "#1D39C4";
  return `${fill !== "none" ? `<Fill fillRule="evenOdd" name="Fill">${color(fill)}</Fill>` : ""}${stroke ? `<Stroke thickness="${thickness}" name="Stroke">${color(stroke)}</Stroke>` : ""}`;
};
const rotate = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const restAngle = b => b.rest ?? angle(b);
const chainPart = b => /Forearm|Hand|Shin|Foot/.test(b.name);
function localAttachment(bone, parent) {
  return rotate(sub(bone.attach || bone.pivot, parent.pivot), -angle(parent));
}

function neutralBones(rig) {
  const world = new Map();
  for (const bone of rig.bones) {
    const parent = world.get(bone.parent);
    const parentDef = rig.bones.find(b => b.name === bone.parent);
    const origin = !parent ? [bone.pivot[0], bone.restY ?? bone.pivot[1]] : chainPart(bone) ? add(parent.origin, rotate([length(parentDef), 0], parent.rotation)) : add(parent.origin, rotate(localAttachment(bone, parentDef), parent.rotation));
    world.set(bone.name, { origin, rotation: restAngle(bone) });
  }
  if (rig.person === "product-manager") for (const side of ["near", "far"]) {
    const upper = world.get(`${side}Thigh`), target = [side === "near" ? 215 : 250, 814];
    const delta = sub(target, upper.origin), distance = Math.hypot(...delta);
    const upperAngle = Math.atan2(delta[1], delta[0]) - Math.acos((135**2 + distance**2 - 140**2) / (2 * 135 * distance));
    upper.rotation = upperAngle;
    const knee = add(upper.origin, rotate([135, 0], upperAngle));
    world.set(`${side}Shin`, { origin: knee, rotation: Math.atan2(target[1] - knee[1], target[0] - knee[0]) });
    world.set(`${side}Foot`, { origin: target, rotation: 0 });
  }
  return world;
}

function velocityAt(sample, time) {
  const h = 1e-5, before = sample(time - h), after = sample(time + h);
  return Object.fromEntries(Object.keys(after).map(key => [key, (after[key] - before[key]) / (2 * h)]));
}
const walkEntryVelocity = velocityAt(walkPose, 0);
const footEntryVelocity = {
  near: velocityAt(phase => footTarget(phase, 212), 0.5),
  far: velocityAt(phase => footTarget(phase, 238), 0),
};

function poseChannels(action, rig, segment, frame, duration, neutral) {
  const t = frame / 60;
  let pose = action === "wave" ? wavePose(t) : walkPose(t);
  let amplitude = 1, phase = t;
  if (action === "walk" && (segment === "Start" || segment === "Stop")) {
    const u = frame / duration;
    amplitude = segment === "Start" ? smooth(u) : 1 - smooth(u);
    phase = 0; pose = walkPose(0, amplitude);
    const velocityWeight = duration / 60 * (segment === "Start" ? u**3 - u**2 : u**3 - 2*u**2 + u);
    for (const key of Object.keys(pose)) pose[key] += velocityWeight * walkEntryVelocity[key];
  }
  if (segment === "Idle") { amplitude = 0; pose = {}; }
  const channels = new Map();
  if (action === "wave") {
    const turn = pose.palm || 0, palm = turn >= 0.5 ? 1 : 0;
    const width = 0.16 + 0.84 * Math.abs(2 * turn - 1);
    channels.set("palm:opacity", palm);
    channels.set("rest:opacity", 1 - palm);
    channels.set("palm:scaleY", width);
    channels.set("rest:scaleY", width);
  }
  const worldAngles = new Map();
  for (const bone of rig.bones) {
    const parent = rig.bones.find(b => b.name === bone.parent);
    const base = restAngle(bone);
    let rotation = base;
    if (bone.name === "chest" || bone.name === "head") rotation += pose[bone.name] || 0;
    else if (bone.name in pose) rotation = action === "wave" && bone.name.startsWith("near") ? base + pose[bone.name] : pose[bone.name];
    worldAngles.set(bone.name, rotation);
    channels.set(`${bone.name}:rotation`, parent ? rotation - worldAngles.get(parent.name) : rotation);
    if (bone.name === "pelvis") channels.set("pelvis:y", pose.hipY ?? bone.restY ?? bone.pivot[1]);
  }
  if (action === "walk") {
    const u = frame / duration;
    // Accelerate the following camera while one support foot stays planted.
    const startGround = -43 * (-2*u**3 + 3*u**2) - 40 * (u**3 - u**2);
    const stopGround = -48 * (-2*u**3 + 3*u**2) - 40 * (u**3 - 2*u**2 + u);
    for (const side of ["near", "far"]) {
      let target = footTarget(phase + (side === "near" ? 0.5 : 0), side === "near" ? 212 : 238);
      const neutralFoot = neutral.get(`${side}Foot`).origin;
      const velocity = footEntryVelocity[side];
      if (segment === "Start") {
        if (side === "near") {
          const v = Math.max(0, (u - 0.45) / 0.55);
          const rotation = target.rotation * (-2*v**3 + 3*v**2) + duration / 60 * 0.55 * velocity.rotation * (v**3 - v**2);
          const toe = rotate(footContacts.toe, rotation);
          target = { x: neutralFoot[0] + footContacts.toe[0] + startGround - toe[0], y: rig.floor - toe[1], rotation };
        }
        else target = {
          x: neutralFoot[0] + smooth(u) * (target.x - neutralFoot[0]) + duration / 60 * velocity.x * (u**3 - u**2),
          y: 814 + smooth(u) * (target.y - 814) - 30 * Math.sin(Math.PI * u)**2,
          rotation: target.rotation * smooth(u),
        };
      } else if (segment === "Stop") {
        if (side === "far") {
          const rotation = target.rotation * (1 - smooth(u)), heel = rotate([-8, 39], rotation);
          target = { x: 298 + stopGround - 8 - heel[0], y: 853 - heel[1], rotation };
        } else target = {
          x: target.x + smooth(u) * (neutralFoot[0] - target.x) + duration / 60 * velocity.x * (u**3 - 2*u**2 + u),
          y: 814 + (1 - smooth(u)) * (target.y - 814) - 30 * Math.sin(Math.PI * u)**2 + duration / 60 * velocity.y * (u**3 - 2*u**2 + u),
          rotation: target.rotation * (1 - smooth(u)) + duration / 60 * velocity.rotation * (u**3 - 2*u**2 + u),
        };
      }
      channels.set(`${side}Target:x`, segment === "Idle" ? neutralFoot[0] : target.x);
      channels.set(`${side}Target:y`, segment === "Idle" ? neutralFoot[1] : target.y);
      channels.set(`${side}Orientation:rotation`, segment === "Idle" ? 0 : target.rotation);
    }
    channels.set("ground:x", segment === "Cycle" ? -43 - 200 * t : segment === "Start" ? startGround : segment === "Stop" ? -243 + stopGround : 0);
    channels.set("ground:opacity", segment === "Cycle" ? 1 : segment === "Start" ? smooth(u) : segment === "Stop" ? 1 - smooth(u) : 0);
  }
  return channels;
}

function stateMachine(name, stateId, timelineIds, action, slow, completionId) {
  const idle = id(), first = id(), cycle = action === "walk" ? id() : first, stop = action === "walk" ? id() : idle;
  const compare = (propertyId, type, value) => `<TransitionViewModelCondition><TransitionPropertyViewModelComparator><BindableProperty${type}><DataBindContext sourcePathIds="${viewModel}-${propertyId}" propertyKey="${type === "Boolean" ? 634 : 633}"/></BindableProperty${type}></TransitionPropertyViewModelComparator><TransitionValue${type}Comparator value="${value}"/></TransitionViewModelCondition>`;
  const exit = (destination, condition = "") => `<StateTransition stateToId="${destination}" enableExitTime="true" exitTimeIsPercetange="true" exitTime="100">${condition}</StateTransition>`;
  const speed = slow ? 0.25 : 1;
  const playTrigger = `<TransitionViewModelCondition><TransitionPropertyViewModelComparator><BindablePropertyTrigger><DataBindContext sourcePathIds="${viewModel}-${playProperty}" propertyKey="686"/></BindablePropertyTrigger></TransitionPropertyViewModelComparator><TransitionValueTriggerComparator value="0"/></TransitionViewModelCondition>`;
  const complete = `<StateMachineFireEvent eventId="${completionId}" occursValue="atEnd"/>`;
  let states = `<AnimationState x="180" y="0" animationId="${timelineIds.Idle}" id="${idle}" reset="true"><StateTransition stateToId="${first}">${playTrigger}</StateTransition></AnimationState>`;
  if (action === "walk") {
    states += `<AnimationState x="360" y="-100" animationId="${timelineIds.Start}" id="${first}" speed="${speed}" reset="true">${exit(cycle)}</AnimationState>`;
    states += `<AnimationState x="540" y="-100" animationId="${timelineIds.Cycle}" id="${cycle}" speed="${speed}" reset="true">${exit(stop, compare(loopProperty, "Boolean", false))}</AnimationState>`;
    states += `<AnimationState x="540" y="100" animationId="${timelineIds.Stop}" id="${stop}" speed="${speed}" reset="true">${exit(idle)}${complete}</AnimationState>`;
  } else states += `<AnimationState x="360" y="-100" animationId="${timelineIds.Gesture}" id="${first}" speed="${speed}" reset="true">${exit(idle, compare(loopProperty, "Boolean", false))}${complete}</AnimationState>`;
  return `<StateMachine name="${name}" id="${stateId}"><StateMachineLayer name="Body" id="${id()}"><AnyState x="0" y="-140"/><ExitState x="720" y="140"/><EntryState x="0" y="0"><StateTransition stateToId="${idle}"/></EntryState>${states}</StateMachineLayer></StateMachine>`;
}

let artboards = [], posters = {}, metadata = {};
for (const [action, rig] of Object.entries(rigs)) {
  const shapes = readSvg(readFileSync(path.join(folder, `${rig.person}.svg`), "utf8"));
  const neutral = neutralBones(rig);
  const boneIds = new Map(rig.bones.map(bone => [bone.name, id()]));
  const targetIds = new Map(["nearTarget", "farTarget", "nearOrientation", "farOrientation", "ground"].map(name => [name, id()]));
  const channelIds = new Map([...boneIds, ...targetIds]);
  const variantIds = new Map(rig.parts.filter(part => part.visibility).map(part => [part.visibility, id()]));
  for (const [name, value] of variantIds) channelIds.set(name, value);
  const artboardId = id(), machineId = id(), slowMachineId = id(), completionId = id(), styleId = id();
  function boneXml(bone) {
    const parent = rig.bones.find(b => b.name === bone.parent);
    const isChain = parent && chainPart(bone);
    const tag = isChain ? "Bone" : "RootBone";
    const position = parent ? localAttachment(bone, parent) : neutral.get(bone.name).origin;
    const rot = neutral.get(bone.name).rotation - (parent ? neutral.get(parent.name).rotation : 0);
    const ik = action === "walk" && bone.name.endsWith("Shin") ? `<IKConstraint name="Ground contact IK" targetId="${targetIds.get(`${bone.name.slice(0, -4)}Target`)}" parentBoneCount="1" invertDirection="true"/>` : "";
    const orientation = action === "walk" && bone.name.endsWith("Foot") ? `<RotationConstraint name="Foot roll" targetId="${targetIds.get(`${bone.name.slice(0, -4)}Orientation`)}" sourceSpaceValue="world" destSpaceValue="world"/>` : "";
    return `<${tag} name="${bone.name}" id="${boneIds.get(bone.name)}" ${!isChain ? `x="${n(position[0])}" y="${n(position[1])}"` : ""} length="${n(length(bone))}" rotation="${n(rot)}">${rig.bones.filter(b => b.parent === bone.name).map(boneXml).join("")}${ik}${orientation}</${tag}>`;
  }
  const bones = rig.bones.filter(b => !b.parent).map(boneXml).join("\n");
  let posterParts = [], posterClips = [], partNodes = [];
  for (const part of rig.parts) {
    const bone = rig.bones.find(b => b.name === part.bone);
    const normalizer = `scale(${length(bone) && Math.hypot(bone.tip[0] - bone.pivot[0], bone.tip[1] - bone.pivot[1]) ? length(bone) / Math.hypot(bone.tip[0] - bone.pivot[0], bone.tip[1] - bone.pivot[1]) : 1},1) rotate(${-angle(bone) * 180 / Math.PI}) translate(${-bone.pivot[0]},${-bone.pivot[1]})`;
    const layers = [], posterLayers = [];
    for (const shape of shapes.filter(s => s.part === (part.sourcePart || part.bone))) {
      let clips = "";
      for (const d of shape.clips) {
        const clipId = id();
        layers.push(`<Shape name="Mask" id="${clipId}">${rivePaths(d, normalizer)}</Shape>`);
        clips += `<ClippingShape sourceId="${clipId}"/>`;
      }
      layers.push(`<Shape name="${xml(shape.id)}" id="${id()}">${rivePaths(shape.d, normalizer)}${paint(shape.fill, shape.stroke, shape.thickness, part.shade)}${clips}</Shape>`);
      const fill = part.shade && shape.fill === "#597EF7" ? "#1D39C4" : shape.fill;
      const colorSpec = fill !== "none" ? colors.get(fill.toUpperCase()) : null;
      let posterPath = `<path d="${xml(svgpath(shape.d).transform(normalizer).toString())}" fill="${colorSpec?.token ? `var(${colorSpec.token}, ${fill})` : fill}"${shape.stroke ? ` stroke="${shape.stroke}" stroke-width="${shape.thickness}"` : ""} fill-rule="${shape.rule}"/>`;
      for (const d of shape.clips) {
        const clipId = `__HITU__-${action}-${posterClips.length}`;
        posterClips.push(`<clipPath id="${clipId}"><path d="${xml(svgpath(d).transform(normalizer).toString())}"/></clipPath>`);
        posterPath = `<g clip-path="url(#${clipId})">${posterPath}</g>`;
      }
      posterLayers.push(posterPath);
    }
    const initialOpacity = part.visibility === "palm" ? 0 : 1;
    const artwork = layers.reverse().join("\n");
    const content = part.visibility ? `<Node name="Hand view" id="${variantIds.get(part.visibility)}" opacity="${initialOpacity}">${artwork}</Node>` : artwork;
    partNodes.push(`<Node name="Paint ${part.sourcePart || part.bone}" id="${id()}"><TransformConstraint name="Follow ${part.bone}" targetId="${boneIds.get(part.bone)}"/>${content}</Node>`);
    const world = neutral.get(part.bone);
    if (initialOpacity) posterParts.push(`<g transform="translate(${n(world.origin[0])},${n(world.origin[1])}) rotate(${n(world.rotation * 180 / Math.PI)})">${posterLayers.join("")}</g>`);
  }
  let targets = "";
  if (action === "walk") for (const side of ["near", "far"]) {
    const origin = neutral.get(`${side}Foot`).origin;
    targets += `<Node name="${side}Target" x="${n(origin[0])}" y="${n(origin[1])}" id="${targetIds.get(`${side}Target`)}"/><Node name="${side}Orientation" id="${targetIds.get(`${side}Orientation`)}"/>`;
  }
  const shadow = `<Shape x="225" y="${rig.floor + 4}" name="Ground shadow"><Ellipse width="180" height="14"/><Fill>${color("#E1E1E1")}</Fill></Shape>`;
  const ground = action === "walk" ? `<Node name="ground" id="${targetIds.get("ground")}">${Array.from({ length: 15 }, (_, i) => `<Shape x="${i * 100 - 500}" y="${rig.floor + 9}" name="Ground marker"><Rectangle width="16" height="2" cornerRadiusTL="1"/><Fill>${color("#B8B8B8")}</Fill></Shape>`).join("")}</Node>` : "";
  const segments = action === "wave" ? { Idle: 1, Gesture: 84 } : { Idle: 1, Start: 12, Cycle: 60, Stop: 12 };
  const timelineIds = Object.fromEntries(Object.keys(segments).map(name => [name, id()]));
  let animations = [];
  for (const [segment, duration] of Object.entries(segments)) {
    const tracks = new Map();
    for (let frame = 0; frame <= duration; frame++) {
      for (const [channel, value] of poseChannels(action, rig, segment, frame, duration, neutral)) {
        if (!tracks.has(channel)) tracks.set(channel, []);
        tracks.get(channel).push(value);
      }
    }
    const objects = new Map();
    for (const [channel, samples] of tracks) {
      const [bone, property] = channel.split(":");
      if (!objects.has(bone)) objects.set(bone, []);
      const interpolation = property === "opacity" && (bone === "palm" || bone === "rest") ? "hold" : "linear";
      objects.get(bone).push(`<KeyedProperty property="${property}">${samples.map((value, frame) => `<KeyFrameDouble frame="${frame}" value="${n(value)}" interpolationType="${interpolation}"/>`).join("")}</KeyedProperty>`);
    }
    animations.push(`<LinearAnimation name="${segment}" id="${timelineIds[segment]}" fps="60" duration="${duration}" loopValue="${["Gesture", "Cycle"].includes(segment) ? "loop" : "oneShot"}">${[...objects].map(([bone, props]) => `<KeyedObject objectId="${channelIds.get(bone)}">${props.join("")}</KeyedObject>`).join("")}</LinearAnimation>`);
  }
  const sceneTransform = `translate(${n(256 - rig.scale * rig.center[0])},${n(420 - rig.scale * rig.floor)}) scale(${rig.scale})`;
  const transformAttrs = `x="${n(256 - rig.scale * rig.center[0])}" y="${n(420 - rig.scale * rig.floor)}" scaleX="${rig.scale}" scaleY="${rig.scale}"`;
  artboards.push(`<Artboard name="${action === "wave" ? "Wave" : "Walk"}" id="${artboardId}" x="${action === "wave" ? 0 : 640}" y="0" width="512" height="512" clip="true" styleId="${styleId}" defaultStateMachineId="${machineId}" viewModelId="${viewModel}" viewModelInstanceId="${defaultInstance}"><LayoutComponentStyle id="${styleId}" name="Artboard Style"/><Node name="Character scene" ${transformAttrs}>${partNodes.reverse().join("\n")}${bones}${targets}${ground}${shadow}</Node><Event name="complete" id="${completionId}"/>${stateMachine("Character", machineId, timelineIds, action, false, completionId)}${stateMachine("Review", slowMachineId, timelineIds, action, true, completionId)}${animations.join("\n")}</Artboard>`);
  posters[action] = `<defs>${posterClips.join("")}</defs><g transform="${sceneTransform}"><ellipse cx="225" cy="${rig.floor + 4}" rx="90" ry="7" fill="var(--gray-200, #E1E1E1)"/>${posterParts.join("")}</g>`;
  metadata[action] = { artboard: action === "wave" ? "Wave" : "Walk", duration: 1.4, cycle: action === "walk" ? 1 : 1.4 };
}
const model = `<ViewModel name="CharacterSettings" id="${viewModel}" defaultInstanceId="${defaultInstance}"><ViewModelPropertyTrigger name="playing" id="${playProperty}"/><ViewModelPropertyBoolean name="loop" id="${loopProperty}"/>${[...colors.values()].map(c => `<ViewModelPropertyColor name="${c.name}" id="${c.id}"/>`).join("")}<ViewModelInstance name="Default" exports="true" id="${defaultInstance}"><ViewModelInstanceTrigger viewModelPropertyId="${playProperty}" propertyValue="0"/><ViewModelInstanceBoolean viewModelPropertyId="${loopProperty}" propertyValue="false"/>${[...colors.values()].map(c => `<ViewModelInstanceColor viewModelPropertyId="${c.id}" propertyValue="FF${c.value.slice(1)}"/>`).join("")}</ViewModelInstance></ViewModel>`;
outputs.set("scene.rml", `<Rive version="1" kind="fragment">\n${artboards.join("\n")}\n${model}\n</Rive>\n`.replaceAll("><", ">\n<"));
outputs.set("rive.yaml", "name: hitu-characters\nmain: Wave\nexclude:\n  - build\n  - expressive-study\nlogs:\n  file: build/rive.log\n  problems: build/problems.log\n");
outputs.set("posters.json", JSON.stringify(posters) + "\n");
outputs.set("manifest.json", JSON.stringify({ cli: "1.7.0", runtime: "2.45.0", scripts: false, actions: metadata, colors: [...colors.values()].map(({ name, value, token }) => ({ name, value, token })), sourceSha256: createHash("sha256").update([...outputs.values()].join("")).digest("hex") }, null, 2) + "\n");
for (const [file, content] of outputs) {
  const target = path.join(folder, file);
  if (check) { if (readFileSync(target, "utf8") !== content) throw new Error(`Hitu authoring output drifted: ${file}`); }
  else writeFileSync(target, content);
}
if (process.argv.includes("--compile")) {
  const cli = process.env.HITU_RIVE_CLI || "rive";
  const result = spawnSync(cli, [folder, "--once"], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status || 1);
  writeFileSync(path.join(folder, "characters.riv"), readFileSync(path.join(folder, "build/hitu-characters.riv")));
}
console.log(`Hitu: ${check ? "checked" : "generated"} two native rigs; ${colors.size} palette bindings; no scripts.`);
