# Agent time split

Tick breakdown of working, tool, wait, and idle durations. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-time-split
```

## Usage

```tsx
import { AgentTimeSplit } from "@/components/ui/agent-time-split"

export default function AgentTimeSplitDemo() {
  return (
    <AgentTimeSplit
      buckets={[
        { id: "work", label: "Working", seconds: 48, intensity: 1, tone: "sky" },
        { id: "tools", label: "Tool calls", seconds: 32, intensity: 0.72, tone: "violet" },
        { id: "wait", label: "Waiting on you", seconds: 19, intensity: 0.45, tone: "amber" },
        { id: "idle", label: "Idle", seconds: 9, intensity: 0.22, tone: "muted" },
      ]}
    />
  )
}
```

## API

- `buckets` — `{ id, label, seconds, intensity?, tone? }[]` (required). One entry per time category; rendered in the order given.
  - `tone` — `"sky" | "violet" | "amber" | "emerald" | "cyan" | "orange" | "rose" | "muted"`. Optional. When omitted, the canonical category hue is inferred from `id`/`label` (working/thinking → `sky`, tool → `violet`, waiting/blocked → `amber`, idle/paused → `muted`); unknown buckets cycle the semantic palette by position. An explicit `tone` always wins.
  - `intensity` — optional tick opacity (0–1). Defaults to a descending ramp by position.
- `title` — string, default `"Time allocation"`.
- `subtitle` — string. Subtitle under the title.
- `tickCount` — number, default `48`. Tick segments in the strip, apportioned by share.
- `showTelemetry` — boolean, default `true`. Shows the Total / Buckets / Largest (or Focused) strip.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Hue is never alone: every colored tick, bucket dot, legend dot, and the total dot is paired with the printed category name plus its time and share (in the bucket buttons and in the legend row below them).
- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- The tick strip fades in once on mount with a ≤300ms stagger, then holds still. Focusing or hovering a bucket dims the rest and tweens the focused ticks (opacity, `scaleY`, and the switch to the `--brand` focus hue) in 200ms `--ease-snappy`; reduced motion removes the transition.
- Buckets are real buttons: focus mirrors hover, click toggles, and presses dip to `scale(0.99)` with a 44px touch target.
- `prefers-reduced-motion` renders the final strip instantly.

## Color

Each time category owns one semantic telemetry hue, carried only by indicators — ticks, bucket dots, legend dots, and the total readout dot. Body text is never tinted, and every hue is paired with the printed category name, time, and share.

| Category | Tone | Class / token |
| --- | --- | --- |
| Working (thinking, generating, running) | `sky` | `bg-rx-sky` / `--rx-sky` |
| Tool calls | `violet` | `bg-rx-violet` / `--rx-violet` |
| Waiting on you (blocked, pending, approvals) | `amber` | `bg-rx-amber` / `--rx-amber` |
| Idle (paused, resting) | `muted` | `bg-muted-foreground` |
| Any other bucket (`tone` omitted) | cycles by position | `sky` → `violet` → `emerald` → `cyan` → `amber` → `orange` → `rose` |

- Set `tone` explicitly on a bucket to override inference; unknown categories without a `tone` cycle the fallback palette above.
- `--brand` is reserved for the focus/hover state and is never a category hue here: while a bucket is focused, its ticks switch to `bg-brand` at full opacity with a `scaleY(1.08)` lift and every other tick dims to 0.14. The focused bucket's dot, its legend dot, and the total readout dot keep the category hue, so the reading never loses which category is selected.
- The total readout dot in the header takes the hue of the largest bucket (or the focused bucket while one is focused) and is always printed next to the total time.
- The legend row under the bucket grid repeats dot + label + time + share for every bucket, so the mapping is readable without hovering or focusing anything.
- Tick opacity still follows `intensity` (or the positional ramp), so share reads through both segment count and shade within each category hue.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-timing`](#/docs/agent-timing) — Agent timing
- [`approval-gates`](#/docs/approval-gates) — Approval gates
