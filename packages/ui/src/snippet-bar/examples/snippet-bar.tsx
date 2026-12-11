import * as React from "react"

import { SnippetBar } from "@kumi/ui/snippet-bar"
import { Button } from "@kumi/ui/button"

const SNIPPETS = [
  { title: "Ease token", code: "export const easeSnappy = [0.25, 1, 0.5, 1]", language: "ts" },
  { title: "Duration token", code: "export const durationMs = 250", language: "ts" },
  { title: "Radius token", code: "export const radius = '0.5rem'", language: "ts" },
] as const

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

export default function SnippetBarDemo() {
  const [index, setIndex] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const [inserted, setInserted] = React.useState(0)
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % SNIPPETS.length)
    setDismissed(false)
  })
  const snippet = SNIPPETS[index % SNIPPETS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <SnippetBar
        title={snippet.title}
        code={snippet.code}
        language={snippet.language}
        dismissed={dismissed}
        onDismiss={() => {
          loop.handOver()
          setDismissed(true)
        }}
        onInsert={() => {
          loop.handOver()
          setInserted((n) => n + 1)
        }}
      />
      {dismissed ? (
        <Button size="sm" variant="secondary" className="w-fit" onClick={() => setDismissed(false)}>
          Undo dismiss
        </Button>
      ) : null}
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        inserted {inserted} time{inserted === 1 ? "" : "s"}
      </p>
    </div>
  )
}
