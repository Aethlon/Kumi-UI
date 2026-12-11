# Edited Message

EditedMessage marks a message as edited and can reveal earlier versions inline in the thread.

## When to use

- Use it inside a conversation surface where its role is obvious from context.
- Do not use it as a standalone page banner, form field, or global navigation.

## Installation

```bash
npx shadcn@latest add @kumi/edited-message
```

## Usage

```tsx
<EditedMessage sender="Mira" time="09:12" history={[{ text: "Draft at noon.", time: "09:02" }]}>Final at noon.</EditedMessage>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` / `children` | `ReactNode` | — | Current body; `children` wins |
| `history` | `EditedMessageHistoryItem[]` | `[]` | Earlier versions, newest first |
| `showHistory` / `defaultShowHistory` | `boolean` | `false` | Controlled / uncontrolled history visibility |
| `onShowHistoryChange` | `(show: boolean) => void` | — | Fired on toggle |
| `editedLabel` | `string` | `"(edited)"` | Edit marker |
| `sender` / `time` / `avatarLabel` | `string` | — | Header row; time is dotmatrix |

## Accessibility

- The history toggle is a real button with `aria-expanded`; the `(edited)` marker is text, not colour alone.
- Interactive elements are real buttons with visible `focus-visible:ring-ring/50` rings and honour `prefers-reduced-motion` (`motion-reduce:transition-none` / reduced-motion motion checks).
- Text truncates with `min-w-0` so layouts hold at 390px.

## Micro-interactions

- Holding the history toggle for 500ms flips it exactly like a click (the following click is swallowed after a commit, so `onShowHistoryChange` never fires twice). The button is the visible and keyboard path (Enter/Space, plus `Shift+F10` while focused); drift past 8px or Escape cancels a hold.
- The toggle is 44px tall on touch with 120ms press polish; opening history staggers its rows in with the list entrance.
- The history region stays mounted and reveals/collapses with a staged `grid-template-rows: 0fr → 1fr` tween (`data-state="open" | "closed"`), so closing animates too instead of snapping; while closed it is `aria-hidden` and inert. The caret rotates between states in 200ms.

## Do / Don't

- Do use semantic tokens only; keep status meaning in words, not colour alone.
- Don't add `font-bold`, raw palette classes, or a second nested card shadow.
