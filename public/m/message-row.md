# Message Row

The generic building block: avatar, header and footer around a bubble. Role-specific rows (`user-message`, `assistant-message`) cover common cases.

## Installation

```bash
npx shadcn@latest add @kumi/message-row
```

## Usage

```tsx
import { MessageRow } from "@kumi/ui/message-row"

export default function Demo() {
  return (
    <MessageRow author="Assistant" time="08:41" footer="1.2s · 3 sources">
      Vector search returned 128 chunks.
    </MessageRow>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | "start" | "end" | "start" | Row alignment |
| `author` | string | — | Header sender name |
| `time` | string | — | Dotmatrix timestamp |
| `initials` | string | derived | Avatar initials |
| `avatar` | ReactNode | — | Custom avatar node |
| `bubbleVariant` | Bubble variant | by align | Bubble surface |
| `footer` | ReactNode | — | Footer slot |
| `children` | ReactNode | — | Bubble text |

## Accessibility

- The header and footer slots keep meta in dotmatrix type; bubble text stays `text-sm`.
- A custom `avatar` replaces the initials avatar without changing row semantics.

## Interaction

- The root reports `data-align` and `data-has-footer`. The header fades when author or time changes (keyed remount, instant under reduced motion); long authors truncate and timestamps stay tabular at 390px.
- The docs example autoplays flipping alignment every 2.6s (author, bubble, and footer follow), pauses on hover/focus, hands over permanently on first interaction, and is static under `prefers-reduced-motion`.

## Do / Don't

- Use when a turn doesn't fit the user/assistant presets.
- Pass `footer` for status or latency readouts.
- Use `user-message`/`assistant-message` for standard turns.
- Don't pass interactive controls as bubble text; use the footer slot.
