# Job Card

A background job summary: name, dotmatrix id and start time, status badge, a progress bar while running, duration, and Retry/Cancel actions that appear only in the states where they make sense.

## When to use

- Use it for one job with detail and actions.
- Do not use it inside dense lists — use `JobRow` there.

## Install

```tsx
import { JobCard } from "@kumi/ui/job-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name / jobId / startedAt | string | Nightly warehouse import / #J-4821 / 08:31 | Identity copy; id is dotmatrix |
| status | running \| success \| failed \| queued \| cancelled | running | Drives icon, badge, bar and actions |
| progress | number | 62 | 0–100, bar shown only while running |
| duration / detail | string | 04:12 / Loading… | Dotmatrix duration and human detail |
| onRetry / onCancel | fn | — | Retry shows on failed/cancelled; Cancel on running |

## Accessibility

- The progress bar is a labelled progressbar (`62% complete`); status is icon + uppercase word, never colour alone.
- Retry/Cancel are real buttons with visible focus rings and only render in valid states.
- The running spinner stops under `prefers-reduced-motion`; text truncates so the card fits 390px.

## Motion

- The progress bar grows from zero on mount and tweens width on change, status icon/label pop on every status flip, and the percent readout pops when it ticks. The example advances the job to success on a 2.6s loop, pausing on hover/focus.


## Do / Don't

- Do wire `onCancel`/`onRetry` to real job controls and reflect the new status back in.
- Don't show a progress bar for queued jobs — show the word `QUEUED` and the start time.
