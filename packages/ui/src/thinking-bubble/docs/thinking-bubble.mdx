# Thinking Bubble

A message bubble showing an agent is thinking, with label and dots.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/thinking-bubble
```

## Usage

```tsx
<ThinkingBubble sender="Mira" avatarLabel="MI" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sender` / `time` / `avatarLabel` | `string` | - | Header row; time is dotmatrix |
| `label` | `string` | `"Thinking"` | Status text |
| `showLabel` | `boolean` | viewer-dependent | Visible vs sr-only label |
| `align` | `"start" \| "end"` | `"start"` | Bubble side |
| `elapsedLabel` | `string` | - | Dotmatrix elapsed time, e.g. `00:03` |
| `paused` | `boolean` | `false` | Freezes the dot wave and brain breathe |
| `children` | `ReactNode` | - | Custom bubble content (replaces dots/label) |

## Motion

- **Decrypted settle**: when `label` changes, the visible label resolves from seeded glyph noise - never `Math.random`, so the same label always settles through the same frames. The final label is laid out invisibly in the same cell, so the row reserves its width and never jitters while scrambling.
- The three dots run a staggered wave (`y`, `scale`, `opacity`) on an eased tween with a repeat delay, and the brain glyph breathes (`s02-breathe`). Both hold still when `paused` is set.
- Under `prefers-reduced-motion` the label renders as plain text, the dots hold at a static opacity and the brain does not breathe.

## Accessibility

- The bubble exposes `role="status"` with `aria-live="polite"`; the settled label is announced once from an sr-only span while the scrambling glyphs and dots are `aria-hidden`.
- Elapsed time is `aria-hidden` dotmatrix decoration.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
