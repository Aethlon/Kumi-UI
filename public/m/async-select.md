# Async Select

A combobox that debounces typed queries and shows a loading row while results resolve.

## When to use

selecting from a remote or large list

- Do not use it for small static lists that can ship in full.

## Installation

```tsx
import { AsyncSelect } from "@kumi/ui/async-select"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loadOptions` | `(query: string) => Promise<Option[]>` | — | Async source; omit to simulate over `options` |
| `options` | `Option[]` | `[]` | Simulated source data |
| `debounceMs` / `delayMs` | `number` | `250` / `450` | Debounce window and simulated latency |
| `onValueChange` | `(value: string) => void` | — | Fires when an option is chosen |
| `className` | `string` | — | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Typing debounces for `debounceMs`, then a Searching row with spinner appears (`aria-busy` on the listbox and a polite status). Arrow keys and Enter choose once results land; Escape closes. Timers are cancelled on unmount and on every new query.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
