# Quality gate

Validation checks with an overall pass, fail or pending verdict, a telemetry strip and an optional re-run action.

## Installation

```bash
npx shadcn@latest add @kumi/quality-gate
```

## Usage

```tsx
import { QualityGate } from "@kumi/ui/quality-gate"

<QualityGate
  checks={[
    { label: "Type checking", status: "pass", detail: "0 ERRORS" },
    { label: "Lint", status: "pass" },
    { label: "Tests", status: "pending", detail: "42/48" },
  ]}
  onRerun={() => rerunChecks()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checks` | `QualityCheck[]` | — | `{ label, status: "pass" \| "fail" \| "pending", detail? }` |
| `title` / `subtitle` | `string` | `"Quality gate"` | Surface heading and secondary line |
| `showTelemetry` | `boolean` | `true` | Passing / failed / pending strip |
| `labels` | `QualityGateLabels` | — | Override the title and re-run label |
| `onRerun` | `() => void` | — | Shows the re-run icon action |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- Every check prints its status pill (`pass`, `fail`, `pending`) beside an icon, so state is never colour alone.
- The verdict pill is announced in a polite live region; the re-run button is icon-only with an `aria-label` and a 44px touch target.
- Failures keep the foreground inset accent plus the printed status.

## Motion

- Check rows cascade in once on mount (`s02-list-in`, ≤ 290ms) and tint in with `--ease-snappy` on change.
- Status icons re-enter with a short eased rise when a check changes; the re-run glyph rotates on hover.
- The pending spinner is the only continuous motion and stops when the check settles. Everything collapses under `prefers-reduced-motion`.

## Do / Don't

- Do drive `checks` from the real gate output so the verdict is honest.
- Don't render `onRerun` when there is nothing to re-run.
