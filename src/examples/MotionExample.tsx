import MotionDemo from "../../docs/site/src/examples/motion/default.example";
import HituDemo from "../../docs/site/src/examples/illustration/default.example";
import IllustrationArtworkDemo from "../../docs/site/src/examples/illustration/artwork.example";
import IllustrationCharactersDemo from "../../docs/site/src/examples/illustration/characters.example";
import IllustrationScenesDemo from "../../docs/site/src/examples/illustration/scenes.example";

export function MotionExample() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h2 className="text-heading-24">交互动效 · Interaction motion</h2>
        <p className="text-copy-14 text-muted-foreground">
          状态切换沿用现有时序与减少动画偏好。 / State changes use existing timing and reduced-motion preferences.
        </p>
        <MotionDemo />
      </section>
      <section className="space-y-3">
        <h2 className="text-heading-24">插画编排 · Layered illustration</h2>
        <HituDemo />
      </section>
      <section className="space-y-3">
        <h2 className="text-heading-24">插画集 · Artwork</h2>
        <IllustrationArtworkDemo />
      </section>
      <section className="space-y-3">
        <h2 className="text-heading-24">人物动作 · Character motion</h2>
        <IllustrationCharactersDemo />
      </section>
      <section className="space-y-3">
        <h2 className="text-heading-24">动态场景 · Animated scenes</h2>
        <IllustrationScenesDemo />
      </section>
    </div>
  );
}
