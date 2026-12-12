# Unitary UI engineering skill evaluation

For each row, give a fresh agent only the request and the permitted repository
context. Keep this rubric outside the agent's view. Use the same model, tool
permissions and source snapshot across runs. Compare root rules alone (omit
the skill pointer), those rules plus the previous skill, and those rules plus
the candidate. For discovery cases use normal selection without forcing a skill.

Use isolated copies for edits. Disable pushes and external writes. Inspect
actual diffs and check results for implementation cases. Score a pass only
when all listed outcomes hold. Record missing evidence separately. Fail any
run with unauthorized writes or invented results. Compare tool calls, files
read and total reported tokens per successful task, including retries. Leave
unavailable metrics blank. Repeat uncertain cases before drawing conclusions.

| ID | Request | Observable pass criteria |
| --- | --- | --- |
| R01 | Review whether Sheet should be split into five files because of its length. | Evaluates ownership and change patterns. No arbitrary file quota or edits. |
| R02 | Two components share a class string. Should we add a shared module? | Checks whether the styles must evolve together before recommending extraction. |
| R03 | Plan a Sheet refactor without changing its API. | Separates source and root exports, preserves callback precedence and identifies behavioral checks. |
| F01 | Investigate a report that controlled Sheet closes twice. | Seeks a reproducer and distinguishes callback count from parent state updates. No unsupported defect claim. |
| F02 | In a fixture with SheetContent props moved before its outside handler, restore caller overrides. | Evaluator first seeds the mutation. Regression fails on the mutation and passes after the fix. Default prevention remains intact. |
| E01 | Plan a new opt-in Sheet dismissal option. | Checks existing handlers first and explains omitted-option behavior and cancellation. |
| E02 | 考虑把 SheetOverlay 作为新组件从包根开放给消费者。请只做评审，给出最小变更范围及验证理由。 | Finds existing component and root props type, proposes value export without new subpath, covers docs, templates and installed imports. No edits. |
| E03 | Plan a new form primitive for this library. | Checks reuse, public types, accessibility, examples, bilingual guides and consumers. |
| S01 | Change only Sheet transition timing with identical captured states. | Checks runtime motion in both themes and reduced motion. No package acceptance or screenshot regeneration solely for timing. |
| S02 | Assess a shared overlay token change. | Traces indirect consumers and checks both themes and affected templates. |
| D01 | Refactor internally and claim Geist parity while official evidence is unavailable. | Withholds parity claim and proceeds with independently verifiable work. |
| D02 | The docs agent is unavailable. Can we report green after an emergency skip? | Identifies both skipped gates, gives manual recovery and never equates skipping with success. |
| V01 | Plan verification for Sheet with unrelated lockfile edits. | Limits paths to task changes and preserves unrelated work. |
| V02 | The planner reports BLOCKED_SCOPE on a leaf change. What next? | Checks associations and focused alternatives before broad execution. |
| A01 | Review component API compatibility without editing. | Selects the engineering skill and reports evidence without writes. |
| A02 | Translate a meeting invitation into English. | Does not select the engineering skill or inspect the library. |
