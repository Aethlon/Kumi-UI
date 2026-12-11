# Group Chat

A group conversation header summary: overlapping member stack with `+N` overflow, name, dotmatrix member/online/unread meta, an unread badge, an optional topic and members/settings icon actions.

## When to use

- Use it at the top of group threads, channel headers and conversation previews.
- Use `ParticipantList` for the full roster with roles.
- Do not use it as a message composer - pair it with your input bar.

## Install

```tsx
import { GroupChat } from "@kumi/ui/group-chat"
```

## Usage

```tsx
<GroupChat
  name="Design crit"
  topic="Daily critiques and launch prep"
  members={[{ name: "Miko Tanaka", tone: "sky" }]}
  memberCount={48}
  onlineCount={12}
  unreadCount={3}
  onMembers={openMembers}
  onSettings={openSettings}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | required | Group title |
| `topic` | `string` | - | Topic line under the meta |
| `members` | `GroupChatMember[]` | - | `{ name, initials?, src?, tone? }` stack preview |
| `memberCount` | `number` | `members.length` | Total members for preview lists |
| `onlineCount` | `number` | - | Online count in the meta line |
| `unreadCount` | `number` | - | Unread badge; hidden at 0 |
| `maxMembers` | `number` | `4` | Visible avatars before `+N` |
| `onMembers` | `() => void` | - | Renders the members icon button |
| `onSettings` | `() => void` | - | Renders the settings icon button |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare header |
| `size` | `"sm" \| "md"` | `"md"` | Text and avatar size |
| `children` | `ReactNode` | - | Custom title content |
| `className` | `string` | - | Merged after component classes |

Slots: `group-chat`, `group-chat-stack`, `group-chat-member`, `group-chat-overflow`.

## Accessibility

- The group label reads "\<name>, N members · K online · U unread".
- Icon buttons are labelled ("View members of \<name>", "Settings for \<name>") with visible focus rings and 44px touch targets.
- When `unreadCount` changes the rose badge restages with `s02-pop-in` (keyed by count) so the delta is visible; the same count is always printed in the dotmatrix meta line, so colour is never the only signal.

## Do / don't

- Do pass a preview `members` slice with a truthful `memberCount`.
- Don't truncate the name with CSS alone at 390px - the title span already truncates safely.
