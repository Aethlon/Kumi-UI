# Toggle group

A set of related toggles sharing one selection model. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/toggle-group
```

## Usage

```tsx
import { ToggleGroup, ToggleGroupItem } from "@kumi/ui/toggle-group"

export default function ToggleGroupDemo() {
  return (
    <div className="grid gap-4">
      <ToggleGroup defaultValue={["center"]} variant="outline">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup defaultValue={["bold"]} multiple>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>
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

- [`badge`](#/docs/badge) — Badge
- [`chip`](#/docs/chip) — Chip

## Micro-interactions

- Items press at scale(0.98) over 150ms `--ease-snappy`; background, border and color transition over the same token so the pressed tint animates instead of snapping.
- A pressed item keeps a hairline ring and foreground text, so selection survives even when motion is off.
- Items are 44px tall on touch widths.
- State is carried by `aria-pressed` (plus the tint and ring), never by motion alone.