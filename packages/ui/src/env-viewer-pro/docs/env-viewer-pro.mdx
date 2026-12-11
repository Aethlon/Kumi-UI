# Env viewer pro

Grouped environment variables with masked secrets, reveal controls and copy. Developer components surface IDE-style content such as files, diffs, terminals, and logs. For a plain ungrouped list use `env-viewer`.

## Installation

```bash
npx shadcn@latest add @kumi/env-viewer-pro
```

## Usage

```tsx
import { EnvViewerPro } from "@kumi/ui/env-viewer-pro"

export default function EnvViewerProDemo() {
  return (
    <EnvViewerPro
      variables={[
        { key: "APP_ENV", value: "production", group: "app" },
        { key: "WEBHOOK_SECRET", value: "whsec_grid_42", group: "app", secret: true },
      ]}
    />
  )
}
```

## API

- `variables` — `{ key, value, secret?, group?, description? }[]`.
- `title` — string. Default `"Environment"`.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

Secret values render as a fixed mask until revealed per-row (eye toggle) or all at once ("Reveal all"). Search matches key, description and group; the group segmented control appears when more than one group exists. Each row copies `KEY=value` (unmasked) — treat clipboard contents as sensitive.

## Accessibility

- Reveal toggles are buttons with `aria-label` ("Reveal KEY"/"Hide KEY") and `aria-pressed`.
- Masked values are never exposed in the DOM text; the mask is plain text, not an image.
- Keyboard: `Tab` through search, group filter, reveal-all and row actions.

## Motion

- Transitions are eased tweens only — never spring physics.
- `prefers-reduced-motion` is honoured globally.

## When to use

- Ops dashboards and settings pages where secrets must stay masked by default.

## When not to use

- Public documentation — never render real secrets; use placeholders.

## Related

- [`env-viewer`](#/docs/env-viewer) — Env viewer
- [`config-viewer`](#/docs/config-viewer) — Config viewer
- [`secret-input`](#/docs/secret-input) — Secret input

## Interaction notes

- Reveal/copy buttons are 44px touch targets, revealed values fade in on toggle, and copy confirms in state. The example cycles variable sets (changing counts and groups) every 2.6s, pausing on hover/focus.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
