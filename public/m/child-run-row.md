# Child Run Row

One nested run inside a run list: bend indicator, sigil, agent, task, run id, progress, status pill and an open action, indented by `depth` (clamped to 6 levels).

## When to use

- Use it inside a `<ul>` when runs nest parent → child → grandchild.
- Do not use it for a flat roster (use `SubagentList`) or a card detail (use `SubagentCard`).

## Install

```tsx
import { ChildRunRow } from "@kumi/ui/child-run-row"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| name | string | — | Agent display name (dotmatrix) |
| task | string | — | Secondary task line |
| status | AgentPillStatus | — | Status pill |
| depth | number | 1 | Nesting level, clamped 0–6; sets inline-start margin |
| runId / elapsed / progress | string / string / number | — | Dotmatrix meta; progress clamped 0–100 |
| onOpen | () => void | — | Renders the open-run icon button |

## Accessibility

- Renders an `<li>`; wrap rows in a `<ul>` (or `<ol>` for ordered runs).
- The open button is labelled `Open <name> run` and keeps the shared focus ring.
- Depth is also exposed as `data-depth` so assistive tech and tests can read nesting.
- Motion is a snappy eased hover tween only, reduced-motion safe.

## Motion

- The progress meter grows from zero (`500ms`, `--ease-smooth`) and the percent readout re-reveals on change; status pills tween their tone.
- Rows stagger in by depth (40ms per level, capped at 240ms).
- The example rotates statuses and Builder progress every 2.4s, pauses on hover/focus, hands over on the first open, and never loops under `prefers-reduced-motion`.

## Do / Don't

- Do keep sibling depths monotonic within each parent group.
- Don't encode meaning in depth alone — always show the parent run link nearby.
