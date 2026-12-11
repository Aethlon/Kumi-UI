# Navbar

Top application bar with brand, links and actions. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/navbar
```

## Usage

```tsx
import { Navbar } from "@kumi/ui/navbar"

export default function NavbarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <Navbar
        brand={
          <span className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background">A</span>
            <span className="text-sm font-normal">Kumi</span>
          </span>
        }
        links={[
          { label: "Runs", active: true },
          { label: "Relays" },
          { label: "Settings" },
        ]}
        actions={<Button size="sm">Deploy</Button>}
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

- Links stay reachable at 390px in a horizontally scrollable nav; the active link carries a brand underline indicator with a 200ms snappy tween.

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

- [`toolbar`](#/docs/toolbar) — Toolbar
- [`navigation-menu`](#/docs/navigation-menu) — Navigation menu
