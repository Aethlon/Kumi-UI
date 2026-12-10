# Delegation Chain

A vertical parent-to-leaf chain showing how an orchestrator delegated work down to subagents, each with its live status, run id and elapsed time. Selecting a node surfaces its task in a detail line.

## When to use

- Use it to explain who spawned whom inside a run, or in a run-detail header.
- Do not use it for flat rosters (use `SubagentList`) or branching org charts (use `AgentOrgChart`).

## Install

```tsx
import { DelegationChain } from "@kumi/ui/delegation-chain"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| chain | DelegationChainNode[] | — | Ordered parent → child nodes with `id`, `agent`, `task`, `status`, optional `runId`/`elapsed` |
| title / subtitle | string | "Delegation chain" | Header copy |
| activeId | string | first node | Controlled selected node |
| onSelect | (node, index) => void | — | Fires when a node is chosen |
| variant / size | cva | default / md | `default` matte card or `quiet`; size `sm` \| `md` \| `lg` |

## Accessibility

- Nodes are real buttons with `aria-pressed`; focus shows the shared `focus-visible:ring-3` ring.
- The detail line is `aria-live="polite"` so selection changes are announced.
- Motion is a snappy eased background/transform tween and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep the chain ordered parent first and one task per node.
- Don't duplicate statuses here when a summary pill elsewhere already reports them.

## Motion

- Nodes stagger in once; selecting a node tweens its surface, the connector tone and the live detail line.
- Status pills re-enter when their status changes, and rows carry eased hover/press states with `active:scale-[0.99]`.
- All motion collapses under `prefers-reduced-motion`.
