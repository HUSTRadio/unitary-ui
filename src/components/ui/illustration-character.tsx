"use client";

import { forwardRef, type HTMLAttributes } from "react";

// Inline the small fallback so importing the package also works in IIFE/SSR consumers.
import posterUrl from "@/vendor/illustration/characters/wave/poster.png?inline";
import darkPosterUrl from "@/vendor/illustration/characters/wave/poster.dark.png?inline";
import walkPosterUrl from "@/vendor/hitu/characters/haider-walk/poster.png?inline";
import walkDarkPosterUrl from "@/vendor/hitu/characters/haider-walk/poster.dark.png?inline";
import manPosterUrl from "@/vendor/hitu/characters/poritos-walk/poster.png?inline";
import manDarkPosterUrl from "@/vendor/hitu/characters/poritos-walk/poster.dark.png?inline";
import { IllustrationLottieView } from "./illustration-lottie-view";

export interface IllustrationCharacterProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  /** Attributed character greeting or walking, played as local Lottie vectors. */
  action?: "wave" | "walk";
  /** The additional side-view walking character is available for action="walk". */
  variant?: "default" | "man";
  defaultPlay?: boolean;
  loop?: boolean;
  /** Normal playback or quarter-speed motion review; changing it restarts the scene. */
  playbackRate?: 1 | 0.25;
  width?: number;
  height?: number;
  /** Effective playback, including loading, visibility and motion preferences. */
  onPlay?: (playing: boolean) => void;
  /** Fires once after a complete wave cycle or a walk finishes fading out. */
  onComplete?: () => void;
}

export interface IllustrationCharacterRef {
  play(): void;
  pause(): void;
  replay(): void;
}

const posters = {
  wave: { url: posterUrl, darkUrl: darkPosterUrl, width: 512, height: 512 },
  walk: { url: walkPosterUrl, darkUrl: walkDarkPosterUrl, width: 613, height: 1080 },
  man: { url: manPosterUrl, darkUrl: manDarkPosterUrl, width: 1000, height: 1000 },
};

export const IllustrationCharacter = /* @__PURE__ */ forwardRef<IllustrationCharacterRef, IllustrationCharacterProps>(function IllustrationCharacter({ action = "wave", variant = "default", ...props }, ref) {
  const actionName = action === "walk" ? "walk" : "wave";
  const variantName = actionName === "walk" && variant === "man" ? "man" : "default";
  const key = variantName === "man" ? "man" : actionName;
  return <IllustrationLottieView {...props} ref={ref} action={actionName} variant={variantName} poster={posters[key]} />;
});
