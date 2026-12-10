# Expand All

Expand-all action button for trees and grouped lists, with an optional dotmatrix count readout. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/expand-all
```

## Usage

```tsx
import { ExpandAll } from "@/components/ui/expand-all"

export default function ExpandAllExample() {
  const [open, setOpen] = useState<string[]>(["Platform"])

  function expandAll() {
    setOpen(GROUPS.map((group) => group.name))
  }

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ExpandAll onExpand={expandAll} expandedCount={open.length} totalCount={GROUPS.length} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          OPEN · {open.length}/{GROUPS.length}
        </span>
      </div>
      <div className="grid min-w-0 gap-1">
        {GROUPS.map((group) => (
          <div
            key={group.name}
            className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
          >
            <button
              type="button"
              aria-expanded={open.includes(group.name)}
              onClick={() =>
    // …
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

- [`file-tree-nav`](#/docs/file-tree-nav) — File Tree Nav
- [`folder-tree`](#/docs/folder-tree) — Folder Tree
