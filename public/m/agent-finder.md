# Agent Finder

Run as a Finder window: agents in the sidebar, tool calls as documents, Quick Look preview. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-finder
```

## Usage

```tsx
import { AgentFinder } from "@kumi/ui/agent-finder"

export default function AgentFinderDemo() {
  return (
    <AgentFinder
      title="Run #4821"
      agents={[
        {
          id: "atlas",
          name: "Atlas",
          calls: [
            {
              id: "read-relay",
              name: "read_file",
              type: "read",
              size: "4.2 KB",
              duration: "0.8s",
              args: '{ path: "src/relay.ts", range: [1, 128] }',
              result: "128 lines returned · heartbeat loop at L84",
            },
            {
              id: "search-code",
              name: "search_code",
              type: "search",
              size: "1.1 KB",
              duration: "1.4s",
              args: '{ query: "heartbeat", scoped: "src/**" }',
    // …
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

- Agent rows and call tiles re-stage with a ≤300ms stagger when you switch agents; Back/Forward and tiles carry 200ms press states.

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-metro-map`](#/docs/agent-metro-map) — Agent metro map
- [`agent-org-chart`](#/docs/agent-org-chart) — Agent org chart
