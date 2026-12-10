# Char count

Live character counter with limit, remaining count, and usage bar for composer fields. Counts Unicode code points.

## Installation

```bash
npx shadcn@latest add @kumi/char-count
```

## Usage

```tsx
import * as React from "react"
import { CharCount } from "@kumi/ui/char-count"

export function Demo() {
  const [text, setText] = React.useState("")
  return <CharCount value={text} onChange={setText} maxLength={280} label="Message" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — / `""` | Controlled or uncontrolled text |
| `onChange` | `(value: string) => void` | — | Fires on every edit |
| `maxLength` | `number` | `280` | Limit for the readout |
| `warnRatio` | `number` | `0.85` | Ratio where the readout turns amber |
| `showInput` | `boolean` | `true` | `false` renders only the counter + bar |
| `count` | `number` | — | Explicit count in readout-only mode |
| `variant` / `size` | `default\|quiet` / `sm\|md` | `default` / `md` | Card chrome and density |

## Accessibility

- Visible `<label>` linked to the textarea; the counter is referenced with `aria-describedby` and announced politely.
- Usage bar exposes `progressbar` values; over-limit state sets `aria-invalid` and rose text (never colour alone — the text also reads “over”).
- Keyboard: type normally; no custom key handling.

## Do / don't

- Do set `maxLength` to the real backend or UI limit.
- Don't hard-cap input with the native `maxLength` attribute if you need the over-limit state visible — this component deliberately allows overflow.

## Related

- [`token-count`](#/docs/token-count) — token estimate for model context.
- [`cost-estimate`](#/docs/cost-estimate) — turns tokens into money.
