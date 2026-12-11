# File review

A list of file rows with Approve and Reject actions, a status badge per row, and a live summary (`approved / rejected / pending`) in dotmatrix meta. Decisions can be flipped until the consumer locks the list.

## When to use

- Use it for upload queues and artifact sign-off where a human approves or rejects each file.
- Do not use it for file picking; pair it with an upload control and feed decided files onward.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Files to review"` | Group label for the list |
| value / defaultValue | FileReviewItem[] | `[]` | Controlled or uncontrolled files (`id`, `name`, optional `meta`, `status`) |
| onValueChange | (items) => void | - | Fired with the full list on every decision |
| onStatusChange | (item, status) => void | - | Fired per decision with the updated item |
| disabled | boolean | `false` | Blocks approve/reject actions |
| variant | `"default" \| "quiet"` | `"default"` | Panel surface: bordered card or flush row |
| size | `"sm" \| "md"` | `"md"` | Density of the surface and readouts |
| className | string | - | Merged after the component classes |

## Accessibility

Status is text, not color alone (`pending`, `approved`, `rejected` badges), actions carry file-specific names (`Approve <name>`), the active decision exposes `aria-pressed`, and the summary counts announce politely.

Each row carries `data-status` and tweens its badge in with `s02-pop-in` on a decision change; approve/reject are 44px targets with the shared Button press feedback, and the live summary pops on count changes. Motion collapses under `prefers-reduced-motion`. The example autoplays a calm 2.6s decision cycle, pauses on hover/focus, and hands over permanently on first interaction.

## Do / don't

- Do keep decisions reversible in the UI until the consumer submits.
- Do not override with raw palette colors, `font-bold`, or glass surfaces.
