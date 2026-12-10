# Mention Composer

A draft field where typing `@` opens an inline people panel. Arrows move, Enter inserts `@Name`, Escape dismisses.

## Install

```tsx
import { MentionComposer } from "@kumi/ui/mention-composer"
```

## Usage

```tsx
const [text, setText] = React.useState("")
<MentionComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Message"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and picks |
| `people` | `{ id, label, detail? }[]` | starter set | People offered in the panel |
| `onMentionSelect` | `(person) => void` | — | Called with the picked person |
| `disabled` | boolean | `false` | Disables the draft and panel |

## Accessibility

- The draft is a combobox (`aria-expanded`, `aria-controls`, `aria-activedescendant`).
- ArrowUp/ArrowDown move the active option; Enter picks; Escape dismisses until the text changes.
- Options are real buttons with visible focus rings.

## Motion

- The people panel is an inline reveal: `grid-template-rows: 0fr → 1fr` plus opacity driven by its open state (200ms, `--ease-smooth`), with the options staggering in via `s02-list-in`.
- Options press to `scale(0.98)` and keep 44px rows on phones; the character count uses tabular numerals so it never reflows.
- All transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do pass stable `id`s for people — they anchor the active-descendant wiring.
- Don't expect server search; supply `people` filtered by your own service if needed.
