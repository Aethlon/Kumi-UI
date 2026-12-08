# Magnetic button

Button that leans toward the pointer (exploratory). Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/magnetic-button
```

## Usage

```tsx
import { MagneticButton } from "@kumi/ui/magnetic-button"

export default function MagneticButtonDemo() {
  return (
    <div className="grid justify-items-start gap-3 p-4">
      <MagneticButton label="Deploy to grid" />
      <p className="text-sm font-normal text-muted-foreground">Move the pointer near the button to feel the pull.</p>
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

- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Everyday product actions and labels.
- Compose primitives before reaching for a domain component.

## When not to use

- For domain workflows — use the Conversation, Composer or Agents families.

## Related

- [`text-scramble`](#/docs/text-scramble) — Text scramble
- [`blur-text`](#/docs/blur-text) — Blur text
