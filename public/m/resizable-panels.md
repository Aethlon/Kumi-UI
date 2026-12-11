# Resizable panels

Drag or arrow-key adjustable two-pane workspace. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/resizable-panels
```

## Usage

```tsx
import { ResizablePanelGroup } from "@kumi/ui/resizable-panels"

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanelGroup
      className="h-48"
      panels={[
        <div key="a">
          <p className="text-sm font-normal">Files</p>
          <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">DRAG THE HANDLE</p>
        </div>,
        <div key="b">
          <p className="text-sm font-normal">Editor</p>
          <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">SRC/SETTINGS.TSX</p>
        </div>,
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

## Related

- [`tree-view`](#/docs/tree-view) — Tree view
- [`navbar`](#/docs/navbar) — Navbar

## Interaction

- The separator handle is a real 44px touch target (the painted line stays 1px and turns `--brand` on hover/focus/active), with `aria-valuenow`/`aria-valuetext` ("50 percent") and Arrow keys (2%), `Home`/`End` (min/max) resizing.
- While dragging, panels track the pointer 1:1 with no transition; programmatic/controlled changes tween `flex-basis` over 300ms `--ease-smooth` (instant under reduced motion). `pointercancel` cleans up listeners and capture.
- `split`/`onSplitChange` are additive controlled props; `defaultSplit` still drives the uncontrolled mode.
- The example autoplays the split every 2.6s, pauses on hover/focus, and hands over permanently on first drag or keypress.
