import * as React from "react"

import { BackToTop } from "@kumi/ui/back-to-top"
import { Button } from "@kumi/ui/button"

const SECTIONS = [
  "Tokens settle before surfaces.",
  "Motion uses eased tweens without spring bounce.",
  "Monochrome carries the hierarchy; teal marks live state.",
  "Touch targets stay generous on compact screens.",
  "Scroll past the fold to reveal the return action.",
  "Clicking resets the scroll position smoothly to zero.",
]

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

export default function BackToTopDemo() {
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const atBottomRef = React.useRef(false)
  const loop = useLivingLoop(() => {
    const el = scrollerRef.current
    if (!el) return
    atBottomRef.current = !atBottomRef.current
    el.scrollTo({
      top: atBottomRef.current ? el.scrollHeight : 0,
      behavior: "smooth",
    })
  })

  function scrollToBottom() {
    loop.handOver()
    const el = scrollerRef.current
    if (!el) return
    atBottomRef.current = true
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }

  return (
    <div {...loop.loopProps} className="relative w-full max-w-md rounded-2xl bg-card/60">
      <div
        ref={scrollerRef}
        className="h-52 overflow-y-auto overscroll-contain px-5 py-4 pr-14"
        tabIndex={0}
        aria-label="Scrollable preview region"
      >
        <div className="flex items-center justify-between gap-3 pb-3">
          <span className="text-micro">Scroll preview</span>
          <Button size="xs" variant="ghost" onClick={scrollToBottom}>
            Jump down
          </Button>
        </div>
        <div className="grid gap-3">
          {SECTIONS.map((line, index) => (
            <p key={index} className="text-sm leading-relaxed text-muted-foreground">
              <span className="mr-2 font-dotmatrix text-xs text-foreground">
                0{index + 1}
              </span>
              {line}
            </p>
          ))}
        </div>
      </div>
      <BackToTop
        target={scrollerRef}
        threshold={36}
        className="absolute right-4 bottom-4 z-10"
      />
    </div>
  )
}
