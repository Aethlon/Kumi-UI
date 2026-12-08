# Command trigger

Search-field button opening a command palette, shortcut included. Navigation components structure app shells, menus, and wayfinding.

## Installation

```bash
npx shadcn@latest add @kumi/command-trigger
```

## Usage

```tsx
import { CommandTrigger } from "@kumi/ui/command-trigger"

export default function CommandTriggerDemo() {
  return (
    <div className="w-full max-w-sm">
      <CommandTrigger placeholder="Search commands…">
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem>Deploy relay</CommandItem>
              <CommandItem>Pause telemetry</CommandItem>
              <CommandItem>Purge logs</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Navigate">
              <CommandItem>Open run dashboard</CommandItem>
              <CommandItem>View token usage</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandTrigger>
      <p className="pt-3 text-sm font-normal text-muted-foreground">
        Click the field, or press the shortcut shown on it, to open the palette.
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

- [`scroll-spy`](#/docs/scroll-spy) — Scroll spy
- [`mega-menu`](#/docs/mega-menu) — Mega menu
