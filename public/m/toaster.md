# Toaster

An inline notification deck on the Base UI toast manager: it seeds a stack from `initialToasts`, exposes the polite live region, and supports promise morphing (a loading toast updates itself into a success) and dismissal. Use it when you want the toast stack inside a panel or preview; mount `Toaster` from `toast` for the app-level viewport.

## Installation

```bash
npx shadcn@latest add @kumi/toaster
```

## Usage

```tsx
import { Toaster } from "@kumi/ui/toaster"

export default function ToasterDemo() {
  return <Toaster />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `initialToasts` | `StackToast[]` | A done + loading pair | Seeded notifications: `{ id, title, status: "loading" \| "done" \| "info", detail? }` |
| `className` | `string` | — | Merged onto the deck wrapper |

The deck's own controls add a promise toast (`loading` → `done` after 900ms) and clear the stack. Each toast has a close button.

## Motion

- Items enter with `s02-menu-in` and exit with `s02-menu-out` through the Base UI toast root; the stack offsets and scales behind the frontmost item.
- `prefers-reduced-motion: reduce` collapses the motion to the instant end state.

## Accessibility

- The viewport is a polite live region; the loading icon is decorative and status is carried by the title text too.
- Close and deck controls are real buttons with accessible names, visible focus rings and 44px targets; the timer pauses while the stack is hovered or focused.
- At 390px the deck is full-width, the stack caps at two, and long titles truncate instead of overflowing.

## When to use

- Embedding a live notification stack in a panel, docs preview or product surface while keeping Base UI's announcement and timer behavior.
