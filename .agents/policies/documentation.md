# Documentation policy

Except for instructions addressed to LLMs, write explanatory documentation and valuable maintenance comments in Simplified Chinese first, with an equivalent English alternative.

Verify canonical implementation exports, TypeScript props, live demos, API registries, human documentation, and generated reference pages. Never invent an API, state, event, accessibility behavior, or demo identifier.

Keep locale-neutral route IDs, example IDs, API names, code, commands, and links identical across locales. Deterministic generation and validation results are authoritative over prose or changelog claims.

## Reader walkthrough

Apply this procedure when writing or reviewing human-facing documentation.

1. Identify who opens the page and what they came to do. Read it in their order of use. A new user needs requirements, an install command, and a working example. A first-time contributor needs a dev command, the page to open, the file to edit, and a focused check. A release maintainer needs the publish and recovery instructions.
2. For a repository-wide review, inventory tracked hand-written docs and prose rendered from source, including project and template READMEs, guides, reference pages, and maintenance notes. For a scoped change, inspect the affected pages and their entry points. Apply edits within the current task's write boundary. Treat generated pages, reproduced upstream material, license text, attribution, and dated evidence according to their purpose.
3. Put the reader's first action and expected result near the top. Include the prerequisites, working directory, input, and outcome needed to follow each procedure. Link advanced cases to the guide that owns them. Keep agent instructions in AGENTS.md and its fixed task fragments.
4. Use Humanizer-zh for Chinese prose when available in an interactive session. This checklist is the runner's self-contained editing procedure. Remove filler, duplicate explanations, vague claims, and unnecessary jargon when they impede reading. Preserve technical terms, conditions, uncertainty, attribution, and the author's tone. Keep code, commands, data, IDs, and links intact unless repository evidence supports an intentional correction. Check incoming links when changing headings or paths.
5. Walk through the revised page as a first-time reader. Check that examples and commands match repository entry points, links lead to the next useful step, and both languages retain the same steps, facts, and limits. Leave clear passages alone. For rendered prose, edit the source and have its normal generator rebuild the corpus.
