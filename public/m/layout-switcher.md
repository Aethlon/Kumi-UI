# Layout Switcher

Segmented single/split/stacked layout switcher that emits the active layout. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/layout-switcher
```

## Usage

```tsx
import { LayoutSwitcher, type LayoutMode } from "@kumi/ui/layout-switcher"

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

- Segment presses tween background/colour/transform over 150ms `--ease-snappy` with a visible `active:scale-[0.98]` press; the pressed mode also carries `aria-pressed` and a brand-coloured label (never colour alone).
- Targets are at least 44px tall on touch (`min-h-11`, easing to the desktop density at `sm`), and icon-only buttons keep a 44px minimum width on touch.
- `prefers-reduced-motion` removes the press transition; the pressed state is unchanged.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`load-more`](#/docs/load-more) — Load More
- [`menu-trigger`](#/docs/menu-trigger) — Menu Trigger
