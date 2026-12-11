# Build log

A CI-style step list: status icon, label, optional dotmatrix detail and duration per step, a completion summary (`done/total · elapsed`) and a progress hairline. Steps are outcomes, not stream lines — use the log family when you need timestamps.

## When to use

- Use it for pipelines, deploys, installers and multi-phase jobs with per-step timing.
- Use `LogStream` / `LogViewerPro` for free-form timestamped output.
- Use `PlanSteps` / `Stepper` when the user edits or navigates the steps.

## Install

```tsx
import { BuildLog } from "@kumi/ui/build-log"
```

## Usage

```tsx
<BuildLog
  steps={[
    { id: "compile", label: "Compile TypeScript", status: "done", durationMs: 820 },
    { id: "test", label: "Run test suite", status: "running" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `BuildLogStep[]` | — | `label`, `status`, optional `durationMs` and `detail` |
| `title` | `string` | `"Build log"` | Header title |
| `totalDurationMs` | `number` | summed durations | Overrides the summary total |
| `onStepClick` | `(step) => void` | — | Renders rows as buttons when set |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered card, or flush inside a panel |

Slot: `build-log`.

## Accessibility

- Status is announced as sr-only text (`(done)`) beside each icon; the running spinner stops under reduced motion.
- Details hide below `md` so labels and durations keep their room at 390px; rows stay full-width tap targets.

## Motion & touch

- Steps stage in once with `s02-list-in`; the progress hairline tweens `width` and is a real `progressbar` with a printed `done/total` count in a polite live region.
- Clickable step rows are 44px targets with hover, focus and active equivalents; detail text stays supplementary at 390px.
- The example autoplays a calm 2.6s advance through the build stages, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / don't

- Do report real `durationMs` values — the summary formats `820ms` under a second and `2.4s` above.
- Don't use it for chatty per-line output; that belongs in a log pane.
