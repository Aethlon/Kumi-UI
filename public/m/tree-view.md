# Tree view

Generic expandable, selectable hierarchy. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/tree-view
```

## Usage

```tsx
import { TreeView } from "@kumi/ui/tree-view"

export default function TreeViewDemo() {
  return (
    <TreeView
      defaultExpanded={["src"]}
      defaultSelected="app"
      nodes={[
        {
          id: "src",
          label: "src",
          children: [
            { id: "app", label: "App.tsx" },
            { id: "lib", label: "lib", children: [{ id: "utils", label: "utils.ts" }] },
          ],
        },
        { id: "pkg", label: "package.json" },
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

## Micro-interactions

- Rows are 44px targets with press polish (`active:scale-[0.98]` + accent tint, 120ms), a rotating chevron, and child groups entering with the `s02-list-in` stagger; the container scrolls internally so nothing widens a 390px viewport.
- Optional `onLongPress` (500ms hold with filling brand bar; drift or release cancels) is a shortcut only — the row button is the visible equivalent activation, and Shift+F10 / ContextMenu on the focused row fires the same callback.
- The example cycles selection every 2.6s, pausing on hover/focus and handing over on first interaction; never under reduced motion.

## Related

- [`navbar`](#/docs/navbar) — Navbar
- [`toolbar`](#/docs/toolbar) — Toolbar
