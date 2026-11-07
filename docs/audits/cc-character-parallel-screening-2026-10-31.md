# Normal-proportion side-view walk: parallel research result

Research started on 2026-10-30; consolidated on 2026-10-31. **No production replacement is recommended from this batch.** The accepted beige-shirt wave is unchanged. The rejected pink andjela_jank character and previously rejected Raihan walk have not been restored as candidates.

## Scope and method

The user requested multiple subagents. Three independent investigations covered official Rive search results, non-Rive open-license originals, and historical deduplication. Each wrote to a separate scratch directory. The primary agent inspected their contact sheets and actual rendered poses, checked the source hashes, and consolidated the two strongest CC originals into a local review page.

The required walk is an ordinary adult with normal head/body, hand and shoe proportions, empty hands and a side view. Right-facing and centered under a following camera are preferred. No bone values were transplanted, no prop was removed, and no new gait was fabricated. Existing public components and production assets were not edited in this round.

Official public search metadata used the site's observed `query` and `page` parameters. Three Rive thumbnail sheets contain 55 successfully loaded originals; 11 unavailable thumbnails remain unreviewed. This is **thumbnail screening, not 55 motion reviews**. A separate historical index merges revisions under original post IDs; its 121 discovered originals are not 121 viewed animations. Sets overlap and must not be added together.

Only the following two CC originals advanced to detailed native rendering. They remain review evidence, not approved alternatives.

## Walking cycle — crixantus1

[Official original](https://rive.app/marketplace/5230-10463-walking-cycle/); the page links to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Runtime: 41,569 bytes; SHA-256 `0afbb83f7a96d420b509ef8cf0e78fd0ca9250bab5ed471155d755d29713cf2c`.

Native inventory: one 563 × 488 artboard, one `Timeline 1`, one `State Machine 1`, no inputs. The artboard's name ends in `.jpg`; a name alone does not establish bitmap content. The complete state machine was rendered with `advanceAndApply`, artboard advancement, renderer flush and frame resolution. No limb timeline was substituted for the complete machine.

Artifacts include 24 poses, normal-speed 1.583-second and quarter-speed 6.333-second previews, and 15.833 seconds of continuous native playback, approximately ten cycles. The measured linear-animation boundary is about 95/60 seconds; the state machine's initial application differs from its steady loop phase. The film is not a certified exact ten-cycle boundary fixture.

Adult proportions, empty hands, side view and right-facing direction meet the initial filter. The rendered motion retains substantial knee flexion through passing and supporting poses, producing a low, crouched stepping impression. An independent reviewer reached the same concern after examining the contact sheet and six full-size frames. Foot overlap makes weight support difficult to read. No missing forearm, separated joint or confirmed backwards knee was identified in those inspected poses; this is not a whole-motion defect-free claim.

The inventory exposes only a walk loop, with no separate natural standing, start or stop segment. This and the crouched motion prevent direct adoption. The primary agent also played the local normal, slow and continuous films in the browser and inspected playback frames. Successful playback is separate from the negative motion assessment.

## Idle to Walk — mariahc

[Official original](https://rive.app/marketplace/18298-34338-idle-to-walk/); the page links to [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Runtime: 829,735 bytes; SHA-256 `9733a57775b1bc9d76a4860f913cf3bc8d0286818027c93333bdf6d6cf9e9ef8`.

One 1095 × 1675 artboard contains `idle` and `walk` timelines and the `idle to walk` state machine, with one `Boolean 1` input. The author's description is **Boolean transition test**. Original textured artwork was preserved. Native previews include the walk alone and the complete state machine, with standing, boolean-controlled walking and return to idle. Fourteen explicit-flush comparison frames were byte-identical to earlier captures; the final sequence was rerendered with explicit flushing.

Artifacts include 24 walking poses, 18 state-machine poses, normal 1.1-second and quarter-speed 4.4-second previews, 11 seconds of continuous walking containing ten observed native loop events, and a 5-second state-machine demonstration.

The figure is side-facing and empty-handed, with less exaggerated proportions than the rejected pink character. Textured anime styling differs from Hitu's flat illustration style. More decisively, the complete state machine jumps from standing to an open walking pose when enabled and directly back to standing when disabled: frames 59/60 and 239/240 show these transitions. It does not supply natural start and stop.

The first poses are similar but not identical; they must not be called a confirmed frozen hold. A suspicion of both feet floating in frames 49/51 was not established against a reliable ground plane and is **not** recorded as a verified defect. Lowest visible pixels vary, but that is neither effective-contact tracking nor a two-dimensional no-slip measurement. The ideal loop duration is approximately 65/60 seconds; finite-step native events and movie durations are recorded separately, rather than asserting an exact 1.1-second authored period. This original is not recommended for production.

## Other useful exclusions

These are source/style filters, not claims about unseen motion:

| Original | Evidence | Reason not advanced |
| --- | --- | --- |
| College Student 2 — animatedom | Official Rive post 10890, actual thumbnail | Very slender legs and carried books. |
| Character rigging and animation — deborah.n.oliveira | Official Rive post 13636, actual thumbnail | Large boots and stylized proportions. |
| 5-State walk/run/jump/box — daramolao-WRM34 | Official Rive post 12284, actual thumbnail | Boxing gloves and oblique/front orientation. |
| Animated Walking Man — JayNick | [Openclipart source](https://openclipart.org/detail/188969/animated-walking-man), [CC0 policy](https://openclipart.org/share) | Round head and line limbs; SMIL download failed, motion not reviewed. |
| Cartoon Male Turn Around And Walk Cycle Sheet — Technopeasant / Graham L. Wilson | [OpenGameArt source](https://opengameart.org/content/cartoon-male-turn-around-and-walk-cycle-sheet), marked CC0 | Cartoon sprite-sheet style; only the sheet was inspected, not a played loop. |
| Walking to Work — Wildan Trinanda | [Original Lottie](https://lottiefiles.com/free-animation/walking-to-work-0AI79ErSaE), [Simple License](https://lottiefiles.com/page/license), **not CC** | Actual 12-pose review shows a small head, long legs and narrow shoulders. No silent license-route change. |
| Chat Walk Cycle — Kelly Loh | [Original page](https://lottiefiles.com/free-animation/chat-walk-cycle-7n6L8PQcVm), Simple License, **not CC** | Holds a large chat bubble, with bag/oversized shoes. |

Wildan's unmodified 30fps, 36-frame Lottie was rendered as 1.2-second normal, 4.8-second quarter-speed and 12-second ten-loop previews. These demonstrate the proportion concern, not a passing fallback. Sanjib Paul's expression-bearing Lottie was not executed or declared compatible with the light player. Free downloads and valid JSON establish neither a CC license nor suitable motion.

## Evidence and verification

Local evidence is under `.scratch/hitu-character/cc-parallel-2026-10-30/`:

- `audit/`: source 5230, original-ID index, historical contact sheet, independent motion review.
- `rive/`: official query responses, three thumbnail sheets, source 18298, native inventory, timeline precision, state-machine poses and movies. The Rive subagent ended before its narrative report; the primary agent reviewed saved artifacts and messages instead of treating agent status as validation.
- `open-sources/`: individual source/license findings, Wildan source JSON, renders and observation limits.
- `root/`: consolidated `review.html`, seven movies, pose sheets, native captures, `summary.json` and browser evidence.

The local review serves explicitly allowed assets and includes author/source/license links and modification notes. It uses no CDN. Actions are unchanged; modifications are offline capture, fit and slow review only. A downloaded `.riv` does not prove inspection of an editable `.rev` project. No conversion or account export is claimed.

Fresh focused verification on 2026-10-31: the review loaded at 390px and 1440px without horizontal overflow; all seven movies reached their ends without media/page errors. Observed durations were 1.583333, 6.333333, 15.833333, 1.1, 4.4, 11 and 5 seconds. Source hashes and copies in the consolidated page were checked independently. These are review-delivery checks, not gait acceptance, performance certification or a new package/regression pass.

The exact-path verification dry run exited 0 for this audit. It selected 82 unit files through broad `docs/audits/**` indirect-input declarations, including the separate Geist ledger and token-governance tests; no browser, corpus, screenshot, typecheck, build or package steps were selected. The 82-file step was omitted because this new research narrative changes none of those ledger, token or component inputs. Focused equivalents were `check-review.mjs` (exit 0, actual seven-video playback and both widths), `summarize.mjs` (exit 0, source hashes and identical copied films) and `check-audit.mjs` (exit 0, UTF-8 and whitespace). Planner output is retained in `root/verification-plan.txt`. No whole-workspace coverage is claimed for the 206 excluded dirty paths.

No candidate reached the stage requiring whole-cycle effective-contact-point 2D residuals, conversion acceptance or production integration. The 1px-at-512px contact target remains unverified; bottommost shoe pixels are not substituted for it. CREDITS and production notices were not expanded for rejected local research assets; the review retains attribution. This round adds only this audit and local scratch artifacts, preserving prior dirty changes and the accepted wave.

The next adoption gate remains an original with both suitable proportions and credible ordinary walking. There is no visual-selection question for this batch, no approved new walk, and no claim that the overall replacement task is complete.
