# Segmented control

Compact view switching with a gliding indicator. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/segmented-control
```

## Usage

```tsx
import { SegmentedControl } from "@kumi/ui/segmented-control"

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl
      defaultValue="day"
      options={[
        { value: "hour", label: "Hour" },
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Landmarks and aria-current mark the active destination; menus and lists follow the ARIA authoring practices patterns.
- Keyboard order follows visual order; collapsed groups expose aria-expanded.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the navigation region; `↑ ↓ ← →` — Move between items where the pattern uses roving focus.

## Motion

- Selection indicators glide with the layout duration (450ms, ease-smooth); hover shifts are a few pixels at most.
- Panels expand via grid-template-rows so content height animates without jumps.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`dropdown-menu`](#/docs/dropdown-menu) — Dropdown menu
- [`context-menu`](#/docs/context-menu) — Context menu

## Micro-interactions

- The selection indicator glides between segments with a snappy eased tween (250ms) - including under `prefers-reduced-motion`, where it renders statically instead.
- Segments press at scale(0.98) over 120ms and are 44px tall on touch widths.
- The current value is exposed as `data-value` on the group alongside `aria-pressed` on each segment.
- The example autoplays the selection every 2.6s, pauses on hover/focus, and hands over permanently on first interaction; under `prefers-reduced-motion` it renders a static, user-driven state.