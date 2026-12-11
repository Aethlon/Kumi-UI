import * as React from "react"

import { UiBlockRenderer, type UiBlock } from "@kumi/ui/ui-block-renderer"

const IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='320'%3E%3Crect width='640' height='320' fill='%231a1a1d'/%3E%3Crect x='80' y='190' width='90' height='70' rx='10' fill='%232dd4bf'/%3E%3Crect x='200' y='150' width='90' height='110' rx='10' fill='%23e8e8e8'/%3E%3Crect x='320' y='110' width='90' height='150' rx='10' fill='%23888'/%3E%3Crect x='440' y='70' width='90' height='190' rx='10' fill='%23e8e8e8'/%3E%3C/svg%3E"

type Scenario = { label: string; blocks: UiBlock[] }

const SCENARIOS: Scenario[] = [
  {
    label: "Launch readiness",
    blocks: [
      { type: "heading", text: "Q3 launch readiness" },
      {
        type: "paragraph",
        text: "The readiness sweep finished across all relay channels. Two checks are still warming up, and the rest are green for release.",
      },
      { type: "stat", label: "Release confidence", value: "86%" },
      {
        type: "image",
        src: IMAGE,
        alt: "Bar chart of rollout coverage rising across four relay channels",
        caption: "Rollout coverage by channel",
      },
      {
        type: "list",
        items: [
          "Mirror failover verified on channel three",
          "Checksum quarantine cleared after backfill",
          "Operator runbook drafted for the freeze window",
        ],
      },
      { type: "button", label: "Open launch plan", variant: "default" },
    ],
  },
  {
    label: "Rollout momentum",
    blocks: [
      { type: "heading", text: "Rollout momentum" },
      {
        type: "paragraph",
        text: "Channels four and five cleared their soak windows early. The remaining traffic shifts after tonight's freeze lifts.",
      },
      { type: "stat", label: "Traffic shifted", value: "64%" },
      {
        type: "list",
        items: [
          "Channel four soak window passed",
          "Freeze lifts at 22:00 tonight",
          "Rollback drills scheduled for Friday",
        ],
      },
      { type: "button", label: "View rollout plan", variant: "secondary" },
    ],
  },
  {
    label: "Freeze window",
    blocks: [
      { type: "heading", text: "Freeze window holds" },
      {
        type: "paragraph",
        text: "No deploys during the freeze. Monitoring stays on the new interval while the backlog drains.",
      },
      { type: "stat", label: "Errors held", value: "0" },
      {
        type: "list",
        items: [
          "Heartbeat interval steady at 45s",
          "Backlog draining on schedule",
          "On-call acknowledged the freeze",
        ],
      },
      { type: "button", label: "Open freeze checklist", variant: "outline" },
    ],
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function UiBlockRendererDemo() {
  const [index, setIndex] = React.useState(0)
  const [pressed, setPressed] = React.useState<string | null>(null)
  const loop = useLivingLoop(() =>
    setIndex((current) => (current + 1) % SCENARIOS.length),
  )
  const scenario = SCENARIOS[index % SCENARIOS.length]
  const blocks = React.useMemo(
    () =>
      (scenario?.blocks ?? []).map((block) =>
        block.type === "button"
          ? {
              ...block,
              onClick: () => setPressed(block.label),
            }
          : block,
      ),
    [scenario],
  )

  return (
    <div {...loop.loopProps} className="flex w-full flex-col gap-3">
      <UiBlockRenderer key={scenario?.label} blocks={blocks} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase tabular-nums"
      >
        {pressed ? `PRESSED / ${pressed}` : `SCENARIO / ${scenario?.label ?? ""}`}
      </p>
    </div>
  )
}
