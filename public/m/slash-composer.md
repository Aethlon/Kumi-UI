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

## Do / Don't

- Do keep `insert` strings plain Markdown you can render downstream.
- Don't add hundreds of commands client-side; filter them before passing in.
