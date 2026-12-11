# Error stack trace

Framed stack trace with copy-to-clipboard. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/error-stack-trace
```

## Usage

```tsx
import { ErrorStackTrace } from "@kumi/ui/error-stack-trace"

export default function ErrorStackTraceDemo() {
  return (
    <ErrorStackTrace
      error="TypeError: Cannot read properties of undefined (reading 'agent')"
      frames={[
        { fn: "renderRun", file: "run-view.tsx", line: 42 },
        { fn: "RelayCard", file: "relay-card.tsx", line: 18 },
        { fn: "App", file: "main.tsx", line: 9 },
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

- Streams append without animation; the cursor breathes at a slow, quiet rate.
- Auto-scroll follows new lines unless the user has scrolled away from the bottom.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`api-playground`](#/docs/api-playground) — API playground
- [`env-viewer`](#/docs/env-viewer) — Env viewer

## Interaction notes

- The error prints an Error word beside a rose indicator dot (message text stays foreground), frames stagger in once per error, and copy confirms with a Copied state. The example cycles three errors every 2.6s.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
