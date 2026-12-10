# New Messages Divider

Centered pill on hairline rules marking where unread messages begin in a
thread. It is a `role="separator"`, so assistive tech announces the label —
and the count, when one is passed — at that point in the thread.

## When to use

- Between read history and new messages, directly in the thread flow.
- Pass `count` to show how many messages are new.

Do not use for calendar breaks — use Date Divider there.

## Installation

```bash
npx shadcn@latest add @kumi/new-messages-divider
```

## Usage

```tsx
import { NewMessagesDivider } from "@kumi/ui/new-messages-divider"

<NewMessagesDivider count={3} />
<NewMessagesDivider label="While you were away" count={12} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"New messages"` | Pill text. |
| `count` | `number` | — | Unread count badge (caps at `99+`). |
| `variant` | `default \| quiet` | `default` | Pill surface: amber-tinted or muted. |
| `size` | `sm \| md` | `md` | Pill padding and text size. |
| `children` | `ReactNode` | — | Overrides `label` when provided. |

## Accessibility

Rendered as `role="separator"` with an `aria-label` that includes the unread
count. The hairline rules are `aria-hidden`. It takes no focus and has no
interactive state.

## Do / Don't

- Do remove it once the user has read past the divider.
- Don't show a count of zero — omit `count` instead.
- Don't overload the label; "New messages" plus a count is enough.
