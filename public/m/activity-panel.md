# Activity Panel

A filterable activity feed with kind dots, actors, and dotmatrix timestamps. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/activity-panel
```

## Usage

```tsx
import { ActivityPanel } from "@/components/ui/activity-panel"

export default function ActivityPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ActivityPanel items={ITEMS} onItemClick={(item) => setLast(item.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST OPENED / {last.toUpperCase()}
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

- [`alert-modal`](#/docs/alert-modal) — Alert modal
- [`annotated-tooltip`](#/docs/annotated-tooltip) — Annotated Tooltip
