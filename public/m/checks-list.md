# Checks List

Stacked CI check rows with per-check state icons, durations, optional log links, and a summary line (`2/4 PASSED`, failing/running tallies).

## When to use

- Use it for the checks panel on a pull request or pipeline run, where each job has its own state.
- Do not use it for one pipeline (use CI Status) or test counts (use Test Summary Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Checks"` | Card title |
| `checks` | `{ id: string; label: string; status: CheckItemStatus; durationLabel?: string; href?: string }[]` | `[]` | Check rows |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

`CheckItemStatus` is `"success" \| "failure" \| "running" \| "pending" \| "skipped" \| "cancelled"`.

## Variants

- `variant="plain"` drops the card chrome so the list can sit inside another surface.
- `size` adjusts density only; row semantics are identical at every size.

## Accessibility

- Every row pairs a state icon with a text label; the state word is included (visually hidden on plain rows, `aria-hidden` where duplicated on wide screens) so colour is never the only signal.
- Rows with `href` are real links whose accessible name includes the check name and state, with a visible focus ring.
- The running spinner collapses under `prefers-reduced-motion`.
- Durations and tallies use `font-dotmatrix` with tabular numbers.

## Motion & touch

- Rows stage in once with `s02-list-in`; a status icon fades (`s02-overlay-in`) when its check changes state, always beside a printed status word (visually hidden on small screens, in the link's accessible name).
- Rows are 44px targets; the summary line is a polite live region and the card fits 390px.
- The example autoplays a calm 2.6s cycle of checks finishing, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do link each row to its log when a log URL exists.
- Don't rely on the summary tally alone; each row restates its own state.
