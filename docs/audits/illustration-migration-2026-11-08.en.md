# Illustration migration and asset validation

[中文](./illustration-migration-2026-11-08.md)

## Delivered scope

- Public components, types, built-in artwork and examples use the `Illustration` prefix. The component route is `/components/illustration`; old exports and the old route are removed without aliases or redirects.
- Production documentation covers layered scenes, static artwork and character motion. Research remains in maintenance records. Bilingual guides, API metadata, examples and generated pages agree.
- Static artwork expands from six to eighteen assets: presenting, thinking, computer, plant, team, calendar, analytics, cloud, server, shield, document and idea are new. HiTu originals are pinned to `92119663fb5e551ccab5d0b46532c0a3317e0cc8`, under MIT, with original bytes and per-file hashes retained.
- Poritos Roy's **Walking Man Character Animation** is available through `IllustrationCharacter action="walk" variant="man"`. It uses Lottie Simple License, not CC. Source hashes, full terms and adaptations are recorded with the assets and in CREDITS.
- The original character, ordinary empty-handed profile walk and motion curves are preserved. Only whole-character fades are added. The authored slight forward posture and small loop-boundary pose difference remain; no new gait was authored.

## Assets and playback

| Action | Single playback | Loop body | Transition |
| --- | --- | --- | --- |
| Wave | 91/60 seconds | Complete greeting | Existing authored action |
| Default walk | 38/25 seconds | 30/25 seconds | Whole-character fades of 4/25 seconds at each end |
| Walking Man | About 1.87 seconds | About 1.53 seconds | Whole-character fades of 5/29.9700012207031 seconds at each end |

The accepted greeting, default walk and corresponding posters retain their original bytes. Authoring checks compare ten source, vector and poster outputs. The new character uses its 1000×1000 composition and matching poster. Square, landscape and portrait containers fit both motion and fallback proportionally.

Normal-speed, quarter-speed and key-pose previews for all three actions are stored under `images/hitu-characters/current-*`. Browser playback was also captured at both speeds. Interaction checks cover ten walking cycles, pause, replay, visibility and reduced motion.

## Validation

| Check | Result |
| --- | --- |
| Static generator | Twelve original hashes and deterministic generated output passed |
| Character generator | Ten regenerated outputs matched byte for byte |
| Focused unit checks | Player, controller, variant switching, SVG reference isolation, provenance hashes, authoring, bilingual guides, exports and verification policy passed |
| Types and builds | Source, documentation and test types, library build and website build passed |
| Source-mode browser | 53 passed, six existing disabled cases |
| Installed package entries | Fourteen passed, including default and additional characters through CJS/ESM, SSR, lazy loading and local assets |
| Installed package pages | Combined recovery: 108 passed, six existing disabled cases; affected interactions and complete layout evidence for four routes × six viewports × two themes, 48 combinations |
| Next.js App Router | Independent installation, build, SSR, hydration, character playback and error boundaries passed; command exited 0 |
| Three templates | Independent installation, types, builds and browser checks passed for dashboard, docs and homepage |
| Website | Eight page checks across two viewports, languages and themes, plus two motion/documentation checks passed |
| Generated corpus | Both source and installed-package documentation matched all 260 bilingual pages |
| README screenshots | Eight pages × two themes passed; this phase updates the two Motion screenshots |

Each static asset was inspected in both themes. The 390px and 1440px galleries showed no horizontal overflow or duplicate SVG reference IDs. Browser frame-callback samples had medians of 5.6–11.0ms, P95 values of 11.2–16.6ms and a maximum interval of 55.6ms. Captures include controls and the completion hold; concurrent validation measurements are not a standalone benchmark or proof of human motion quality.

## Package size and build fixes

The final tarball is **26,842,207 bytes**, 208,523 bytes above the recorded budget baseline and below the 27,000,000-byte limit. The Button budget probe remains 73,189 gzip bytes. All six installed root-entry consumer probes passed. Consumers that do not use characters exclude character posters and the player.

Tarball SHA-256: `9f39ddb58c84d0e9eed7dbed47dc907cab7fa99da840c98fde14872a6b89463a`.

The migration fixes the CJS build plugin's stale runtime filename match. A separate documentation fix retains real source-to-chunk ownership when Vite omits a shared example's facade and disables implicit requests for a missing favicon. That fix is committed separately as `4e1f8760`.

All **317 rendered JS/CSS assets remained byte-identical** during recovery. The previous 94 passing checks were retained while delayed loading and the remaining cases were completed. Layout evidence contains no missing, duplicate or unexpected combinations.

## Verification boundaries

The task-scoped verification plan was reviewed. Deletions, renames, public entries and new originals triggered conservative full-suite fallbacks; the focused checks above cover the affected contracts instead.

After entry and frozen-corpus checks, standard `test-packed-package.mjs` expanded to 856 whole-site browser tests. That expanded run was deliberately stopped with exit -1 and is not counted as a complete gate pass. The same installed-package build was used to finish affected routes with all relevant viewports and themes. This record makes no whole-repository or release-gate claim. Nothing was published or pushed.
