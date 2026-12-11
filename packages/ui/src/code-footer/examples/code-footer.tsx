import * as React from "react"

import { CodeFooter } from "@kumi/ui/code-footer"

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
  'import { theme } from "@kumi/tokens"',
  "",
  "export const font = \"inter\"",
  "export const radius = 8",
].join("\n")

export default function CodeFooterDemo() {
  const [line, setLine] = React.useState(1)
  const loop = useLivingLoop(() =>
    setLine((value) => (value >= 4 ? 1 : value + 1)),
  )

  return (
    <div {...loop.loopProps} className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
      <pre className="overflow-x-auto overscroll-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground">{CODE}</pre>
      <CodeFooter code={CODE} cursorLine={line} cursorColumn={1} language="TypeScript" encoding="UTF-8" branch="main" />
    </div>
  )
}
