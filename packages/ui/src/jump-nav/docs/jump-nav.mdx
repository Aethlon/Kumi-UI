# Jump Nav

A compact menu for jumping straight to a destination. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/jump-nav
```

## Usage

```tsx
import { JumpNav, type JumpNavItem } from "@kumi/ui/jump-nav"

export default function JumpNavDemo() {
  const [target, setTarget] = React.useState("Runs")
  return (
    <div className="flex flex-col gap-3">
      <JumpNav items={ITEMS} defaultValue="runs" onJump={(item) => setTarget(item.label)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DESTINATION / {target.toUpperCase()}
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

- Landmarks and aria-current mark the active destination; menus and lists follow the ARIA authoring practices patterns.
- Keyboard order follows visual order; collapsed groups expose aria-expanded.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Keyboard: `Tab` — Move into the navigation region; `↑ ↓ ← →` — Move between items where the pattern uses roving focus.

## Motion

- The menu surface is a floating overlay: `s02-menu-in` on open and the faster `s02-menu-out` on close, driven by Base UI `data-open` / `data-closed`, with items staggered by `s02-list-in`.
- The trigger chevron rotates 180° over 200ms `--ease-snappy` while open; menu rows highlight with `data-highlighted` (never colour alone — the radio check plus `aria-checked` carry the state).
- Menu rows reach 44px tall below `sm`; the panel is capped at `calc(100vw - 2rem)` so nothing overflows at 390px.
- `prefers-reduced-motion` collapses the menu tween and chevron rotation to their end states.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`jump-to`](#/docs/jump-to) — Jump To
- [`language-switcher`](#/docs/language-switcher) — Language Switcher
