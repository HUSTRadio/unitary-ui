# Destructive Action Modal

> Route: `/components/destructive-action-modal`

Ask users to type a matching phrase before they can confirm a high-risk action such as deletion.

[Back to Components](#/components)

# Destructive Action Modal

destructive-action-modal

Ask users to type a matching phrase before they can confirm a high-risk action such as deletion.

## When to use

- Use DestructiveActionModal when users must type a phrase to confirm a project deletion, key revocation, or plan downgrade.
- Even if you can restore deleted data, the deletion may affect the whole team. Name the affected resource or team in the title and omit the warning about irreversible actions.
- Users can submit only when their entry matches verificationPhrase exactly.

## When not to use

- Saving a draft rarely needs a dialog. If users need to confirm that they want to discard changes, use a regular Modal without a confirmation phrase.
- Skip typed confirmation for a minor refresh or an action users can undo immediately.
- Use Toast for messages that let people keep working.

## Examples

### Default destructive confirmation

The dialog explains what deleting the project will do. To confirm, type the project name next-year-boilerplate, the value of verificationPhrase.

### Reversible destructive action

Keep the confirmation step for a reversible action that requires care. Omit the warning about permanent changes.

### Loading state

Both buttons stay disabled during the request. The parent controls open and closes the dialog when the request succeeds.

### Error handling

Keep the dialog open if the request fails so the user can retry.

## Accessibility

- The input gets focus when the dialog opens. The confirm button stays disabled until the phrase matches exactly.
- Use a title-case action such as "Delete Project" for the title. Avoid questions.
- The loading state disables both buttons to prevent duplicate submissions.

## Controlled behavior

- Control open from the parent. Close the dialog on success and leave it open on failure so the user can retry.
- Set loading in the parent to disable both buttons while the request runs.
- The input gets focus on open and checks the phrase as the user types.

## Responsive behavior

- The dialog stays centered at every screen size. Users can scroll inside it when the content exceeds the height limit.
- The height limit is the smaller of 800px and 80vh. Browsers that support dynamic viewport units use 80dvh in place of 80vh.

## Theme behavior

- The warning for irreversible actions and the enabled confirm button use red to draw attention to the consequences.
- The warning stays red in both light and dark themes.

## Live Demo

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalDefault21B111CBExample() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
    }, 1500);
  };

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description={
          <>
            <span className="font-medium">next-year-boilerplate</span> and all its deployments,
            domains, and environment variables will be permanently deleted.
          </>
        }
        irreversibleDescription="Deleting next-year-boilerplate cannot be undone."
        loading={loading}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="next-year-boilerplate"
      />
    </>
  );
}
```

## Reversible

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalReversible6E7D6697Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Disable Unitary Authentication
      </Button>
      <DestructiveActionModal
        confirmLabel="Disable Unitary Authentication"
        description="Anyone signed in will be able to manage this integration without being a member of your workspace."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Disable Unitary Authentication"
        verificationPhrase="disable unitary authentication"
      />
    </>
  );
}
```

## Loading

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalLoadingDC380888Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description="my-project and all its deployments will be permanently deleted."
        irreversibleDescription="Deleting my-project cannot be undone."
        loading
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          /* no-op while loading */
        }}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="my-project"
      />
    </>
  );
}
```

## With error

```tsx
import { Button } from "@hustradio/unitary-ui";
import { DestructiveActionModal } from "@hustradio/unitary-ui";
import { useState } from "react";

export function DestructiveActionModalWithError3E9E4249Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button typeName="button" type="error" size="small" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <DestructiveActionModal
        confirmLabel="Delete Project"
        description="my-project and all its deployments will be permanently deleted."
        error="Couldn’t delete project. Try again."
        irreversibleDescription="Deleting my-project cannot be undone."
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        open={open}
        title="Delete Project"
        verificationLabel="project name"
        verificationPhrase="my-project"
      />
    </>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { DestructiveActionModal } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">open</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled dialog state.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onCancel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Handles cancellation and dismissal.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onConfirm</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Owns the destructive action.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">title</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Dialog title.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">description</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Consequence description.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">confirmLabel</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Confirmation button label.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">verificationPhrase</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Exact phrase required to unlock confirmation.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">verificationLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Noun used in the verification prompt.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">irreversibleDescription</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Optional irreversible-action warning band.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">loading</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Disables both actions and shows progress.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">error</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string | Error</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Inline confirmation error.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use DestructiveActionModal when users must type a phrase to confirm a project deletion, key rotation, or plan downgrade.
- For a reversible action, you can still ask users to type a phrase to confirm what it affects. Omit irreversibleDescription.
- Saving a draft rarely needs a dialog. Use a regular Modal to confirm whether to discard changes.
- Name the action and its target in the title, for example, "Delete Project".
- Match confirmLabel to the title so users know exactly what the button will do.
- Set loading to disable both buttons during submission. Set open to false only after the request succeeds. If it fails, leave the dialog open so the user can retry.
- The input gets focus when the dialog opens. Users can submit only when the text matches verificationPhrase exactly.
- This dialog is one of two overlays in the library with a blurred backdrop. Blur distinguishes the foreground layer, such as the main screen, an AI suggestion, or a temporary panel. Always use the shared --uni-overlay-backdrop-blur token. Ask the design team before adding another blurred overlay.
