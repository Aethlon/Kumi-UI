# Agent plan

Editable step plan with live playback and retry. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-plan
```

## Usage

```tsx
import { AgentPlan } from "@/components/ui/agent-plan"

export default function AgentPlanDemo() {
  return (
    <AgentPlan
      steps={[
        { id: "1", title: "Inspect git diff & changed tokens", status: "done", elapsed: "0.9s" },
        { id: "2", title: "Run affected component tests", status: "failed", elapsed: "2.4s" },
        { id: "3", title: "Generate updated type exports", status: "pending" },
        { id: "4", title: "Open PR checklist summary", status: "pending" },
      ]}
    />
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

- Steps enter, reorder and leave with layout tweening plus a short opacity/height exit (`AnimatePresence`), so removal finishes before unmount.
- The inline rename field pops in; the status tile pops its check/warning glyph and breathes while running.
- Row controls press with the shared button scale; icon-only controls grow to 44px under coarse pointers.
- `prefers-reduced-motion` disables layout and exit tweens and renders every row immediately.

## Color

- Step status lives on the leading tile: `--rx-emerald` done, `--rx-rose` failed, `--rx-sky` running (breathing), muted pending. The status word stays printed in the row and the progress fill tracks completion.
- Row rails echo the same hue (sky running, rose failed) instead of a monochrome ring.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-time-split`](#/docs/agent-time-split) — Agent time split
- [`agent-timing`](#/docs/agent-timing) — Agent timing
