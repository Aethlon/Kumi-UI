import * as React from "react"
import { Artifact } from "@kumi/ui/artifact"
import { Button } from "@kumi/ui/button"

/* Living preview: a calm autoplay of the artifact revision. It pauses on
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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES = [
  {
    version: "V3",
    body: "Consolidated the settings panels into a single shell using the existing Field and SegmentedControl primitives.",
    footer: "REVISION 3/3 · GENERATED 08:41:52",
  },
  {
    version: "V2",
    body: "Split the settings panels by section and kept the Field and SegmentedControl primitives.",
    footer: "REVISION 2/3 · GENERATED 08:40:17",
  },
  {
    version: "V1",
    body: "First draft of the settings shell with Field primitives only.",
    footer: "REVISION 1/3 · GENERATED 08:38:03",
  },
] as const

export default function ArtifactDemo() {
  const [stage, setStage] = React.useState(0)
  const [applied, setApplied] = React.useState("none")
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <Artifact
        title="settings.tsx"
        version={current.version}
        actions={
          <Button
            size="sm"
            variant="secondary"
            className="min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50"
            onClick={() => setApplied(current.version)}
          >
            Apply
          </Button>
        }
        footer={current.footer}
      >
        <p className="text-sm font-normal text-muted-foreground">{current.body}</p>
      </Artifact>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {current.version} · APPLIED {applied === "none" ? "NONE" : applied}
      </p>
    </div>
  )
}
