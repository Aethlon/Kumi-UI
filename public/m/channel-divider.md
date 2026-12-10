# Channel Divider

A hairline separator that names a channel inside a message stream, with topic, member-count and unread metadata plus an optional trailing action such as Join.

## When to use

- Use it where a stream crosses from one channel into another.
- Use the action slot for Join/Leave style state owned by the parent.
- Do not use it for navigation headings - use a section header there.

## Install

```tsx
import { ChannelDivider } from "@kumi/ui/channel-divider"
```

## Usage

```tsx
<ChannelDivider
  label="design-crit"
  topic="Daily crits at 10:00"
  memberCount={48}
  unreadCount={2}
  actionLabel="Join"
  onAction={joinChannel}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Channel name without `#` |
| `topic` | `string` | - | Topic text, hidden below 480px |
| `memberCount` | `number` | - | Dotmatrix member metadata |
| `unreadCount` | `number` | - | Unread badge; hidden at 0 |
| `actionLabel` | `string` | - | Trailing button label |
| `onAction` | `() => void` | - | Renders the trailing button with `actionLabel` |
| `variant` | `"default" \| "quiet"` | `"default"` | Rule emphasis |
| `size` | `"sm" \| "md"` | `"md"` | Text size |
| `children` | `ReactNode` | - | Custom label content |
| `className` | `string` | - | Merged after component classes |

Slot: `channel-divider` (also `channel-divider-pill`).

## Accessibility

- The separator's accessible name includes channel, topic, members and unread count.
- The action button is named `"<action> channel <label>"`.

## Do / don't

- Do keep `label` short; the pill truncates instead of wrapping at 390px.
- Don't pass `onAction` without `actionLabel` - the button needs visible text.
