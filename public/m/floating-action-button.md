# Floating action button

Corner FAB that fans out into labelled quick actions. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/floating-action-button
```

## Usage

```tsx
import { FloatingActionButton } from "@kumi/ui/floating-action-button"

export default function FloatingActionButtonDemo() {
  return (
    <div className="relative h-72 w-full">
      <p className="max-w-xs text-sm font-normal text-muted-foreground">
        The button lives in the corner of the surface. Activate it — or
        hover — to fan out the actions for a new run.
      </p>
      <FloatingActionButton
        label="Create"
        className="absolute right-2 bottom-2"
        actions={[
          {
            id: "new-run",
            label: "New run",
            icon: <Play size={18} weight="light" />,
          },
          {
            id: "attach",
            label: "Attach brief",
            icon: <UploadSimple size={18} weight="light" />,
          },
          {
            id: "note",
            label: "Quick note",
            icon: <NotePencil size={18} weight="light" />,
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

- [`integration-picker`](#/docs/integration-picker) — Integration picker
- [`accordion`](#/docs/accordion) — Accordion
