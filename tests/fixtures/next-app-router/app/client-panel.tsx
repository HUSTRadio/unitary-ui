"use client";

import { useRef, useState } from "react";

import { Button, IllustrationCharacter, type IllustrationCharacterRef } from "@hustradio/unitary-ui";

// Client boundary: state and events must survive hydration from the tarball.
export default function ClientPanel() {
  const [count, setCount] = useState(0);
  const character = useRef<IllustrationCharacterRef>(null);

  return (
    <section data-testid="next-client-panel" style={{ display: "grid", gap: 8 }}>
      <p>Client panel hydrated from the packed package:</p>
      <output data-testid="next-client-count">{count}</output>
      <Button
        typeName="button"
        data-testid="next-client-button"
        onClick={() => setCount((value) => value + 1)}
      >
        Increment
      </Button>
      <IllustrationCharacter ref={character} loop width={160} height={160} aria-label="Next greeting" data-testid="next-client-character" />
      <Button typeName="button" data-testid="next-character-play" onClick={() => character.current?.play()}>Play greeting</Button>
      <Button typeName="button" data-testid="next-character-pause" onClick={() => character.current?.pause()}>Pause greeting</Button>
    </section>
  );
}
