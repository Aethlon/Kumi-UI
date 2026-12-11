import * as React from "react"

import { ScrollSpy } from "@kumi/ui/scroll-spy"

const SECTIONS = [
  { id: "ss-overview", label: "Overview" },
  { id: "ss-install", label: "Install" },
  { id: "ss-usage", label: "Usage" },
  { id: "ss-theming", label: "Theming" },
]

/* Living preview: calm 2.6s autoplay scrolls the panel so the spy tracks
   each section in turn. Pauses on hover/focus, hands over permanently on
   first interaction, static under prefers-reduced-motion, timers cleaned
   up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
    onWheel: () => setHandedOver(true),
  }
}

export default function ScrollSpyDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SECTIONS.length
    const section = SECTIONS[stageRef.current]
    const element = containerRef.current?.querySelector<HTMLElement>(`#${section.id}`)
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    element?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
  })

  return (
    <div {...loop} className="flex w-full max-w-md items-start gap-6">
      <ScrollSpy
        sections={SECTIONS}
        containerRef={containerRef}
        className="shrink-0 pt-1"
      />
      <div
        ref={containerRef}
        className="h-56 min-w-0 flex-1 overscroll-contain overflow-y-auto rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]"
      >
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-2 pb-16">
            <h3 className="pb-2 text-sm font-semibold text-foreground">
              {section.label}
            </h3>
            <p className="text-sm font-normal text-muted-foreground">
              Scroll this panel and the rail tracks the section in view. Click an
              entry to jump straight to it.
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
