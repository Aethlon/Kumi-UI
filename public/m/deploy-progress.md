# Deploy Progress

A vertical deployment tracker: progress bar plus steps with status icons (complete / running / pending / failed), durations, a selectable detail line, and an optional Advance action owned by the parent.

## When to use

- Use it for one release moving through build → test → push → verify.
- Do not use it for a whole CI history list — use `PipelineView` there.

## Install

```tsx
import { DeployProgress } from "@kumi/ui/deploy-progress"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title / version | string | Deploy to production / v1.24.0 | Header copy; version is dotmatrix |
| steps | DeployStep[] | Build…Announce example | `{ id, label, status?, duration?, detail? }` |
| currentIndex | number | — | Running step when steps carry no status |
| selectedId / onSelectStep | string / fn | — | Controlled selection; details update on click |
| onAdvance / advanceLabel | fn / string | — | Renders the Advance button; parent mutates steps |

## Accessibility

- Step buttons are labelled with name, status and duration (`Push image, running`) and keep the visible focus ring; selection is also repeated as a text detail line.
- The progress bar is a labelled progressbar (`40% complete, 2 of 5 steps done`); the running spinner stops under `prefers-reduced-motion`.
- Status is an icon + uppercase word + duration, never colour alone.

## Do / Don't

- Do let the parent own advancement — the component only presents steps.
- Don't mark a step complete without a duration; the empty duration slot reads as "not measured".

## Motion & interaction

Step targets are at least 44px with press feedback; the selected-step detail crossfades on selection/status change. Root exposes data-percent. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
