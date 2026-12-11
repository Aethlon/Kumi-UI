# CI Status

Continuous integration pipeline status pill with branch, commit, duration, and a run link. Status colours stay sparse: emerald for passed, rose for failed, sky for running, amber for pending, muted otherwise.

## When to use

- Use it to show one pipeline's state on a dashboard, PR page, or release view.
- Do not use it for stacked check rows (use Checks List) or test counts (use Test Summary Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pipeline` | `string` | `"CI pipeline"` | Pipeline name |
| `status` | `"success" \| "failure" \| "running" \| "pending" \| "queued" \| "cancelled"` | — | Pipeline state |
| `branch` | `string` | — | Branch name in dotmatrix |
| `commit` | `string` | — | Short commit SHA |
| `durationLabel` | `string` | — | Human duration, e.g. `"4m 12s"` |
| `href` | `string` | — | "View run" link target; omitted without it |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the status can sit inside another surface.
- `size` adjusts density only; the status pill semantics are identical at every size.

## Accessibility

- Status is carried by icon, text label, and colour together — never colour alone. The pill text (`Passed`, `Running`, …) is always rendered.
- The running spinner collapses under `prefers-reduced-motion`.
- The run link has an accessible name naming the pipeline and a visible focus ring.
- Branch, commit, and duration use `font-dotmatrix` with tabular numbers.

## Motion & touch

- The status badge fades (`s02-overlay-in`) and tweens colour when the pipeline state changes, printing the status word beside its icon and tone.
- The run link is a 44px target with hover and focus underline equivalents; branch/commit/duration wrap inside the card at 390px.
- The example autoplays a calm 2.6s cycle through running/passed/failed/queued, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do always pass `href` when a run page exists.
- Don't reuse one pill for several pipelines; use Checks List for stacked rows.
