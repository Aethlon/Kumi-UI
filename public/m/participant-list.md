# Participant List

A matte roster of everyone in a conversation: avatar, name, an optional detail line and a role badge (Owner, Admin, Member, Guest).

## When to use

- Use it in group details, member drawers and mention pickers that need roles at a glance.
- Use `max` to fold long rosters into a `+N MORE` footer.
- Do not use it for live presence - use `PresenceList` or `OnlineList` there.

## Install

```tsx
import { ParticipantList } from "@kumi/ui/participant-list"
```

## Usage

```tsx
<ParticipantList
  title="Participants"
  max={3}
  participants={[
    { name: "Miko Tanaka", tone: "sky", role: "owner", detail: "Design lead" },
    { name: "Keropunk", tone: "emerald", role: "admin" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `participants` | `Participant[]` | - | `{ name, initials?, src?, tone?, role?, detail? }` per person |
| `title` | `string` | - | Header; the count renders as dotmatrix metadata |
| `emptyLabel` | `string` | `"No participants yet"` | Empty-state message |
| `max` | `number` | - | Visible rows before the `+N MORE` footer |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare list |
| `size` | `"sm" \| "md"` | `"md"` | Row and avatar size |
| `children` | `ReactNode` | - | Custom list content |
| `className` | `string` | - | Merged after component classes |

Slots: `participant-list`, `participant-list-item`, `participant-list-role`, `participant-list-empty`, `participant-list-more`.

## Accessibility

- Rows are a real list; each avatar fallback carries the person's name.
- Role badges are text, not colour alone.

## Do / don't

- Do pass `src` with fallback initials so a failed image still reads well.
- Don't encode permissions in `detail` text - use the `role` badge for authority.
