import { Illustration, useI18n, type IllustrationShape, type IllustrationShapeSource } from "@hustradio/unitary-ui";
import { artwork } from "./artwork-data";
import { DemoShowCode } from "../../components/demo-show-code";

const Ground: IllustrationShapeSource = Object.assign(
  () => <svg viewBox="0 0 512 512" width={512} height={512}><ellipse cx={256} cy={430} rx={84} ry={8} fill="var(--gray-200)" /></svg>,
  { width: 512, height: 512 },
);
const Seat: IllustrationShapeSource = Object.assign(
  () => <svg viewBox="0 0 512 1024" width={512} height={1024}>
    <path d="M328 704V872M418 704V872" stroke="var(--gray-500)" strokeWidth={10} />
    <rect x={310} y={694} width={126} height={20} rx={8} fill="var(--gray-700)" />
  </svg>, { width: 512, height: 1024 },
);
const scenes = artwork.map(item => {
  const { bounds, source } = item;
  const scale = 384 / Math.max(bounds.width, bounds.height);
  const x = 256 - (bounds.x + bounds.width / 2 - source.width / 2) * scale;
  const y = item.group === "people"
    ? 430 - (bounds.y + bounds.height - source.height / 2) * scale
    : 256 - (bounds.y + bounds.height / 2 - source.height / 2) * scale;
  const transform = { x, y, scaleX: scale, scaleY: scale };
  return { ...item, shapes: [
    ...(item.group === "people" ? [{ source: Ground, x: 256, y: 256 }] : []),
    ...(item.id === "working" ? [{ source: Seat, ...transform }] : []),
    { source, ...transform },
  ] satisfies readonly IllustrationShape[] };
});
const groups = [
  { id: "people", zh: "人物", en: "People" },
  { id: "work", zh: "办公与协作", en: "Work and collaboration" },
  { id: "system", zh: "数据与安全", en: "Data and security" },
];

export default function IllustrationArtworkExample() {
  const zh = useI18n().locale === "zh-CN";
  return <div data-illustration-artwork className="w-full space-y-6">
    {groups.map(group => <section key={group.id} className="space-y-3">
      <h3 className="text-label-14 font-medium">{zh ? group.zh : group.en}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {scenes.filter(scene => scene.group === group.id).map(scene => <figure key={scene.id} data-illustration-asset={scene.id} className="min-w-0 rounded-lg border border-gray-200 bg-background p-3">
          <Illustration width={512} height={512} shapes={scene.shapes} aria-label={zh ? scene.zh : scene.en} className="block h-auto w-full" />
          <figcaption className="text-label-14 font-medium">{zh ? scene.zh : scene.en}</figcaption>
          <code className="mt-1 block break-all text-label-12 text-muted-foreground">{scene.name}</code>
          <div data-illustration-snippet={scene.id} className="-mx-3 -mb-3 mt-3"><DemoShowCode code={`import { ${scene.name} } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export default function Example() {
  return <${scene.name} width={240} height={240} role="img" aria-label="${zh ? scene.zh : scene.en}" />;
}
`} /></div>
        </figure>)}
      </div>
    </section>)}
  </div>;
}
