import * as React from "react"

import { CodeDiffView } from "@kumi/ui/code-diff-view"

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

const CODE = [
  "@@ -1,5 +1,6 @@ theme",
  ' import { theme } from "@kumi/tokens"',
  "",
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
  " export const radius = 8",
  " export const surface = \"obsidian\"",
].join("\n")

export default function CodeDiffViewDemo() {
  const [mode, setMode] = React.useState<"all" | "changes">("all")
  const loop = useLivingLoop(() =>
    setMode((value) => (value === "all" ? "changes" : "all")),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <CodeDiffView filename="src/theme.ts" code={CODE} mode={mode} onModeChange={setMode} />
    </div>
  )
}
