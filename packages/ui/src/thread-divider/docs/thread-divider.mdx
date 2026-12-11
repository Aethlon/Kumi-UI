# Thread Divider

A hairline separator that summarises a threaded reply chain inside a message stream - reply count, a compact participant stack, a last-active readout and an optional open action.

## When to use

- Use it where a message branches into a thread that continues below the divider.
- Use `participants` for the "who replied" preview; the stack folds into `+N`.
- Do not use it as a thread card - use the full thread view for message content.

## Install

```tsx
import { ThreadDivider } from "@kumi/ui/thread-divider"
```

## Usage

```tsx
<ThreadDivider
  label="Launch plan"
  replyCount={4}
  participants={[{ name: "Miko Tanaka", tone: "sky" }]}
  lastActive="2M AGO"
  onOpen={openThread}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Thread"` | Thread title in the pill |
| `replyCount` | `number` | - | Replies; shows "No replies yet" at 0 |
| `participants` | `ThreadDividerPerson[]` | - | `{ name, initials?, src?, tone? }` per person |
| `maxParticipants` | `number` | `3` | Visible avatars before `+N` |
| `lastActive` | `string` | - | Dotmatrix readout, hidden below 480px |
| `openLabel` | `string` | `"Open"` | Open-button label |
| `onOpen` | `() => void` | - | Renders the open button when provided |
| `variant` | `"default" \| "quiet"` | `"default"` | Rule emphasis |
| `size` | `"sm" \| "md"` | `"md"` | Text size |
| `children` | `ReactNode` | - | Custom label content |
| `className` | `string` | - | Merged after component classes |

Slots: `thread-divider`, `thread-divider-pill`. The root also exposes `data-replies` and `data-participants` counts.

## Accessibility

- The separator name includes title, reply count (singular/plural correct), participant count and last-active.
- Participant avatars keep their names; the `+N` chip is labelled `N more participants`.
- The optional Open button is a shared `Button` (44px touch target on coarse pointers, visible focus ring). A changed reply count settles in with a short eased rise instead of snapping; under `prefers-reduced-motion` it appears at its final state. The living example cycles replies/open every 2.6s, pauses on hover/focus, and hands over on interaction.

## Do / don't

- Do supply `initials` or a `src` when names are long single tokens.
- Don't rely on the mini stack alone to identify people - the thread view lists them.
