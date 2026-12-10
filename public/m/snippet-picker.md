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
- Preview and copied state are announced via `aria-live`; the copied state prints a word and shows an emerald dot, never color alone.
- Rows and actions keep 44px touch targets on phones.

## Motion

- Selecting a snippet eases the row highlight (150ms `--ease-snappy`), pops the check (`s02-check-pop`) and fades the preview in (`s02-tooltip-in`); rows depress to 0.98 on press.
- Copying crossfades the copy glyph into a check and flips the footer word to `COPIED` with the emerald indicator.
- Long previews and the draft scroll inside themselves (`overscroll-contain`); `prefers-reduced-motion` collapses every tween to its end state.
- The living example moves the selection every ~2.6s, pauses on hover or focus, and hands over permanently once you interact.

## Do / Don't

- Do keep snippets short and self-contained.
- Don't store secrets in snippets.
