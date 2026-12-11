# Typing Bubble

A message bubble with animated typing dots and a status label. The bubble is a matte bordered surface (`rounded-2xl`, `border-border/35`, `bg-muted/60`) so it reads as a real message surface on any stage, not a flat fill.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/typing-bubble
```

## Usage

```tsx
<TypingBubble sender="Mira" avatarLabel="MI" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sender` / `time` / `avatarLabel` | `string` | - | Header row; time is dotmatrix |
| `label` | `string` | `"Typing"` | Status text, exposed as the status region's accessible name |
| `showLabel` | `boolean` | viewer-dependent | Visible vs sr-only label |
| `align` | `"start" \| "end"` | `"start"` | Bubble side |
| `paused` | `boolean` | `false` | Freezes the dot wave in its static state |
| `children` | `ReactNode` | - | Custom bubble content (replaces dots/label) |

## Motion

- The three dots (6px, 5px at `size="sm"`, in `bg-foreground`) run a staggered wave (`y`, `scale`, `opacity`) on an eased tween with a repeat delay - a calm loop, not a flicker, and never faint at the trough. `paused` holds them at a static opacity.
- **Blur Text settle**: when `label` changes, the visible label clears from a short blur/offset on an eased tween.
- Under `prefers-reduced-motion` the dots render statically (no loop) and the label renders as plain text with no settle.

## Accessibility

- The bubble exposes `role="status"` with `aria-live="polite"` and `aria-label` set to `label` (default `"Typing"`); the same text is announced from an sr-only span while the dots and the animated label glyphs are `aria-hidden`.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
