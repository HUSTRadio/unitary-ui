---
name: unitary-ui-engineering
description: >-
  Design, refactor, fix, or review Unitary UI components, shared styles and
  library APIs. Use for component boundaries, interaction behavior, public
  exports, consumer compatibility and verification scope.
metadata:
  version: "0.2.0"
---

# Unitary UI Engineering

Follow root `AGENTS.md` for repository gates and delivery. A task manifest's
write limits apply to that task. The docs-update allowlist does not restrict
ordinary implementation work.

## Define the intended change

- **Review or plan** — stay read-only unless asked to implement. Cite the
  affected code, observable consequence and smallest remedy.
- **Fix** — reproduce the failure, trace its cause and add a regression test
  that distinguishes the broken behavior from the fix.
- **Extend** — specify new behavior, defaults and what existing callers
  observe when they omit the option. Check existing primitives before adding one.
- **Refactor** — preserve observable behavior. Extract only when a boundary
  hides coherent complexity or localizes a likely change. File length, repeated
  constants and caller count alone prove little. Keep the structure if no
  useful boundary emerges. Add characterization tests where evidence is missing.

## Trace the affected contracts

Start with the implementation and nearest tests. Follow relevant consumers
and expand when another contract is implicated. Consult history if the purpose
of code being removed is unclear. Stop exploratory reading once the change,
risks and required checks are clear.

- **Interaction** — trace controlled and uncontrolled state, callback order,
  cancellation, prop spread precedence, focus, accessibility and DOM hooks.
- **Exports** — check named and default declarations separately. Trace values
  and types through `src/lib/index.ts` and `src/lib/bundle.ts`. A root symbol
  rarely needs a new package subpath. Keep internal helpers off the public surface.
- **Styles** — trace utility classes and token owners through both themes.
  For motion, check transitions and reduced motion. Skip screenshot regeneration
  for motion-only changes when captured states stay identical.
- **Consumers** — for public changes check templates, demo IDs and canonical
  bilingual docs. Regenerate derived pages through the docs build. Require
  official evidence for new Geist parity claims. Missing evidence blocks only
  the claim that depends on it.

## Match evidence to risk

Use the root validation workflow with task-owned paths. On `BLOCKED_SCOPE`,
check associations and use focused equivalents for excessive selections.
Prove interactions in a browser and package boundaries with installed consumers
and package contents. Source matches and builds alone cannot prove behavior.

If the docs agent fails, reconcile docs manually and run deterministic checks.
Emergency pre-push bypass skips both screenshot and docs gates. Require explicit
bypass authorization and disclose skipped checks. Report remaining drift as
blocked with the failed command, exit status and recovery condition.
