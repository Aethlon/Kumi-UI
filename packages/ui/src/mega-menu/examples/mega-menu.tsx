import * as React from "react"

import { MegaMenu } from "@kumi/ui/mega-menu"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function MegaMenuDemo() {
  const [open, setOpen] = React.useState(false)
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop} className="flex w-full flex-col items-start gap-3 pb-64">
      <MegaMenu
        label="Platform"
        open={open}
        onOpenChange={setOpen}
        groups={[
          {
            heading: "Platform",
            links: [
              { label: "Relays", description: "Live fleet and health" },
              { label: "Runs", description: "Agent executions in flight" },
              { label: "Usage", description: "Tokens and spend by workspace" },
            ],
          },
          {
            heading: "Intelligence",
            links: [
              { label: "Memory", description: "Stored context, searchable" },
              { label: "Evals", description: "Scores against golden sets" },
              { label: "Guardrails", description: "Filters before and after" },
            ],
          },
          {
            heading: "Company",
            links: [
              { label: "About", description: "What Kumi is building" },
              { label: "Changelog", description: "Recent releases to the grid" },
              { label: "Careers", description: "Open roles on the team" },
            ],
          },
        ]}
        promo={{
          text: "New — scheduled runs now execute while you sleep.",
          ctaLabel: "See what's new",
        }}
      />
      <p className="text-sm font-normal text-muted-foreground">
        Hover the trigger to open; the panel stays put while you move into
        it. Click also toggles, and Escape closes.
      </p>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        PANEL / {open ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}
