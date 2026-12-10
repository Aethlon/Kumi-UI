# Message Toolbar

Persistent toolbar attached to the bottom edge of a message bubble — unlike the hover actions bar, it is always visible.

## Installation

```bash
npx shadcn@latest add @kumi/message-toolbar
```

## Usage

```tsx
import { MessageToolbar } from "@kumi/ui/message-toolbar"

<div className="rounded-2xl border border-border/35">
  <p className="px-3.5 py-3">…message…</p>
  <MessageToolbar label="Run 42" copyText="…" onReply={reply} onCopy={copy} />
</div>
```

## API

- `label` — dotmatrix label pinned at the start (for example a run or note id).
- `onReply` / `onCopy` / `onReact` / `onForward` — each action renders only when its handler is set.
- `copyText` — copied by the copy action, which briefly confirms with a check.
- `children` — extra actions rendered at the trailing edge.
- `variant` — `default | muted | quiet`. `size` — `sm | md`.
- Standard div props are forwarded to the root element.

## Accessibility

A labelled toolbar of real buttons with visible focus rings. Labels collapse to icon-only below the small breakpoint while keeping accessible names, so it stays usable at 390px.

## Micro-interactions

- Actions use 120ms press polish (scale 0.98 + tint) and 44px touch targets on small screens.
- Copy success draws its check over 250ms and announces politely; a rejected clipboard write shakes the button once (200ms, never looping), shows a rose "Copy failed" label, and does not fire `onCopy`. No Clipboard API at all keeps the legacy `onCopy` behavior.
- No long press: the toolbar is persistent and every action is already a visible button.

## When to use

- Always-visible attached actions: reply, copy, react, forward.
- Messages that carry an id or provenance label worth pinning.

## When not to use

- For hover-only chrome — use `MessageActionsBar` so resting threads stay calm.
- For overflow action lists — use `MessageMenu`.
