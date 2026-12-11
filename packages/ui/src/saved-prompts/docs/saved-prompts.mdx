# Saved Prompts

The user's own saved prompts, with a count badge and per-row removal. The
parent owns the list: this component reports use and removal, it never
mutates data itself.

## When to use

- A "saved" section in a prompt picker or sidebar.
- Pair with Prompt History List for a two-section picker.

Do not use for system-curated prompts — use Prompt Library Row there.

## Installation

```bash
npx shadcn@latest add @kumi/saved-prompts
```

## Usage

```tsx
import { SavedPrompts } from "@kumi/ui/saved-prompts"

<SavedPrompts
  items={[{ id: "s1", text: "Turn these notes into a status update" }]}
  onUse={(item) => fillComposer(item.text)}
  onRemove={(item) => unsavePrompt(item.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SavedPromptItem[]` | `[]` | Saved prompts (`id`, `text`, optional `note` and `meta`). |
| `label` | `string` | `"Saved prompts"` | Heading above the rows. |
| `emptyLabel` | `string` | `"No saved prompts yet…"` | Shown when `items` is empty. |
| `onUse` | `(item) => void` | — | Fired when a row is used. |
| `onRemove` | `(item) => void` | — | Enables the per-row remove button. |
| `variant` | `default \| quiet` | `default` | Row surface. |
| `size` | `sm \| md` | `md` | Row padding and text size. |

## Accessibility

Rows and remove buttons are native buttons with visible focus rings and
explicit `aria-label`s; the count badge is plain text. Touch targets are at
least 44px tall on small screens.

## Micro-interactions

- Rows and the remove button are 44px touch targets with a 120ms
  `--ease-snappy` press (`active:scale-[0.98]`); hover tints always have a
  focus/active equivalent and rows reveal with `s02-reveal` on mount.
- The count badge is keyed by total so a save/remove re-pops
  (`s02-check-pop`) instead of silently changing.
- The example uses the next saved prompt every 2.6s, pauses on hover/focus,
  hands over permanently on the first pointer/click interaction, and stays
  static under `prefers-reduced-motion`.

## Do / Don't

- Do remove the item in the parent when `onRemove` fires.
- Don't confirm inline — removal here is cheap and reversible upstream.
- Don't mix saved prompts and history in one list; keep the concepts apart.
