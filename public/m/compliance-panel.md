# Compliance Panel

A governance checklist card that scores controls live and filters them by pass, fail, warning or pending status.

## Installation

```bash
npx shadcn@latest add @kumi/compliance-panel
```

## Usage

```tsx
import { CompliancePanel } from "@kumi/ui/compliance-panel"

<CompliancePanel
  title="Q3 readiness"
  controls={[
    { id: "c1", label: "MFA enforced for admins", framework: "SOC 2 · CC6.1", status: "pass" },
    { id: "c2", label: "Session timeout ≤ 15 min", framework: "SOC 2 · CC6.6", status: "fail", detail: "Currently 60 min" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Compliance controls"` | Panel heading |
| `description` | string | — | Supporting line under the heading |
| `controls` | `ComplianceControl[]` | required | Each control: `id`, `label`, `status`, optional `framework` and `detail` |
| `onControlSelect` | `(control) => void` | — | Fired when a control row is activated |
| `variant` / `size` | cva variants | `default` | `default \| muted \| quiet`; `sm \| default \| lg` |

`ComplianceStatus` is `"pass" | "fail" | "warning" | "pending"`.

## Accessibility

- Filter chips are toggle buttons with `aria-pressed`; status is text, never colour alone.
- The score bar exposes `role="progressbar"` with value attributes.
- Rows are real buttons with visible focus rings; motion collapses under `prefers-reduced-motion`.

## When to use

- Readiness dashboards, audit prep and control-owner checklists.

## When not to use

- Single pass/fail assertions — use `VerdictCard` or `Badge` instead.
