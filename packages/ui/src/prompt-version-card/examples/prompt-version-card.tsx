import * as React from "react"

import {
  PromptVersionCard,
  type PromptVersion,
} from "@kumi/ui/prompt-version-card"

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

const VERSIONS: PromptVersion[] = [
  { version: 5, label: "Stricter citations", score: 0.94, active: true },
  { version: 4, label: "Balanced tone", score: 0.91 },
  { version: 3, label: "Shorter answers", score: 0.88 },
  { version: 2, label: "Baseline", score: 0.85 },
]

export default function PromptVersionCardDemo() {
  const [selected, setSelected] = React.useState<PromptVersion | null>(VERSIONS[0] ?? null)
  const loop = useLivingLoop(() =>
    setSelected((current) => {
      const index = VERSIONS.findIndex((item) => item.version === current?.version)
      return VERSIONS[(index + 1) % VERSIONS.length] ?? null
    }),
  )

  return (
    <div {...loop.loopProps} className="flex flex-col items-center gap-3">
      <PromptVersionCard
        title="Support reply prompt"
        versions={VERSIONS}
        selectedVersion={selected?.version}
        diffSummary="+24 −18 vs previous"
        onSelect={setSelected}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground"
      >
        {selected
          ? `SELECTED v${String(selected.version).replace(/^v/i, "")} · ${selected.label ?? ""}`
          : "SELECT A REVISION TO INSPECT IT"}
      </p>
    </div>
  )
}
