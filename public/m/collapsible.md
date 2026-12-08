# Collapsible

A single disclosure region with trigger and content. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/collapsible
```

## Usage

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@kumi/ui/collapsible"

export default function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen className="max-w-md">
      <CollapsibleTrigger render={<Button variant="ghost" />}>
        <ChevronDownIcon />
        Relay details
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-3 grid gap-1 rounded-xl bg-muted/40 p-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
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

- [`pagination`](#/docs/pagination) — Pagination
- [`scroll-area`](#/docs/scroll-area) — Scroll area
