# Command Composer

Search a command list and append the pick (`/command `) to a controlled draft. Recent picks stay visible as badges.

## Install

```tsx
import { CommandComposer } from "@kumi/ui/command-composer"
```

## Usage

```tsx
const [text, setText] = React.useState("")
<CommandComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Command"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and picks |
| `commands` | `{ id, label, description?, insert? }[]` | starter set | Commands offered in the list |
| `onCommandSelect` | `(command) => void` | — | Called with the picked command |
| `disabled` | boolean | `false` | Disables search, list, and draft |

## Accessibility

- The search field is a combobox with `aria-activedescendant`; ArrowUp/ArrowDown move, Enter picks, Escape clears the filter.
- Recent picks are `aria-live` badges, so screen readers announce new entries.
- Options are buttons with visible focus rings, 44px tall on touch screens, and a `0.98` press.

## Motion

- Options tween their highlight (150ms, `--ease-snappy`); the list staggers in with `s02-list-in`, the empty state and recent badges pop in, and matches swap without a snap.
- The long list scrolls inside itself (`overscroll-contain`).
- The example cycles the draft through picked commands every 2.8s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Do / Don't

- Do set `insert` when a command should append more than `/label `.
- Don't treat this as an executor — it composes text; running it is your app's job.
