# Assistant Message

An agent turn: start-aligned row with avatar, header, assistant-tone bubble and a dotmatrix footer for latency or sources.

## Installation

```bash
npx shadcn@latest add @kumi/assistant-message
```

## Usage

```tsx
import { AssistantMessage } from "@kumi/ui/assistant-message"

export default function Demo() {
  return (
    <AssistantMessage time="08:41" meta="1.2s · 3 sources">
      Vector search returned 128 chunks.
    </AssistantMessage>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | string | "Assistant" | Sender name in the header |
| `time` | string | — | Dotmatrix timestamp |
| `initials` | string | derived | Avatar initials |
| `streaming` | boolean | false | Shows a pulsing cursor (reduced-motion safe) |
| `meta` | ReactNode | — | Footer content |
| `children` | ReactNode | — | Message text |

## Accessibility

- While `streaming` is on, keep the surrounding list in a polite live region so partial text is announced without focus theft.
- The cursor is `aria-hidden` decoration.

## Do / Don't

- Use `meta` for run telemetry such as latency and source counts.
- Pair with `message-actions` for copy/regenerate/feedback controls.
- Use for human turns — use `user-message`.
- Don't leave `streaming` on for completed text; the cursor implies more is coming.
