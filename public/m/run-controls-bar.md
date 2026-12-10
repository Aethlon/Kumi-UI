# Run Controls Bar

Transport bar for a single agent run — pause/resume, stop and restart — with a live status pill and dotmatrix readout.

## When to use

- Use it above a run's log, trace or metrics so transport state is always reachable.
- Do not use it for steering prompts (queueing a new instruction) — that is a composer concern.

## Install

```tsx
import { RunControlsBar } from "@kumi/ui/run-controls-bar"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| runId | string | RUN-0420 | Dotmatrix run identifier |
| initialState | running \| paused \| stopped \| done | running | Starting transport state |
| disabled | boolean | false | Disables every transport button |
| onPause / onResume / onStop / onRestart | () => void | — | Fires when that action is pressed |
| onStateChange | (state) => void | — | Fires on every state transition |

## Accessibility

- Buttons are native `Button`s in a labelled group; Pause and Resume never coexist, so the focused control's label always matches its action.
- State is announced via `aria-live` text, not colour alone.
- All targets meet 36px on mobile and 28px on `sm:` up.

## Do / Don't

- Do wire `onStop` to actually cancel the run — the bar only tracks local state.
- Don't hide the bar while running; stale controls mislead more than none.

## Motion

- Transport state changes replay a short pop on the state readout; the status badge tone tweens with its printed word.
- Buttons keep press feedback and 44px touch targets on phones.
- Reduced motion collapses the pop to the instant end state.
