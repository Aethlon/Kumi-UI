# Slash Composer

Type `/` at the start of a line to filter insert commands in an inline panel; Enter inserts the block, Escape dismisses.

## Install

```tsx
import { SlashComposer } from "@kumi/ui/slash-composer"
```

## Usage

```tsx
const [text, setText] = React.useState("")
<SlashComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Draft"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and picks |
| `commands` | `{ id, label, description?, insert }[]` | starter set | Commands offered after `/` |
| `onCommandSelect` | `(command) => void` | — | Called with the picked command |
| `disabled` | boolean | `false` | Disables the draft and panel |

## Accessibility

- The draft is a combobox with `aria-activedescendant` tracking the active command.
- ArrowUp/ArrowDown move, Enter inserts, Escape dismisses until the text changes.
- A slash mid-line (e.g. in a URL) never opens the panel.
- Options are not tab stops (the combobox owns focus); options and controls keep 44px touch targets on phones.

## Motion

- The inline panel reveals and collapses with `grid-template-rows: 0fr → 1fr` + opacity (200ms, `--ease-smooth`) instead of mounting and vanishing; it stays mounted through the collapse so the exit is visible, then leaves the accessibility tree via `aria-hidden`.
- Options stagger in (`s02-list-in`), ease their active highlight (150ms), and depress to 0.98 on press.
- `prefers-reduced-motion` collapses the reveal and press tweens to their end states. The living example cycles slash frames every ~2.6s, pauses on hover or focus, and hands over permanently once you interact.

## Do / Don't

- Do keep `insert` strings plain Markdown you can render downstream.
- Don't add hundreds of commands client-side; filter them before passing in.
