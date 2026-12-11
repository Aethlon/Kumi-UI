# Navigation menu

Top-level nav with dropdown link panels. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/navigation-menu
```

## Usage

```tsx
import { NavigationMenu } from "@kumi/ui/navigation-menu"

export default function NavigationMenuDemo() {
  return (
    <div className="w-full max-w-xl pb-40">
      <NavigationMenu
        items={[
          {
            label: "Platform",
            links: [
              { label: "Relays", description: "Live fleet and health" },
              { label: "Runs", description: "Agent executions in flight" },
              { label: "Agents", description: "Planner, reviewer and workers" },
              { label: "Usage", description: "Tokens and spend by workspace" },
            ],
          },
          {
            label: "Company",
            links: [
              { label: "About", description: "What Kumi is building" },
              { label: "Changelog", description: "Recent releases to the grid" },
            ],
          },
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

- Panels stage in with `data-open:s02-menu-in` and leave through `data-closed:s02-menu-out` (mounted through the exit, then inert); items stagger with `s02-list-in`, and the panel closes on Escape, focus-out, mouse-leave and outside press.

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

- [`dock`](#/docs/dock) — Dock
- [`back-to-top`](#/docs/back-to-top) — Back to top
