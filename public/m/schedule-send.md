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
- Popover width is capped at the viewport so it stays usable at 390px.

## Do / don't

- Do treat `null` as “send immediately” in your send handler.
- Don't assume the custom value is in the future — validate in `onChange` if your queue requires future times.

## Related

- [`send-later`](#/docs/send-later) — the queued-state row after scheduling.
- [`queue-message`](#/docs/queue-message) — batch queue composer.
