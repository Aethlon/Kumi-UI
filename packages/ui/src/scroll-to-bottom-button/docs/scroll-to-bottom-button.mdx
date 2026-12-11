# Scroll To Bottom Button

Floating button shown while the reader is away from the latest message. An
optional unread count rides on the badge; clicking fires `onScrollToBottom`
so the parent can scroll the thread and clear its unread state.

## When to use

- Overlay the bottom corner of a message thread while `visible` is true.
- Drive `visible` from your scroll position (e.g. an IntersectionObserver).

Do not use as a generic "next page" button — it always means latest message.

## Installation

```bash
npx shadcn@latest add @kumi/scroll-to-bottom-button
```

## Usage

```tsx
import { ScrollToBottomButton } from "@kumi/ui/scroll-to-bottom-button"

<ScrollToBottomButton
  visible={!atBottom}
  unreadCount={unread}
  onScrollToBottom={() => {
    scrollThreadToBottom()
    setUnread(0)
  }}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | Shown when true. When it flips false the button plays its exit (`data-closed`, `s02-pop-out`) and unmounts when the tween finishes; an initially hidden button never mounts. |
| `unreadCount` | `number` | `0` | Badge count (caps at `99+`), appended to the label. |
| `label` | `string` | `"Scroll to bottom"` | Accessible label base. |
| `onScrollToBottom` | `() => void` | — | Fired on click. |
| `variant` | `default \| quiet` | `default` | Surface: elevated secondary or quiet ghost. |
| `size` | `sm \| md` | `md` | Button footprint. |
| native button props | — | — | `disabled`, `className`, etc. are forwarded. |

## Accessibility

A single native button with a visible focus ring. The `aria-label` includes
the unread count ("Scroll to bottom, 3 unread messages"). Hover lift is
disabled under `prefers-reduced-motion`.

## Micro-interactions

- The floating surface animates on `data-open` / `data-closed`
  (`s02-pop-in` / `s02-pop-out`); hiding keeps it mounted, disabled, through
  the 320ms exit, then unmounts — it never snaps away. Re-showing mid-exit
  cancels the pending unmount cleanly.
- The button is a 44px touch target with `active:scale-[0.98]` press polish;
  the unread badge is keyed by count so each arrival re-pops the delta
  (`s02-check-pop`) beside the printed count.
- The example cycles waiting → one more unread → jumped-to-bottom every
  2.6s, pauses on hover/focus, hands over permanently on interaction, and
  stays on the waiting state under reduced motion.

## Do / Don't

- Do hide it while already at the bottom (`visible={false}`).
- Do clear the parent's unread count in the click handler.
- Don't show a stale count — reset it as new messages arrive or are read.
