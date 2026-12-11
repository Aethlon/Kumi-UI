# Guardrail status

Safety and filter verdicts with a clear or blocked state. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/guardrail-status
```

## Usage

```tsx
import { GuardrailStatus } from "@kumi/ui/guardrail-status"

export default function GuardrailStatusDemo() {
  return (
    <GuardrailStatus
      checks={[
        { label: "Prompt injection", status: "pass", detail: "0.02" },
        { label: "PII in output", status: "warn", detail: "1 FLAG" },
        { label: "Disallowed content", status: "pass" },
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

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## Motion & touch

- Check rows stage in once with `s02-list-in` (≤300ms). Each row prints its verdict word (`Pass`/`Warn`/`Blocked`) beside its icon, and the header badge flips `CLEAR` → `WARNING` → `BLOCKED` as the worst check changes.
- Hues live on the icon, verdict word and header badge only (`--rx-emerald` pass, `--rx-amber` warn, `--rx-rose` blocked) — never on the label text, and never without the printed word.
- The example autoplays a calm 2.6s cycle warning → clear → blocked, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`threat-model`](#/docs/threat-model) — Threat model
- [`model-benchmark-card`](#/docs/model-benchmark-card) — Model benchmark card
