# Drawer

Bottom sheet with swipe handling. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/drawer
```

## Usage

```tsx
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@kumi/ui/drawer"

export default function DrawerDemo() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Relay inspector</DrawerTitle>
          <DrawerDescription>
            Live state for the selected relay channel.
          </DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-1 p-4 font-dotmatrix text-xs text-muted-foreground">
          <p>ID / RELAY-0420</p>
          <p>STATE / ACTIVE</p>
          <p>THROTTLE / 62%</p>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost" />}>Close</DrawerClose>
          <Button>Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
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

- Staged, driven by the primitive's `data-open` / `data-closed` state: the backdrop fades with `s02-overlay-in` / `s02-overlay-out` before the panel unmounts.
- The panel slides from its edge with `--duration-sheet-in` on enter and `--duration-sheet-out` on exit. While a finger drags, position tracks 1:1 with no transition; the release settles back with `--ease-smooth`, and a dismiss accelerates with `--ease-exit`.
- `prefers-reduced-motion: reduce` collapses every animation to an instant, static end state (enforced globally in `choreography.css`).
- Eased tweens only — never spring physics.

## Mobile

- The bottom drawer is full-width with rounded top corners only, capped at half (`70dvh`) or full (`92dvh`) height; long content scrolls inside while the drawer never grows past the viewport.
- The grabber is a 40×4px pill centred in a 44px drag strip with 16px margins and the accessible name "Drag to resize or dismiss".
- Drag to dismiss (30–40% drag or a downward fling) or use the always-present 44px close button; scrim tap and `Escape` also dismiss.
- Footer padding is `max(1rem, env(safe-area-inset-bottom))`; page scroll is locked while open and the body uses `overscroll-behavior: contain`.

## When to use

- Focused decisions and contextual detail.
- Prefer popovers for quick looks; dialogs when the task blocks.

## When not to use

- For persistent content — overlays dismiss; put it in the layout.

## Related

- [`popover`](#/docs/popover) — Popover
- [`tooltip`](#/docs/tooltip) — Tooltip
