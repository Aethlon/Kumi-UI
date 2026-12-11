# Env viewer

Environment variables with masked secrets and filter. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/env-viewer
```

## Usage

```tsx
import { EnvViewer } from "@kumi/ui/env-viewer"

export default function EnvViewerDemo() {
  return (
    <EnvViewer
      variables={[
        { key: "AETHLON_API_URL", value: "https://api.kumi.dev" },
        { key: "RELAY_REGION", value: "eu-west-1" },
        { key: "OPENAI_API_KEY", value: "sk-kumi-7f3k9d2", secret: true },
        { key: "WEBHOOK_SECRET", value: "whsec_grid_42", secret: true },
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

- [`regex-tester`](#/docs/regex-tester) — Regex tester
- [`inline-diff`](#/docs/inline-diff) — Inline diff

## Interaction notes

- Secret values crossfade between masked and revealed states, reveal buttons are 44px touch targets with aria-pressed, and secrets print a screen-reader word. The example cycles variable sets every 2.6s and hands over on interaction.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
