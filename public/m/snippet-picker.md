# Snippet Picker

Search code snippets, select one, preview it, then insert it into a draft or copy it.

## Install

```tsx
import { SnippetPicker } from "@kumi/ui/snippet-picker"
```

## Usage

```tsx
const [id, setId] = React.useState("fetch")
const [draft, setDraft] = React.useState("")
<SnippetPicker value={id} onValueChange={setId} draftValue={draft} onDraftValueChange={setDraft} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Snippets"` | Visible picker label |
| `value` / `defaultValue` | string | first snippet | Controlled selected snippet id |
| `onValueChange` | `(id: string) => void` | — | Called when selection changes |
| `draftValue` / `defaultDraftValue` | string | `""` | Controlled draft text |
| `onDraftValueChange` | `(value: string) => void` | — | Called on draft edits/insert |
| `snippets` | `{ id, title, content, language?, shortcut? }[]` | starter set | Snippets offered |
| `onSnippetInsert` | `(snippet) => void` | — | Called when inserted |
| `disabled` | boolean | `false` | Disables everything |

## Accessibility

- Snippets are a `radiogroup` of `radio` buttons; search covers title, language, shortcut, and content.
- Copy failures fall back silently (clipboard may be unavailable) — the draft insert always works.
- Preview and copied state are announced via `aria-live`.

## Do / Don't

- Do keep snippets short and self-contained.
- Don't store secrets in snippets.
