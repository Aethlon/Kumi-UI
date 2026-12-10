# View Menu

A radio dropdown switching a collection between list, cards, board and table layouts. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/view-menu
```

## Usage

```tsx
import { ViewMenu } from "@/components/ui/view-menu"

export default function ViewMenuDemo() {
  const [view, setView] = React.useState("list")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <ViewMenu value={view} onValueChange={(value) => setView(value)} />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          VIEW / {view.toUpperCase()}
        </p>
      </div>
      <div
        aria-hidden
        className={
          view === "list"
            ? "grid gap-1.5"
            : view === "cards"
              ? "grid grid-cols-3 gap-1.5"
              : view === "board"
                ? "grid grid-cols-3 gap-1.5"
                : "grid gap-1.5"
        }
      >
        {["RELAY-0420", "RELAY-0421", "RELAY-0422"].map((id) => (
          <div key={id} className="flex h-9 items-center rounded-lg border border-border/35 bg-card px-2.5">
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">{id}</span>
          </div>
        ))}
      </div>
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

- [`wizard-dialog`](#/docs/wizard-dialog) — Wizard dialog
- [`alert-dialog`](#/docs/alert-dialog) — Alert dialog
