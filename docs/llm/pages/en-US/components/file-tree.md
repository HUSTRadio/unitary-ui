# File Tree

> Route: `/components/file-tree`

Display files and folders with expandable directory entries.

[Back to Components](#/components)

# File Tree

file-tree

Display files and folders with expandable directory entries.

## When to use

- When you need to show a project's file or directory hierarchy in documentation, examples, or preview panels.
- When users need to expand and collapse folders to navigate a multi-level file system structure used for read-only display purposes.
- In technical docs to illustrate project structures, config file locations, or hierarchical relationships of generated results.

## When not to use

- Don't use for interactive file operations (rename, delete, upload) — a dedicated File Manager component is more appropriate.
- When dealing with hundreds of files, consider a paginated or lazily-loaded file browser instead of rendering the entire tree at once.
- Flat single-file display doesn't need File Tree — use CodeBlock or Snippet directly for individual file content.

## Examples

### Default file tree

Displays the default file tree component with expandable folder nodes and file icons in a standard hierarchical layout.

## Accessibility

- Press Tab to enter the tree. Up and Down move focus between visible items. Home and End jump to the first and last items.
- Press Right to expand a folder, then Right again to reach its first child. Left collapses a folder or moves from a file or collapsed folder to its parent.
- Press Enter or Space to toggle a folder or open a file link. Each item takes its name from its own row. Folders expose their state through aria-expanded.

## Controlled behavior

- Control FileTreeItem expansion with open and onOpenChange; use defaultOpen for the initial state.
- To support file selection, update page state in the leaf's onClick handler and mark the selected item with aria-selected. Arrow keys move focus or expand and collapse folders without changing the selection.
- onOpenChange reports the new expanded state and can be used to persist it.

## Responsive behavior

- On narrow screens the file tree may enable horizontal scrolling to accommodate long file names while maintaining indentation levels.
- Folder buttons are 28px tall; the page should provide a larger hit area for touch use.
- Set width constraints or scrolling styles on the outer container when needed.

## Theme behavior

- File and folder icons change color with theme variables, maintaining visibility across dark and light modes.
- Selection highlights and hover background colors follow the application's theme color spec, including focus indicator contrast ratios.

## Live Demo

- - main.tsx

- public

```tsx
import { FileTree, FileTreeIcon, FileTreeItem, FileTreeLabel } from "@hustradio/unitary-ui";

export function FileTreeDefault21B111CBExample() {
  return (
    <div className="w-full max-w-xs">
      <FileTree>
        <FileTreeItem>
          <FileTreeIcon type="folder-open" />
          <FileTreeLabel>app</FileTreeLabel>
          <FileTreeItem>
            <FileTreeIcon type="file" />
            <FileTreeLabel>main.tsx</FileTreeLabel>
          </FileTreeItem>
        </FileTreeItem>
        <FileTreeItem>
          <FileTreeIcon type="folder" />
          <FileTreeLabel>public</FileTreeLabel>
        </FileTreeItem>
      </FileTree>
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { FileTree, FileTreeItem, FileTreeLabel, FileTreeIcon } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">open</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled expansion state for FileTreeItem.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">defaultOpen</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Initial expansion state for FileTreeItem.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onOpenChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(open: boolean) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Receives FileTreeItem expansion changes.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">href</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Renders a leaf FileTreeItem as a link.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"file" | "folder" | "folder-open"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">FileTreeIcon glyph type.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"file"</td></tr></tbody></table>
