# Billing schedule

Interactive multi-phase billing builder with live totals. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/billing-schedule
```

## Usage

```tsx
import { BillingSchedule } from "@/components/ui/billing-schedule"

export default function BillingScheduleDemo() {
  return <BillingSchedule />
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Always associate a Label (or Field) with the control; errors use aria-invalid with a destructive ring, not color alone.
- Focus rings stay visible; placeholder text is never the only label.
- Keyboard: `Tab` — Move between fields; `↑ ↓` — Step values in numeric and list controls.

## Motion

- Quantity steppers are 44px on touch widths (`size-11 sm:size-6`) with a `0.98` press; the stepped quantity restages with `s02-pop-in`, and the header total is an `aria-live="polite"` dotmatrix readout that updates in place.
- Product rows tint on hover/focus-within (150ms snappy); numeric fields reach 44px below `sm`.
- The example autoplays quantity stages every 2.6s (remounting with the next `initialProducts`), pauses on hover/focus, and hands over on first interaction.

- Focus and hover transitions run at duration-micro with ease-snappy; invalid state swaps the ring, not the layout.
- No layout shift on state change — color and shadow only.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`dropzone`](#/docs/dropzone) — Dropzone
- [`otp-input`](#/docs/otp-input) — OTP input
