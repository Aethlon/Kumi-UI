# Suggested Replies

AI-drafted reply suggestions with apply and dismiss — applying fills your draft (via `onApply`) instead of sending outright.

## Installation

```bash
npx shadcn@latest add @kumi/suggested-replies
```

## Usage

```tsx
import { SuggestedReplies } from "@kumi/ui/suggested-replies"

<SuggestedReplies
  suggestions={[{ id: "a", text: "Sounds good, ship it", confidence: 0.92 }]}
  onApply={(suggestion) => setDraft(suggestion.text)}
  onDismiss={(id) => track(id)}
/>
```

## API

- `suggestions` — `{ id, text, confidence? }[]`. `confidence` is 0–1 and renders as a dotmatrix percentage.
- `onApply` — called with the chosen suggestion; the parent typically drops it into a composer draft and removes it.
- `onDismiss` — called with the suggestion id; the row stages a short eased exit (`data-leaving`, `--ease-exit`) before it unmounts. Under `prefers-reduced-motion` the exit is instant.
- `label` — header label. Defaults to `Suggested replies`.
- `disabled` — disables apply and dismiss actions.
- `variant` — `default | quiet`. `size` — `sm | md`.
- The component renders nothing once every suggestion is dismissed or applied away.
- Standard div props are forwarded to the root element.

## Accessibility

A labelled group headed by a sparkle mark and a count badge; each row has a named Apply button and a `Dismiss suggestion` button with the shared focus ring. Rows wrap safely at 390px — text takes the flexible width, actions stay fixed. Buttons meet the 44px touch target on coarse pointers. The living example brings a fresh suggestion set every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Smart-reply drafts the user should review and edit before sending.

## When not to use

- For one-tap sends with no review step — use `QuickReplies`.
- For composing your own text — use a chat composer.
