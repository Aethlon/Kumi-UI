# Email draft

Editable AI email draft with recipient switcher and attachments. Conversation components compose chat threads between people and agents.

## Installation

```bash
npx shadcn@latest add @kumi/email-draft
```

## Usage

```tsx
import { EmailDraft } from "@kumi/ui/email-draft"

export default function EmailDraftDemo() {
  return <EmailDraft />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `recipients` | `string[]` | ops + incident-team | Pressing the `TO:` line cycles to the next recipient |
| `subject` | `string` | Post-incident summary | Header title |
| `initialBody` | `string` | incident summary copy | Editable body seed |
| `initialAttachments` | `string[]` | `["trace-A013F.json"]` | Attachment chips, each removable |
| `onSend` | `(payload: { to: string; body: string; attachments: string[] }) => void` | — | Fired once when Send is pressed |
| `className` | `string` | — | Additional classes merged onto the root element |

## Interaction

- Tone (`Direct` / `Warm`) is a pressed-state toggle (`aria-pressed`) with a 150ms eased background/transform tween, a visible focus ring and 44px touch height; the recipient line and each attachment remove control carry the same press/focus treatment.
- Sending or discarding swaps the editor for a status strip (`data-state="sent" | "discarded"`, `role="status"`) that stages in with `s02-pop-in` and prints its outcome word; Undo returns to editing with the body intact.
- Attachment chips stagger in on mount. Under reduced motion every change is instant with the same end state.

## Accessibility

- New messages should be announced politely (aria-live) without stealing focus.
- Avatars are aria-hidden decoration when the sender name is already text.
- Keyboard: `Tab` — Move between messages and their actions.

## Motion

- Messages enter with a short fade-up stagger; streaming text reveals incrementally with a live cursor.
- Scroll management animates to the newest message and respects reduced-motion settings.
- Transitions are eased tweens only — never spring physics.

## When to use

- Chat threads between people and agents.
- Compose Message + Bubble + actions instead of hand-rolling rows.

## When not to use

- For system-to-user notices that are not part of the thread — use Banner.

## Related

- [`thinking-state`](#/docs/thinking-state) — Thinking state
- [`writing-assistant`](#/docs/writing-assistant) — Writing assistant
