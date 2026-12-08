# Separator

Horizontal or vertical divider. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/separator
```

## Usage

```tsx
import { Separator } from "@kumi/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="grid max-w-sm gap-4">
      <div className="grid gap-2">
        <p className="text-sm font-normal text-foreground">Relay 0420</p>
        <p className="font-normal text-sm text-muted-foreground">
          Primary uplink channel
        </p>
      </div>
      <Separator />
      <div className="flex h-8 items-center gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground">
          THROTTLE
        </span>
        <Separator orientation="vertical" />
        <span className="font-dotmatrix text-xs text-muted-foreground">
          62%
        </span>
      </div>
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

- [`skeleton`](#/docs/skeleton) — Skeleton
- [`skeleton-text`](#/docs/skeleton-text) — Skeleton text
