# Audit Card Pro

One tamper-evident audit entry: actor avatar, action and target, dot-matrix hash and timestamp, with an inline hash-verification toggle.

## Installation

```bash
npx shadcn@latest add @kumi/audit-card-pro
```

## Usage

```tsx
import { AuditCardPro } from "@kumi/ui/audit-card-pro"

<AuditCardPro
  actor={{ name: "Mara Jensen", role: "Data steward" }}
  action="exported dataset"
  target="customer_export_2026.csv"
  timestamp="2026-09-14 · 08:42 UTC"
  hash="sha256 · 9f2c7a…a41b"
  location="eu-west-1"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actor` | `{ name, initials?, role?, avatarSrc? }` | required | Who performed the action; initials feed the avatar fallback |
| `action` / `target` | string | required / — | Verb phrase and the object it acted on |
| `timestamp` / `hash` | string | required | Rendered in `font-dotmatrix` |
| `status` | `"recorded" \| "verified" \| "flagged"` | `"recorded"` | Flagged entries cannot be verified inline |
| `defaultVerified` | boolean | `false` | Initial verification state |
| `onVerifyChange` | `(verified) => void` | — | Fired on every toggle |

## Accessibility

- The verify control is a toggle button (`aria-pressed`); state is announced via a polite live region.
- Hash and timestamp are text, so they survive copying and screen readers; icons are decorative.
- Focus rings follow the library standard; motion respects `prefers-reduced-motion`.
- Verifying tweens the status badge, pops the emerald check, and fades the CHAIN INTACT readout in; the verify control is at least 44px tall on touch widths.

## When to use

- Audit logs, provenance trails (`AuditTrail` composes many of these).

## When not to use

- General activity feeds without hashes — prefer a lightweight history row.
