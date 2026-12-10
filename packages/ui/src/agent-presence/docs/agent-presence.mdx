# Agent Presence

Connectivity for one agent: a dot, a word (`Online`, `Idle`, `Busy`, `Offline`) and an optional dotmatrix detail such as a last-seen time.

## When to use

- Use it in rosters, headers and member lists where "reachable right now" matters.
- Use `dotOnly` on avatars/tiles; keep the word everywhere the state must be understood.
- For run state (`Running`, `Done`, `Failed`) use `AgentStatus` — presence is about reachability, not work.

## Install

```tsx
import { AgentPresence } from "@kumi/ui/agent-presence"
```

## Usage

```tsx
<AgentPresence presence="online" />
<AgentPresence presence="offline" detail="LAST SEEN 08:42" />
<AgentPresence presence="busy" dotOnly />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `presence` | `AgentPresenceValue` | `"online"` | Connectivity state |
| `label` | `string` | derived | Overrides the default word |
| `detail` | `string` | — | Dotmatrix secondary text (last seen, relay, …) |
| `dotOnly` | `boolean` | `false` | Hide the visible word (screen-reader label remains) |
| `size` | `"sm" \| "md"` | `"md"` | Text scale |
| `children` | `ReactNode` | — | Extra content after the detail |
| `className` | `string` | — | Merged after variant classes |

Slots: `agent-presence` (with `data-presence`), `agent-presence-dot`, `agent-presence-label`.

## Motion

- A presence change replays a short `s02` pop on the dot (`s02-check-pop`) and tweens its hue with the shared dot variants.
- Transitions are 200ms `--ease-snappy` and carry `motion-reduce:transition-none`; `prefers-reduced-motion` collapses the pop to its end state.

## Accessibility

- The root is `role="status"` labelled with the presence word.
- The breathing busy dot collapses under `prefers-reduced-motion`.

## Do / don't

- Do pair `offline` with a `detail` so the gap is explained.
- Don't reuse presence words for run state — that is `AgentStatus`.
