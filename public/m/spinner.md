# Spinner

Indeterminate loading indicator. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/spinner
```

## Usage

```tsx
import { Spinner } from "@kumi/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-4">
      <Spinner />
      <Spinner className="size-5" />
      <Spinner className="size-6" />
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Every interactive element keeps a visible focus-visible ring (ring-3, ring/50) — never removed.
- Icon-only controls need an aria-label; status must never be conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- Spins with a single eased rotation; `prefers-reduced-motion` freezes it into a static loading glyph (the `role="status"` name still announces loading).
- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- The example autoplays the loading phase (~2.6s) with a tweened progress hairline, pauses on hover or focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`kbd`](#/docs/kbd) — Kbd
- [`aspect-ratio`](#/docs/aspect-ratio) — Aspect ratio
