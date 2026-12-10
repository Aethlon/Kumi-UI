# Viewer List

"Seen by" roster for a message or post: avatar, name and a dotmatrix viewed-at time per viewer, with an optional total for preview lists.

## When to use

- Use it behind a "Seen by N" affordance on messages and posts.
- Use `total` + `max` when only a preview slice is loaded.
- Do not use it for live presence - use `OnlineList` or `PresenceList`.

## Install

```tsx
import { ViewerList } from "@kumi/ui/viewer-list"
```

## Usage

```tsx
<ViewerList
  viewers={[{ name: "Miko Tanaka", tone: "sky", viewedAt: "2M AGO" }]}
  total={12}
  max={3}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `viewers` | `Viewer[]` | - | `{ name, initials?, src?, tone?, viewedAt? }` per viewer |
| `title` | `string` | `"Seen by"` | Header title |
| `total` | `number` | `viewers.length` | Header count for preview lists |
| `max` | `number` | - | Visible rows before `+N MORE` |
| `emptyLabel` | `string` | `"No views yet"` | Empty-state message |
| `variant` | `"default" \| "plain"` | `"default"` | Panel chrome or bare list |
| `size` | `"sm" \| "md"` | `"md"` | Row and avatar size |
| `children` | `ReactNode` | - | Custom list content |
| `className` | `string` | - | Merged after component classes |

Slots: `viewer-list`, `viewer-list-item`, `viewer-list-empty`, `viewer-list-more`.

## Accessibility

- The list is labelled by `title`; viewed-at times are plain text, not colour-coded.
- Avatar fallbacks carry each viewer's name.

## Do / don't

- Do keep `viewedAt` clock-consistent across viewers (already relative or already absolute).
- Don't show the list publicly when views are private in your product.
