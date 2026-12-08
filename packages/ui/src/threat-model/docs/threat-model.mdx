# Threat model

Data flow across trusted and public zones, with risky flows in rose and per-risk counts. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/threat-model
```

## Usage

```tsx
import { ThreatModel } from "@kumi/ui/threat-model"

export default function ThreatModelDemo() {
  return (
    <ThreatModel
      trustedLabel="Trusted zone"
      untrustedLabel="Public zone"
      nodes={[
        { id: "user", label: "User", kind: "actor", trust: "untrusted" },
        { id: "browser", label: "Browser app", kind: "process", trust: "untrusted" },
        { id: "idp", label: "External IdP", kind: "external", trust: "untrusted" },
        { id: "gateway", label: "API gateway", kind: "process", trust: "trusted" },
        { id: "auth", label: "Auth service", kind: "process", trust: "trusted" },
        { id: "tokens", label: "Token store", kind: "store", trust: "trusted" },
        { id: "audit", label: "Audit log", kind: "store", trust: "trusted" },
      ]}
      flows={[
        { from: "user", to: "browser", label: "credentials", risk: "warn" },
        { from: "browser", to: "gateway", label: "session cookie" },
        { from: "gateway", to: "auth", label: "refresh grant" },
        { from: "auth", to: "tokens", label: "signing keys", risk: "high" },
        { from: "idp", to: "auth", label: "id_token", risk: "warn" },
        { from: "auth", to: "audit", label: "audit event" },
        { from: "tokens", to: "gateway", label: "token lookup", risk: "warn" },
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

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`model-benchmark-card`](#/docs/model-benchmark-card) — Model benchmark card
- [`cost-waterfall`](#/docs/cost-waterfall) — Cost waterfall
