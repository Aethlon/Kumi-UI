# Schedule send

Popover datetime picker for the composer send button: **Now**, **Tomorrow · 9:00 AM**, **Monday · 9:00 AM**, or a custom `datetime-local` value.

## Installation

```bash
npx shadcn@latest add @kumi/schedule-send
```

## Usage

```tsx
import * as React from "react"
import { ScheduleSend } from "@kumi/ui/schedule-send"

export function Demo() {
  const [when, setWhen] = React.useState<Date | null>(null)
  return <ScheduleSend value={when} onChange={setWhen} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Date \| null` | — / `null` | Controlled time; `null` = send now |
| `onChange` | `(date, preset) => void` | — | `preset`: `now\|tomorrow-9am\|monday-9am\|custom` |
| `label` | `string` | `"Schedule send"` | Popover heading + trigger `aria-label` prefix |
| `variant` / `size` | `default\|quiet` / `sm\|md` | `default` / `md` | Trigger styling |

Also exports `presetDate(preset, from?)`.

## Accessibility

- Trigger is a real button naming the current choice (“Schedule send: Tomorrow…”); presets are toggle buttons (`aria-pressed`).
- Custom field has a visible label; Escape closes the popover (Base UI); focus rings on every control.
- Popover width is capped at the viewport so it stays usable at 390px; rows and trigger keep 44px touch targets on phones.

## Motion

- The popover enters and exits with the staged `s02-menu-in` / `s02-menu-out` choreography on Base UI's `data-open` / `data-closed` (exit finishes before unmount); the preset list staggers with `s02-list-in`.
- The active preset's check pops (`s02-check-pop`) while the row's background eases in; every control depresses to 0.98 on press and eases hover states at 150ms `--ease-snappy`.
- `prefers-reduced-motion` collapses the staging, stagger and press tweens to their end state.

## Do / don't

- Do treat `null` as “send immediately” in your send handler.
- Don't assume the custom value is in the future — validate in `onChange` if your queue requires future times.

## Related

- [`send-later`](#/docs/send-later) — the queued-state row after scheduling.
- [`queue-message`](#/docs/queue-message) — batch queue composer.
