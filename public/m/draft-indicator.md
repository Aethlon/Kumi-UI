# Draft indicator

Autosave pill: idle, saving and saved states with a save hook. The pill prints its state word next to a hued dot (neutral idle, brand spinner while saving, emerald check when saved) and never relies on colour alone. `useDraftIndicator` drives the same states for a composer: `save()` moves idle → saving → saved after a short settle, `reset()` returns to idle, and both are cleaned up on unmount.

## Installation

```bash
npx shadcn@latest add @kumi/draft-indicator
```

## Usage

```tsx
import { DraftIndicator, useDraftIndicator } from "@kumi/ui/draft-indicator"

export default function DraftIndicatorDemo() {
  const draft = useDraftIndicator()

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DraftIndicator state="idle" />
      <DraftIndicator state="saved" savedAt="12:04:31" />
      <DraftIndicator
        state={draft.state}
        savedAt={draft.savedAt}
        onSave={draft.save}
        onRetry={draft.save}
      />
    </div>
  )
}
```

## API

- `state` — `idle` | `saving` | `saved`. Defaults to `idle`.
- `savedAt` — dotmatrix timestamp shown beside the saved check.
- `onSave` / `onRetry` — render the “Save now” / “Retry” action for the matching state.
- `className` — additional classes merged onto the pill.
- `useDraftIndicator(initialState?)` — returns `{ state, savedAt, save, reset, setState }` with timers cleaned up on unmount.

## Accessibility

- The pill is a polite live region (`role="status"`, `aria-live="polite"`) whose `aria-label` reads the state in words: “Draft”, “Saving draft”, “Draft saved at 12:04:31”.
- Every state carries a printed word, so the dot colour is never the only signal.
- Action buttons are real buttons with names (“Save draft now”, “Retry saving draft”) and 44px touch targets on small screens.
- Focus rings stay visible; nothing is hover-only.

## Motion

- State swaps crossfade through the `.s02-reveal` entrance and the saved check pops with `.s02-check-pop`; the dot and pill tween colour over 200ms.
- Colour tweens are eased (`--ease-snappy`), never spring physics.
- `prefers-reduced-motion` collapses every entrance and tween to its end state; the words and tones still change instantly.

## When to use

- Beside a draft field or composer toolbar where autosave state should stay visible.
- In a document editor header, paired with `draft-status` for richer retry copy.

## When not to use

- For full save/error/retry workflows with timestamps and actions, use `draft-status`.
- For the whole editable draft surface, use `draft-composer`.

## Related

- [`draft-status`](#/docs/draft-status) — Draft status
- [`draft-composer`](#/docs/draft-composer) — Draft composer
