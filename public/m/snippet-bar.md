# Snippet Bar

Compact one-row snippet surface for insertion points: code icon, title, one-line preview, language badge, copy, insert, and dismiss. The preview and badge yield space on a 390px viewport.

## Installation

```bash
npx shadcn@latest add @kumi/snippet-bar
```

## Usage

```tsx
import { SnippetBar } from "@kumi/ui/snippet-bar"

<SnippetBar title="Ease token" code={CODE} language="ts" onInsert={insert} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Snippet name |
| `code` | string | — | Full snippet; first non-empty line previews |
| `language` | string | — | Badge label (hidden below `sm`) |
| `onInsert` / `insertLabel` | `(code) => void` / string | `"Insert"` | Insert action |
| `onCopy` | `(code) => void` | — | Copy callback |
| `dismissible` / `dismissed` / `defaultDismissed` / `onDismiss` | boolean / callback | `true` / `false` | Dismiss behaviour |

## Accessibility

- Copy flips its name to "Copied"; dismiss is named `Dismiss <title>`; insert is a labelled button.
- The preview is decorative (`aria-hidden`) — the full code is reachable via copy/insert, and the title carries the identity.
- Dismissing removes the bar from the tree; controlled usage can restore it (see the example's Undo).

## Do / Don't

- Do use `snippet-bar` inline where a snippet can be inserted, e.g. above a composer.
- Don't use it as a card — `snippet-card` shows the full numbered code with tags and bookmarking.
