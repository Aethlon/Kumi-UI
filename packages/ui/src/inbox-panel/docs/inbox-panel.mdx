# Inbox Panel

An inbox triage panel with unread dots and reply, archive, and mark-read actions. Overlay components present a focused or contextual surface above the page.

## Installation

```bash
npx shadcn@latest add @kumi/inbox-panel
```

## Usage

```tsx
import { InboxPanel } from "@/components/ui/inbox-panel"

export default function InboxPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <InboxPanel
        onReply={(item) => setLast("reply " + item.id)}
        onArchive={(item) => setLast("archived " + item.id)}
        onMarkRead={(item) => setLast("read " + item.id)}
        items={[
          { id: "t1", sender: "Maya Chen", subject: "Relay 0420 latency", preview: "P95 crept to 38ms overnight.", time: "08:42", unread: true, tag: "Ops" },
          { id: "t2", sender: "Jonas Weber", subject: "EU shard capacity", preview: "We have headroom for one more relay.", time: "07:15", unread: true },
          { id: "t3", sender: "CI Bot", subject: "Build 4812 passed", time: "MON" },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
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

- [`info-popover`](#/docs/info-popover) — Info Popover
- [`inline-banner`](#/docs/inline-banner) — Inline Banner
