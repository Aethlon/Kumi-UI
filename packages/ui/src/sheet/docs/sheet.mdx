# Sheet

Edge panel with header, footer and close choreography. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/sheet
```

## Usage

```tsx
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@kumi/ui/sheet"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="ghost" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Relay inspector</SheetTitle>
          <SheetDescription>
            Live state for the selected relay channel.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-1 px-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
          <p>LAST SEEN / 08:41:32</p>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <Button>Apply</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Focus is trapped on open and returned to the trigger on close; Esc dismisses.
- The overlay is a solid bg-overlay surface — never blurred — and the popup is labelled by its title.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Esc` — Dismiss the overlay and return focus to the trigger; `Tab / Shift+Tab` — Cycle focus inside the popup (trap).

## Motion

- Staged entrance/exit driven by `data-open` / `data-closed`: the backdrop fades with `s02-overlay-in` / `s02-overlay-out`.
- Bottom sheets slide with `s02-sheet-in` / `s02-sheet-out` (`--duration-sheet-in` / `--duration-sheet-out`); top and side sheets translate from their own edge with the same durations and `--ease-smooth` on enter, `--ease-exit` on exit.
- The exit always runs before unmount; `prefers-reduced-motion: reduce` collapses everything to the instant end state.
- Eased tweens only — never spring physics.

## Mobile

- Bottom sheets are full-width with rounded top corners only, capped at `92dvh`; the body scrolls internally and the sheet never grows past the viewport.
- Content clears the home indicator with `max(1rem, env(safe-area-inset-bottom))`; page scroll is locked while open.
- The close button keeps a 44×44px hit area and every control is at least 44px on touch.
- For drag-to-dismiss on the bottom edge, compose `drawer-bottom` (Base UI Drawer) instead of a Dialog sheet.

## When to use

- Focused decisions and contextual detail.
- Prefer popovers for quick looks; dialogs when the task blocks.

## When not to use

- For persistent content — overlays dismiss; put it in the layout.

## Related

- [`drawer`](#/docs/drawer) — Drawer
- [`popover`](#/docs/popover) — Popover
