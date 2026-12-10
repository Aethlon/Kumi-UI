import * as React from "react"

import { WorkerPanel } from "@kumi/ui/worker-panel"

/* Living example: toggles pause/resume every 2.6s, pauses on hover/focus,
   hands over on interaction, and parks under prefers-reduced-motion. */
function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const advanceRef = React.useRef(advance)

  React.useEffect(() => {
    advanceRef.current = advance
  })

  React.useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export default function WorkerPanelExample() {
  const [paused, setPaused] = React.useState(false)
  const [viewed, setViewed] = React.useState("")
  const loop = useLivingLoop(() => setPaused((value) => !value))

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...loop.bind}>
      <WorkerPanel
        worker={{
          name: "Builder",
          role: "Implementation · settings surface",
          status: "running",
          task: {
            title: "Wire the theme toggles",
            detail: "settings.tsx · 2 files",
            progress: 62,
            elapsed: "03:12",
          },
          metrics: [
            { label: "Elapsed", value: "03:12" },
            { label: "Steps", value: "3 / 5" },
            { label: "Tool calls", value: 14 },
            { label: "Cost", value: "$0.42" },
          ],
          capabilities: ["TypeScript", "Vitest", "Tailwind"],
        }}
        paused={paused}
        onPausedChange={setPaused}
        onViewTask={(task) => setViewed(task.title)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {viewed ? `Viewing · ${viewed}` : paused ? "Builder · paused" : "Builder · running"}
      </p>
    </div>
  )
}
