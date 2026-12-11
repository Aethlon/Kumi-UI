import * as React from "react"

import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@kumi/ui/bubble"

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

const SEQUENCE = [
  { id: 1, variant: "secondary" as const, align: "start" as const, text: "Relay 0420 is online." },
  { id: 2, variant: "default" as const, align: "end" as const, text: "Mirror it to the archive." },
  { id: 3, variant: "muted" as const, align: "start" as const, text: "Queued for the next run." },
  { id: 4, variant: "outline" as const, align: "start" as const, text: "Awaiting operator approval." },
]

/* Deterministic 5-step cycle: bubbles stream in one per step, then the
   reaction lands on the last bubble, then the cycle restarts. */
const STEPS = [
  { shown: 1, reacted: false },
  { shown: 2, reacted: false },
  { shown: 3, reacted: false },
  { shown: 4, reacted: false },
  { shown: 4, reacted: true },
] as const

export default function BubbleDemo() {
  /* Under reduced motion the loop never runs, so start from the full static
     state (every bubble plus the reaction). */
  const reducedStart =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const [shown, setShown] = React.useState(reducedStart ? 4 : 1)
  const [reacted, setReacted] = React.useState(reducedStart)
  const indexRef = React.useRef(reducedStart ? 4 : 0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STEPS.length
    const step = STEPS[indexRef.current]
    setShown(step.shown)
    setReacted(step.reacted)
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <BubbleGroup className="max-w-full">
        {SEQUENCE.slice(0, shown).map((item) => (
          <Bubble
            key={item.id}
            variant={item.variant}
            align={item.align}
            className="max-w-[85%]"
          >
            <BubbleContent>{item.text}</BubbleContent>
            {item.id === 4 && reacted ? (
              <BubbleReactions className="gap-0.5">
                <button
                  type="button"
                  aria-label="Remove check reaction"
                  aria-pressed
                  onClick={() => {
                    loop.handOver()
                    setReacted(false)
                  }}
                  className="inline-flex items-center gap-1 rounded-full px-1.5 text-xs text-brand"
                >
                  <span aria-hidden>✓</span>
                  <span className="font-dotmatrix text-[0.65rem]">1</span>
                </button>
              </BubbleReactions>
            ) : null}
          </Bubble>
        ))}
      </BubbleGroup>
      <div className="flex items-center justify-between gap-3 px-1">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {shown}/4 bubbles
        </span>
      </div>
    </div>
  )
}
