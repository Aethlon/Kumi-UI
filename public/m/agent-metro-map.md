# Agent metro map

Agent lines with stations, shared interchanges and a travelling train per line. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-metro-map
```

## Usage

```tsx
import { AgentMetroMap } from "@kumi/ui/agent-metro-map"

export default function AgentMetroMapDemo() {
  return (
    <AgentMetroMap
      lines={[
        {
          agent: "Atlas",
          stations: [
            { label: "Kickoff", time: "00:00" },
            { label: "Plan", time: "00:04" },
            { label: "Search", time: "00:09" },
            { label: "Review", time: "00:16" },
            { label: "Ship", time: "00:21" },
          ],
        },
        {
          agent: "Scout",
          color: "var(--rx-sky)",
          stations: [
            { label: "Kickoff", time: "00:01" },
            { label: "Read repo", time: "00:06" },
            { label: "Plan", time: "00:11" },
            { label: "Summarise", time: "00:15" },
          ],
        },
        {
    // …
  )
}
```

## API

- `lines` — `AgentMetroLine[]` (`{ agent, color?, stations: { label, time? }[] }`).
- `title` — string header, default `"Agent metro map"`.
- `live` — boolean, default `false`. When true the train keeps travelling; otherwise it runs one eased journey on mount and parks.
- `className` — string. Additional classes merged onto the root element.

## Motion

- On mount the line strokes draw in (`stroke-dashoffset` 1 → 0 over 600ms `--ease-smooth`) and station dots pop in with a 40ms-per-station stagger capped at 280ms. Nothing loops unless `live`.
- The train runs a single 1.6s journey and parks by default; `live` keeps the existing alternate loop for live data. Reduced motion parks it at a fixed representative position with no animation.
- Every entrance carries a reduced-motion collapse; the final map always renders.

## Color

- Line identity uses the telemetry palette (`--brand`, `--rx-sky`, `--rx-violet`, …) on the line, station dots, train and legend swatch; the agent name is printed on each line and in the legend.
- Interchanges switch to a foreground ring with a printed "INTERCHANGE" legend entry.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- Line draw and station stagger play once on mount (≤300ms total); the train only loops when `live`.
- `prefers-reduced-motion` renders the final map instantly with the train parked.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-org-chart`](#/docs/agent-org-chart) — Agent org chart
- [`agent-queue`](#/docs/agent-queue) — Agent queue
