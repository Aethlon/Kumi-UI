# List Composer

Edit bullet or numbered items inline — add, reorder, remove — then insert the formatted list into a controlled draft.

## Install

```bash
npx shadcn@latest add @kumi/list-composer
```

## Usage

```tsx
import { ListComposer } from "@kumi/ui/list-composer"

const [text, setText] = React.useState("")
<ListComposer value={text} onValueChange={setText} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"List"` | Visible label for the draft |
| `value` / `defaultValue` | string | `""` | Controlled draft text |
| `onValueChange` | `(value: string) => void` | — | Called on edits and insert |
| `defaultKind` | `"bullet" \| "numbered"` | `"bullet"` | Starting list kind |
| `defaultItems` | string[] | two starter items | Starting editor items |
| `disabled` | boolean | `false` | Disables every control |

## Accessibility

- Items are labelled `Item N`; move/remove controls carry those numbers in their names.
- Enter inside an item adds the next item and moves focus to it.
- Kind toggles use `aria-pressed`; the item count is announced via `aria-live`.

## Motion

- Item rows pop in with an eased tween (30ms stagger, capped at 10 rows) and the count badge re-pops on every change.
- Move/remove/add controls keep 44px touch targets on phones; all transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do insert once the wording is final — the draft keeps a plain-text copy.
- Don't use it as a task manager; checked-state lists belong in a todo component.
