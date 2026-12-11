import * as React from "react"

import { SnippetCard } from "@kumi/ui/snippet-card"

const CODE = [
  "export const easeSnappy = [0.25, 1, 0.5, 1]",
  "export const easeSmooth = [0.22, 1, 0.36, 1]",
  "export const easeExit = [0.55, 0, 1, 0.45]",
].join("\n")

const LONG_CODE = [
  "export const easeSnappy = [0.25, 1, 0.5, 1]",
  "export const easeSmooth = [0.22, 1, 0.36, 1]",
  "export const easeExit = [0.55, 0, 1, 0.45]",
  "export const duration = 250",
  "export const stagger = 60",
  "export const reduced = useReducedMotion()",
].join("\n")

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

export default function SnippetCardDemo() {
  const [inserted, setInserted] = React.useState(0)
  const [expanded, setExpanded] = React.useState(false)
  const loop = useLivingLoop(() => {
    setExpanded((value) => !value)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <SnippetCard
          title="Easing tokens"
          description="The three house curves."
          code={CODE}
          language="ts"
          tags={["motion"]}
          onInsert={() => {
            loop.handOver()
            setInserted((n) => n + 1)
          }}
          onFavoriteChange={() => loop.handOver()}
        />
        <SnippetCard
          title="Motion tokens"
          code={LONG_CODE}
          language="ts"
          tags={["motion", "tokens"]}
          expanded={expanded}
          onExpandedChange={(next) => {
            loop.handOver()
            setExpanded(next)
          }}
        />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        inserted {inserted} time{inserted === 1 ? "" : "s"}
      </p>
    </div>
  )
}
