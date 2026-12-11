# Dock

Floating icon dock that magnifies on hover. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/dock
```

## Usage

```tsx
import { Dock } from "@kumi/ui/dock"

export default function DockDemo() {
  return (
    <Dock
      items={[
        { id: "home", label: "Home", icon: <House size={20} weight="light" /> },
        { id: "search", label: "Search runs", icon: <MagnifyingGlass size={20} weight="light" /> },
        { id: "alerts", label: "Alerts", icon: <Bell size={20} weight="light" /> },
        { id: "settings", label: "Settings", icon: <Gear size={20} weight="light" /> },
      ]}
    />
  )
}
```

## API

- `items` — `{ id, label, icon }[]`. Each item is a 44px button that magnifies with an eased tween on hover or focus (never spring physics).
- `onSelect(id)` — fired when an item is activated.
- `selectedId` / `defaultSelectedId` — controlled or initial selected item id; the selected item carries `aria-current` and a brand indicator dot beside its printed label.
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

- [`back-to-top`](#/docs/back-to-top) — Back to top
- [`command-trigger`](#/docs/command-trigger) — Command trigger
