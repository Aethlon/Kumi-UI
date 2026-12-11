# Color picker

Preset swatches plus a custom color and hex field. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/color-picker
```

## Usage

```tsx
import { ColorPicker } from "@kumi/ui/color-picker"

export default function ColorPickerDemo() {
  return (
    <Field label="Accent color">
      <ColorPicker />
    </Field>
  )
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

- The trigger is 44px on touch widths and presses at `active:scale-[0.98]`; its chevron rotates while the popover is open. The popup itself follows the shared Popover menu tier (`data-open:s02-menu-in` / `data-closed:s02-menu-out`), capped at `calc(100vw-1.5rem)`.
- Preset swatches press at `0.98` and the active preset's check pops in (`s02-pop-in`) next to `aria-pressed`; the custom-colour well is 44px on touch.
- The example autoplays preset colours every 2.6s, pauses on hover/focus, and hands over on first interaction.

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

- [`range-slider`](#/docs/range-slider) — Range slider
- [`rating-input`](#/docs/rating-input) — Rating input
