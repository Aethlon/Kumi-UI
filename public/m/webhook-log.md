# Webhook log

Webhook deliveries by status with expandable headers, body and retry. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/webhook-log
```

## Usage

```tsx
import { WebhookLog } from "@kumi/ui/webhook-log"

export default function WebhookLogDemo() {
  return (
    <WebhookLog
      onRetry={() => undefined}
      deliveries={[
        {
          id: "DEL_9F31A",
          url: "https://api.kumi.dev/hooks/runs",
          method: "POST",
          status: 202,
          time: "08:41:32",
          event: "run.completed",
          headers: {
            "content-type": "application/json",
            "x-signature": "sha256=9f31a…",
          },
          body: JSON.stringify({ run_id: "RUN_013", status: "completed" }, null, 2),
        },
        {
          id: "DEL_9F2C0",
          url: "https://hooks.example.com/invoice-paid",
          method: "POST",
          status: 404,
          time: "08:39:07",
          event: "invoice.paid",
    // …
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
- Rows stagger in per filter (`s02-list-in`, ≤300ms, keyed by filter); delivery details stage open/closed via `grid-template-rows: 0fr → 1fr` (inert while closed); the deliveries count re-keys with a check pop. Rows and retry are 44px tall on touch screens.

## When to use

- IDE surfaces: files, diffs, terminals and logs.
- Mono face for everything machine-generated.

## When not to use

- For marketing pages — code surfaces belong in product UI.

## Related

- [`request-inspector`](#/docs/request-inspector) — Request inspector
- [`code-block`](#/docs/code-block) — Code block
