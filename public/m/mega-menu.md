# Mega menu

Wide three-column dropdown with promo strip, opened on hover intent. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/mega-menu
```

## Usage

```tsx
import { MegaMenu } from "@kumi/ui/mega-menu"

export default function MegaMenuDemo() {
  return (
    <div className="flex w-full flex-col items-start gap-3 pb-64">
      <MegaMenu
        label="Platform"
        groups={[
          {
            heading: "Platform",
            links: [
              { label: "Relays", description: "Live fleet and health" },
              { label: "Runs", description: "Agent executions in flight" },
              { label: "Usage", description: "Tokens and spend by workspace" },
            ],
          },
          {
            heading: "Intelligence",
            links: [
              { label: "Memory", description: "Stored context, searchable" },
              { label: "Evals", description: "Scores against golden sets" },
              { label: "Guardrails", description: "Filters before and after" },
            ],
          },
          {
            heading: "Company",
            links: [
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

- The panel is a popover surface: `s02-menu-in` on open, the faster `s02-menu-out` on close, driven by Base UI `data-open` / `data-closed`; link groups stagger in with `s02-list-in`.
- Hover intent is forgiving: leaving the trigger schedules the close after 180ms, and entering the panel cancels it. Click toggles as a keyboard path, so hover is never the only way in.
- Links and the promo action reach 44px tall, with a focus tint matching the hover tint, and the chevron rotates 180° while open.
- `prefers-reduced-motion` collapses the panel tween and chevron rotation to their end states.

## When to use

- App structure: shells, menus, command palettes and panels.
- Keep one primary navigation pattern per surface.

## When not to use

- Inside cards and small panels — navigation belongs to the shell.

## Related

- [`floating-action-button`](#/docs/floating-action-button) — Floating action button
- [`integration-picker`](#/docs/integration-picker) — Integration picker
