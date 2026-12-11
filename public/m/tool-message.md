# Tool Message

A collapsible tool invocation row: tool name in dotmatrix type, a status badge, and the output in an outline bubble.

## Installation

```bash
npx shadcn@latest add @kumi/tool-message
```

## Usage

```tsx
import { ToolMessage } from "@kumi/ui/tool-message"

export default function Demo() {
  return (
    <ToolMessage toolName="search_docs" status="done" time="08:41">
      12 hits in 84ms · top hit: relay-heartbeat.md
    </ToolMessage>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `toolName` | string | "tool" | Tool/function name |
| `status` | "running" | "done" | "error" | "done" | Status badge |
| `time` | string | — | Dotmatrix timestamp |
| `defaultOpen` | boolean | true | Starts expanded |
| `children` | ReactNode | — | Tool output |

## Motion

- The output stays mounted and reveals on a `grid-template-rows: 0fr → 1fr` + opacity tween (`--ease-smooth`), keyed by `data-state` on `[data-slot="tool-message-output"]`; while closed it is `inert`/`aria-hidden`. The header is a 44px touch target with hover/active tints and a rotating chevron on `--ease-snappy`.
- Status colour lives only on the badge dot (`--brand` running, `--rx-emerald` done, `--rx-rose` error) and always sits beside the printed status word.

## Accessibility

- The header is a real button with `aria-expanded`/`aria-controls` and a visible focus ring.

## Do / Don't

- Use for function/tool calls inside agent threads.
- Set `status` from the run state instead of restyling the badge yourself.
- Use for user-visible prose — use `assistant-message`.
- Don't nest interactive controls inside the output bubble.
