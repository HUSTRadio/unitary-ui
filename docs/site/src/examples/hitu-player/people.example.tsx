import {
  HituCelebrating, HituGreeting, HituPlayer, HituWalking, HituWorking,
  useI18n, type HituShape, type HituShapeSource,
} from "@hustradio/unitary-ui";

const Ground: HituShapeSource = Object.assign(
  () => <svg viewBox="0 0 512 512" width={512} height={512}>
    <ellipse cx={256} cy={420} rx={88} ry={9} fill="var(--gray-200)" />
  </svg>,
  { width: 512, height: 512 },
);

const Seat: HituShapeSource = Object.assign(
  () => <svg viewBox="0 0 512 1024" width={512} height={1024}>
    <path d="M328 704V872M418 704V872" stroke="var(--gray-500)" strokeWidth={10} />
    <rect x={310} y={694} width={126} height={20} rx={8} fill="var(--gray-700)" />
  </svg>,
  { width: 512, height: 1024 },
);

const scenes = [
  { id: "greeting", source: HituGreeting, centerX: 231, footY: 858, zh: "设计师 · 问候原画", en: "Designer · greeting artwork" },
  { id: "working", source: HituWorking, centerX: 256, footY: 872, zh: "程序员 · 工作原画", en: "Programmer · working artwork" },
  { id: "walking", source: HituWalking, centerX: 257, footY: 853, zh: "产品经理 · 行走原画", en: "Product manager · walking artwork" },
  { id: "celebrating", source: HituCelebrating, centerX: 255, footY: 854, zh: "用研人员 · 欢呼原画", en: "User researcher · celebration artwork" },
].map(scene => {
  // Pose geometry occupies only part of its 512×1024 canvas. Align the
  // visible feet with the floor, preserving the original limb paint order.
  const x = 256 - 0.58 * (scene.centerX - 256);
  const y = 420 - 0.58 * (scene.footY - 512);
  const transform = { x, y, scaleX: 0.58, scaleY: 0.58 };
  return {
    ...scene,
    shapes: [
      { source: Ground, x: 256, y: 256 },
      ...(scene.id === "working" ? [{ source: Seat, ...transform }] : []),
      { source: scene.source, ...transform },
    ] satisfies readonly HituShape[],
  };
});

function PersonCard({ scene }: { scene: typeof scenes[number] }) {
  const zh = useI18n().locale === "zh-CN";
  const label = zh ? scene.zh : scene.en;
  return (
    <figure data-hitu-person={scene.id} className="min-w-0 rounded-lg border border-gray-200 bg-background p-3">
      <HituPlayer
        width={512} height={512} frames={0} defaultPlay={false} shapes={scene.shapes}
        aria-label={label} className="block h-auto w-full"
      />
      <figcaption className="text-label-14 font-medium">{label}</figcaption>
    </figure>
  );
}

export default function HituPeopleExample() {
  return <div data-hitu-people-demo className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
    {scenes.map(scene => <PersonCard key={scene.id} scene={scene} />)}
  </div>;
}
