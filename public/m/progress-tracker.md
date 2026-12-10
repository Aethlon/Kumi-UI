# Progress tracker

An onboarding checklist with a completion meter, telemetry, per-step toggles and an auto-play control.

## Installation

```bash
npx shadcn@latest add @kumi/progress-tracker
```

## Usage

```tsx
import { ProgressTracker } from "@kumi/ui/progress-tracker"

<ProgressTracker
  title="Workspace setup"
  steps={[
    { id: "1", label: "Connect repository", detail: "Aethlon/components linked" },
    { id: "2", label: "Index design tokens", detail: "42 variables verified" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `ProgressTrackerStep[]` | — | `{ id, label, detail? }` rows |
| `title` / `subtitle` | `string` | `"Workspace setup"` | Surface heading and secondary line |
| `showTelemetry` | `boolean` | `true` | Done / progress / left strip |
| `autoPlay` | `boolean` | `false` | Starts the calm looping auto-advance; a manual step toggle hands control back |
| `className` | `string` | — | Merged onto the root |

Internal controls: each row toggles its completed state (`aria-pressed`), the reset control clears the run, and auto-play advances one step every 650ms until it settles.

## Accessibility

- Each row is a real button with `aria-pressed`, a visible focus ring and a 44px touch height.
- Completion is announced in a polite live region and mirrored in the meter label.
- The auto-play loop is user-started and stops itself at the end.

## Motion

- Rows cascade in once (`s02-list-in`, ≤ 290ms); completed checks pop in with `s02-check-pop`.
- The percentage pill, telemetry values and meter fill tween on each change (`--ease-snappy` / the shared progress tween).
- `prefers-reduced-motion` collapses every tween and the breathing status dot to the final state.
