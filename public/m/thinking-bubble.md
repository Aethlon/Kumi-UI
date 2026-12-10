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
| `sender` / `time` / `avatarLabel` | `string` |  | Header row; time is dotmatrix |
| `label` | `string` | `"Thinking"` | Status text |
| `showLabel` | `boolean` | viewer-dependent | Visible vs sr-only label |
| `align` | `"start" \| "end"` | `"start"` | Bubble side |
| `elapsedLabel` | `string` |  | Dotmatrix elapsed time, e.g. `00:03` |
| `children` | `ReactNode` |  | Custom bubble content (replaces dots/label) |

## Accessibility

- The bubble exposes `role="status"` with `aria-live="polite"`; dots are `aria-hidden` and render statically under `prefers-reduced-motion`.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
