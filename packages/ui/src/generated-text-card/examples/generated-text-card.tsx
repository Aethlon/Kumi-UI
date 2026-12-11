import * as React from "react"

import { GeneratedTextCard } from "@kumi/ui/generated-text-card"
import { useDemoValues } from "@kumi/ui/playground"

const TEXTS = [
  "I consolidated the release notes into a short summary for the team. The changelog now leads with the three changes that affect daily work: faster search, clearer error messages, and a quieter notification tray.",
  "Here is a tighter version: search is faster, errors explain the fix, and notifications stay out of the way until they matter. Everything else moved below the fold where it belongs.",
  "A longer variant with supporting detail: the migration ran cleanly on the staging project, the rollback plan is documented, and the dashboard now matches the numbers finance reported last quarter.",
]

type Values = {
  variant: "default" | "quiet"
  size: "md" | "sm"
  disabled: boolean
}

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
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function GeneratedTextCardDemo() {
  const v = useDemoValues<Values>("generated-text-card")
  const [stage, setStage] = React.useState(0)
  const [status, setStatus] = React.useState("Streaming live release notes — press Regenerate for alternatives")
  const loop = useLivingLoop(() => setStage((value) => value + 1))

  return (
    <div {...loop.loopProps} className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      <div className="grid gap-4 md:grid-cols-2">
        <GeneratedTextCard
          key={stage % TEXTS.length}
          title="Release summary"
          text={TEXTS[stage % TEXTS.length]}
          speed={14}
          chunk={3}
          variant={v.variant}
          size={v.size}
          disabled={v.disabled}
          onCopy={(copied) => {
            loop.handOver()
            setStatus(`Copied ${copied.split(/\s+/).length} words to clipboard`)
          }}
          onRegenerate={() => {
            loop.handOver()
            setStage((value) => value + 1)
            setStatus(`Switched to variant #${(stage % TEXTS.length) + 2 > TEXTS.length ? 1 : (stage % TEXTS.length) + 2}`)
          }}
        />
        <GeneratedTextCard
          variant="quiet"
          size="sm"
          title="Empty draft"
          texts={[]}
          emptyLabel="No draft yet — regenerate becomes available once text arrives."
        />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
