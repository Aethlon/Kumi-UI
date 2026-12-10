# Typing Users

A quiet inline status line - "Miko Tanaka and Keropunk are typing" - with three pulsing dots. Renders nothing when nobody is typing unless you pass `emptyLabel`.

## When to use

- Use it under the composer or above the input bar in live conversations.
- Wire `users` to your typing-presence events; the component only formats.
- Do not use it for static "last active" text - use `PresenceList`.

## Install

```tsx
import { TypingUsers } from "@kumi/ui/typing-users"
```

## Usage

```tsx
<TypingUsers users={["Miko Tanaka", "Keropunk"]} />
<TypingUsers users={[]} emptyLabel="No one is typing" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `users` | `Array<string \| { name }>` | - | People currently typing |
| `label` | `string` | generated | Overrides the generated sentence |
| `emptyLabel` | `string` | - | Shown (without dots) when `users` is empty |
| `variant` | `"default" \| "quiet"` | `"default"` | Size emphasis |
| `size` | `"sm" \| "md"` | `"md"` | Text size |
| `tone` | `"muted" \| "brand"` | `"muted"` | Dot colour |
| `children` | `ReactNode` | - | Custom text content |
| `className` | `string` | - | Merged after component classes |

Slots: `typing-users`, `typing-users-dot`.

## Accessibility

- The root is a polite live region (`role="status"`), so changes are announced.
- Dots are decorative (`aria-hidden`) and use the lattice pulse, which collapses to static under `prefers-reduced-motion`.

## Do / don't

- Do feed it ephemeral typing events - stale names erode trust quickly.
- Don't animate the text itself; only the dots move.
