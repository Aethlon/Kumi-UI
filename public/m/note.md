# Note

Neutral boxed callout for plain information: matte muted fill, hairline `/35` outline, optional title, icon and dismiss control. The neutral member of the Note / Tip / Hint family.

## When to use

- Use it for passive information the reader should notice but not act on urgently.
- Use `Tip` for an actionable shortcut (brand tint) and `Hint` for a boxless line under a field.
- Do not use it for errors or validation - use a destructive alert/message pattern instead.

## Install

```tsx
import { Note } from "@kumi/ui/note"
```

## Usage

```tsx
<Note title="Runs pause when idle" dismissible>
  A paused run keeps its checkpoints.
</Note>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Heading line above the body |
| `icon` | `ReactNode` | info icon | Leading glyph; `null` suppresses it |
| `dismissible` | `boolean` | `false` | Shows a dismiss button that hides the note |
| `onDismiss` | `() => void` | - | Called when dismissed |
| `variant` | `"default" \| "outline" \| "quiet"` | `"default"` | Fill/outline treatment |
| `size` | `"sm" \| "default"` | `"default"` | Padding and text size |
| `children` | `ReactNode` | - | Body copy |
| `className` | `string` | - | Merged after component classes |

Slots: `note`, `note-icon`, `note-body`, `note-title`, `note-content`, `note-dismiss`.

## Variants

- `default` - muted fill with hairline outline (the family neutral).
- `outline` - transparent fill, hairline outline.
- `quiet` - no box; muted text for inline placement.

## Accessibility

- Renders `role="note"`; the dismiss control is a real button with a visible focus ring, an accessible label and a 44px touch target below `sm`.
- Copy wraps at 390px; transitions collapse under `prefers-reduced-motion`.
- The note stages its entrance (`s02-pop-in`) and keeps `data-state="closed"` while the exit (`s02-pop-out`) finishes before it unmounts - no snap.
- The example autoplays a calm variant cycle that pauses on hover/focus, hands over on interaction and parks under `prefers-reduced-motion`.

## Do / don't

- Do keep body copy to one or two short sentences.
- Don't stack several Notes - promote the important one to a banner or alert.
