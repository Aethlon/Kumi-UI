# Log viewer

Streamed log lines filtered by level. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/log-viewer
```

## Usage

```tsx
import { LogViewer } from "@kumi/ui/log-viewer"

export default function LogViewerDemo() {
  return (
    <LogViewer
      lines={[
        { time: "08:41:32", level: "info", text: "agent run #2048 dispatched" },
        { time: "08:41:40", level: "debug", text: "vector store query latency 41ms" },
        { time: "08:41:43", level: "warn", text: "RELAY-B77C heartbeat missed (1/2)" },
        { time: "08:42:01", level: "error", text: "fetch_telemetry timeout after 2000ms" },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Machine output uses the mono face; logs expose role="log" so assistive tech can follow streams.
- Decorative prompts and glyphs are aria-hidden; the text content stays readable.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the surface; content itself is read-only.

## Motion

- Changing the level filter replays a short staggered list entrance (`s02-list-in`, ≤300ms total) and the line count pops; severity colour lives on the dot while the level word stays printed and muted.
- The body is a `role="log"` region that scrolls internally (`overscroll-contain`) at 390px.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`diagnostics-panel`](#/docs/diagnostics-panel) — Diagnostics panel
- [`json-viewer`](#/docs/json-viewer) — JSON viewer
