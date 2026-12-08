# Toast

Transient notification fired through the toast manager. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/toast
```

## Usage

```tsx
import { toast } from "@kumi/ui/toast"

export default function ToastDemo() {
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() =>
            toast.add({
              title: "Deploy complete",
              description: "AETHLON-02 / REV 2.4.0 is live on the grid.",
              type: "success",
            })
          }
        >
          Success toast
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Relay offline",
              description: "Retry window closing.",
            })
          }
        >
          Default toast
        </Button>
      </div>
      <p className="font-normal text-xs text-muted-foreground">
        The Toaster is mounted at the app root by the viewer.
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

- Focus is trapped on open and returned to the trigger on close; Esc dismisses.
- The overlay is a solid bg-overlay surface — never blurred — and the popup is labelled by its title.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Esc` — Dismiss the overlay and return focus to the trigger; `Tab / Shift+Tab` — Cycle focus inside the popup (trap).

## Motion

- Popups enter with s02-pop-in (fade + 8px y-shift, no scale pop) and exit with s02-pop-out on a different curve.
- Overlays fade with s02-overlay-in/out; exits are always shorter than entrances.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Focused decisions and contextual detail.
- Prefer popovers for quick looks; dialogs when the task blocks.

## When not to use

- For persistent content — overlays dismiss; put it in the layout.

## Related

- [`dialog`](#/docs/dialog) — Dialog
- [`alert-dialog`](#/docs/alert-dialog) — Alert dialog
