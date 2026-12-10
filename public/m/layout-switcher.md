# Layout Switcher

Segmented single/split/stacked layout switcher that emits the active layout. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/layout-switcher
```

## Usage

```tsx
import { LayoutSwitcher, type LayoutMode } from "@/components/ui/layout-switcher"

export default function LayoutSwitcherExample() {
  const [layout, setLayout] = useState<LayoutMode>("single")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LayoutSwitcher value={layout} onValueChange={setLayout} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LAYOUT · {layout.toUpperCase()}
        </span>
      </div>
      {layout === "single" ? (
        <Pane label="Single pane" />
      ) : layout === "split" ? (
        <div className="grid grid-cols-2 gap-2">
          <Pane label="Primary" />
          <Pane label="Detail" />
        </div>
      ) : (
        <div className="grid gap-2">
          <Pane label="Stacked top" />
          <Pane label="Stacked bottom" />
        </div>
      )}
      <LayoutSwitcher iconOnly size="sm" label="Icon layout" />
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

- [`load-more`](#/docs/load-more) — Load More
- [`menu-trigger`](#/docs/menu-trigger) — Menu Trigger
