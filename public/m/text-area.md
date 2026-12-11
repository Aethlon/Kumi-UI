# Text area

Auto-sizing multi-line input with expand toggle and character limit. Form components cover labelled input, selection, and validation states.

## Installation

```bash
npx shadcn@latest add @kumi/text-area
```

## Usage

```tsx
import { TextArea } from "@/components/ui/text-area"

export default function TextAreaDemo() {
  return (
    <TextArea
      label="System instructions"
      defaultValue="Keep responses concise, pure monochrome, and citation-backed."
      maxLength={240}
      onSubmit={() => {}}
    />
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

- The expand toggle carries `aria-expanded`, a 44px touch target, press scale, and a 150ms icon swap (`s02-pop-in`); the root reports `data-expanded`.
- The character count (`text-area-count`) carries `data-count` and turns amber (`--rx-amber`) at 90% of `maxLength` — the printed count is always the signal.
- `⌘↵`/`Ctrl+Enter` submit flashes a printed emerald-dot "Sent" status for 1.6s (timer cleaned up on unmount).
- Transitions are eased tweens only and collapse under `prefers-reduced-motion`.

## When to use

- Settings, auth, agent configuration and search.
- Pair with Field for label, hint and error handling.

## When not to use

- For one-off inline edits in a table — use a ghost input instead.
- Without a visible label — pair it with Field or Label.

## Related

- [`text-field`](#/docs/text-field) — Text field
- [`calendar`](#/docs/calendar) — Calendar
