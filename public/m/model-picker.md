# Model picker

Popover model menu with quality and speed bars, price and extended thinking. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/model-picker
```

## Usage

```tsx
import { ModelPicker } from "@kumi/ui/model-picker"

export default function ModelPickerDemo() {
  const [value, setValue] = useState("meridian-flash")

  return (
    <div className="flex flex-col items-start gap-3">
      <ModelPicker models={MODELS} value={value} onChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Selected {value}
      </p>
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`emoji-picker`](#/docs/emoji-picker) — Emoji picker
- [`attachment-preview`](#/docs/attachment-preview) — Attachment preview
