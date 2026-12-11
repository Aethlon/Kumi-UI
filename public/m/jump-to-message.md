# Jump To Message

A trigger button that opens a small menu of message targets. Choosing one
fires `onJump` — the parent owns scrolling to and highlighting that message.
**Escape** closes the menu and returns focus to the trigger.

## When to use

- Long threads where an index of key messages beats scrolling.
- Next to pinned/starred/bookmarked lists as a compact alternative.

Do not use for full-text search — use Message Search there.

## Installation

```bash
npx shadcn@latest add @kumi/jump-to-message
```

## Usage

```tsx
import { JumpToMessage } from "@kumi/ui/jump-to-message"

<JumpToMessage
  targets={[{ id: "m1", label: "Priya — Cutover is Friday", meta: "08:42" }]}
  onJump={(target) => scrollToMessage(target.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `targets` | `JumpTarget[]` | `[]` | Menu entries (`id`, `label`, optional `meta`). |
| `label` | `string` | `"Jump to message"` | Trigger text and menu `aria-label`. |
| `emptyLabel` | `string` | `"No messages to jump to."` | Shown in the menu when `targets` is empty. |
| `onJump` | `(target) => void` | — | Fired with the chosen target; the menu closes. |
| `variant` | `default \| quiet` | `default` | Trigger style and menu surface. |
| `size` | `sm \| md` | `md` | Trigger height and menu width. |

## Accessibility

The trigger reports `aria-haspopup="menu"` and `aria-expanded`. Items are
`menuitem` buttons reachable by Tab with visible focus rings; inside the menu,
Arrow Down/Up move focus between items and Home/End jump to the ends
(Arrow Down on the closed trigger opens the menu and focuses the first item).
Escape closes the menu and restores focus. At 390px the menu is capped at
`calc(100vw - 2rem)` and items are 44px tall on touch.

The menu is a floating surface: the backdrop fades with
`data-open:s02-overlay-in`/`data-closed:s02-overlay-out` and the panel stages
with `data-open:s02-menu-in`/`data-closed:s02-menu-out`, staying mounted
(inert, `aria-hidden`) through its 200ms exit before unmounting — closing
never snaps. Reduced motion collapses both to the end state.

## Do / Don't

- Do scroll *and* highlight on jump so the destination is obvious.
- Don't render hundreds of targets — filter server-side or use Message Search.
- Don't navigate away from the thread on jump; stay in place.
