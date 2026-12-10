# Autosave status

A presentational autosave readout — idle, dirty, saving, saved, error, or offline — with the last-save timestamp and autosave cadence in the dotmatrix face. It owns no timers; the consumer drives the state.

## When to use

- Use it when edits autosave on a cadence and users need confidence their work is kept.
- For manually saved drafts use `DraftStatus`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| state | `"idle" \| "dirty" \| "saving" \| "saved" \| "error" \| "offline"` | `"idle"` | Autosave lifecycle state |
| savedAt | string | - | Dotmatrix last-save timestamp |
| intervalLabel | string | - | Cadence readout, e.g. `"every 30s"` |
| onRetry | () => void | - | Shown in error/offline states |
| variant | `"default" \| "quiet"` | `"default"` | Bordered pill or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Motion

State changes re-key the indicator with a short pop (`s02-pop-in`) so the eye can follow idle → dirty → saving → saved; the saved check and timestamps stay put while only the state swaps. Colour lives on the indicator only — emerald check/dot (saved/on), amber dot (unsaved), rose dot (failed), `--brand` spinner (saving) — always beside the printed state word, never colouring body text. Retry is a 44px target on touch screens. Reduced motion collapses the pop and parks the spinner. The example cycles the lifecycle every ~2.6s and hands over to typing on first interaction.

## Accessibility

The readout is a `role="status"` region with `aria-live="polite"` and a state-specific `aria-label` including the timestamp. The saving spinner collapses under reduced motion.

## Do / don't

- Do pass the real cadence as `intervalLabel` so the readout matches behaviour.
- Do not show `saved` before the write completes.
