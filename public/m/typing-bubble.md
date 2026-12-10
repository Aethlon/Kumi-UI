# Typing Bubble

A message bubble with animated typing dots and a status label.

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
| `label` | `string` | `"Typing"` | Status text |
| `showLabel` | `boolean` | viewer-dependent | Visible vs sr-only label |
| `align` | `"start" \| "end"` | `"start"` | Bubble side |
| `paused` | `boolean` | `false` | Freezes the dot wave |
| `children` | `ReactNode` | - | Custom bubble content (replaces dots/label) |

## Motion

- The three dots run a staggered wave (`y`, `scale`, `opacity`) on an eased tween with a repeat delay - a calm loop, not a flicker. `paused` holds them at a static opacity.
- **Blur Text settle**: when `label` changes, the visible label clears from a short blur/offset on an eased tween.
- Under `prefers-reduced-motion` the dots render statically (no loop) and the label renders as plain text with no settle.

## Accessibility

- The bubble exposes `role="status"` with `aria-live="polite"`; the final label is announced from an sr-only span while the dots and the animated label glyphs are `aria-hidden`.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
