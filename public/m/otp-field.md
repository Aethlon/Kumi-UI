# OTP field

Multi-box one-time code field with paste distribution and grouping. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/otp-field
```

## Usage

```tsx
import { OtpField } from "@/components/ui/otp-field"

export default OtpFieldExample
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

- [`percent-input`](#/docs/percent-input) — Percent input
- [`phone-field`](#/docs/phone-field) — Phone Field

## Micro-interactions

- Boxes are 44px squares at every size; filled boxes tween to a brand border over 150ms and carry `data-filled`, while the root exposes `data-complete` and `data-filled-count`.
- Completion is announced by a printed-for-assistive-tech "Code complete" live line — the brand tint never carries meaning alone.
- Hint and error lines reveal with a staged `grid-template-rows: 0fr → 1fr` + opacity tween (200ms, `--ease-smooth`) instead of snapping in.
- The example autoplays a calm 2.6s loop filling the code stage by stage; it pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
