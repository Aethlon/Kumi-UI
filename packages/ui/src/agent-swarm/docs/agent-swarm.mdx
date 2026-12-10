# Agent Swarm

Swarm summary card with overlapping member stack, counts strip and member chips. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-swarm
```

## Usage

```tsx
import { AgentSwarm } from "@/components/ui/agent-swarm"

export default function AgentSwarmDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AgentSwarm
        name="Launch swarm"
        description="Three agents shipping the launch brief together."
        selectedName={selected}
        onSelectMember={(member) => setSelected(member.name)}
        footer={<AgentControls agentName="Launch swarm" stepLabel="PHASE 2 / 5" />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED MEMBER / {selected.toUpperCase()}
      </p>
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- Member chips stagger in once (`s02-list-in`), tween their selected well in 200ms `--ease-snappy`, and press to `scale(0.98)` with a 44px touch target.
- The member/running counter re-keys so counts fade instead of snapping; the empty state pops in.
- `prefers-reduced-motion` collapses every entrance and transition to the end state.

## Color

- Status pills and agent marks carry the semantic hues (sky running, amber waiting, muted paused); the member name always accompanies the hue.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`alert-card-pro`](#/docs/alert-card-pro) — Alert Card Pro
- [`approval-chain`](#/docs/approval-chain) — Approval chain
