# Prompt History List

Rows of previously sent prompts. Clicking a row (or its reuse affordance)
reports the item through `onReuse`; an optional remove button reports through
`onRemove`. The parent owns the list — remove the item from its own state.

## When to use

- A "recent prompts" panel or history drawer.
- Most recent first; pass timestamps as dotmatrix `meta`.

Do not use for curated, saved prompts — use Saved Prompts there.

## Installation

```bash
npx shadcn@latest add @kumi/prompt-history-list
```

## Usage

```tsx
import { PromptHistoryList } from "@kumi/ui/prompt-history-list"

<PromptHistoryList
  label="Recent prompts"
  items={[{ id: "p1", text: "Summarize the risks", meta: "09:14" }]}
  onReuse={(item) => fillComposer(item.text)}
  onRemove={(item) => removeFromHistory(item.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `PromptHistoryItem[]` | `[]` | Past prompts (`id`, `text`, optional `meta` and `source`). |
| `label` | `string` | — | Heading above the rows, with a prompt count. |
| `emptyLabel` | `string` | `"No prompts yet…"` | Shown when `items` is empty. |
| `onReuse` | `(item) => void` | — | Fired when a row is reused. |
| `onRemove` | `(item) => void` | — | Enables the per-row remove button. |
| `variant` | `default \| quiet` | `default` | Row surface. |
| `size` | `sm \| md` | `md` | Row padding and text size. |

## Accessibility

Rows and remove buttons are native buttons with visible focus rings and
explicit `aria-label`s. Touch targets are at least 44px tall on small screens.

## Do / Don't

- Do keep the parent as the source of truth for removal.
- Don't auto-delete a row inside the component; it only reports intent.
- Don't reuse a prompt silently — surface what was filled or sent.
