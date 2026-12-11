# Navigation rail

Collapsed icon navigation with an active-edge indicator. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/navigation-rail
```

## Usage

```tsx
import { NavigationRail } from "@kumi/ui/navigation-rail"

export default function NavigationRailDemo() {
  return (
    <div className="flex gap-6">
      <NavigationRail
        defaultValue="runs"
        items={[
          { id: "home", label: "Home", icon: <House weight="light" /> },
          { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
          { id: "charts", label: "Charts", icon: <ChartLine weight="light" /> },
        ]}
      />
      <NavigationRail
        showLabels
        defaultValue="settings"
        items={[
          { id: "settings", label: "Settings", icon: <Gear weight="light" /> },
          { id: "runs", label: "Runs", icon: <Pulse weight="light" /> },
        ]}
      />
    </div>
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

- The active item carries a brand edge indicator; hover and keyboard focus both reveal it, icon targets are 44px, and press scales to 0.98 on a snappy tween.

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

- [`bottom-nav`](#/docs/bottom-nav) — Bottom navigation
- [`resizable-panels`](#/docs/resizable-panels) — Resizable panels
