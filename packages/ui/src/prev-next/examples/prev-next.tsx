import * as React from "react"

import { PrevNext } from "@kumi/ui/prev-next"

const pages = [
  { title: "Overview", body: "How the workspace is wired together." },
  { title: "Telemetry", body: "Streaming values from active relay channels." },
  { title: "Sessions", body: "Replay a session end to end." },
]

/* Living preview: calm 2.6s autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, static under
   prefers-reduced-motion, timers cleaned up on unmount. */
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
  }
}

export default function PrevNextExample() {
  const [index, setIndex] = React.useState(0)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % pages.length
    setIndex(stageRef.current)
  })
  const page = pages[index]

  return (
    <div {...loop} className="flex w-full max-w-lg flex-col gap-5">
      <div
        key={index}
        className="s02-list-in rounded-lg border border-border/35 bg-card px-3.5 py-3"
      >
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-foreground">{page.title}</h3>
        <p className="mt-1 text-sm font-normal text-muted-foreground">{page.body}</p>
      </div>
      <PrevNext
        prev={{
          label: index > 0 ? pages[index - 1].title : "Previous",
          disabled: index === 0,
        }}
        next={{
          label: index < pages.length - 1 ? pages[index + 1].title : "Next",
          disabled: index === pages.length - 1,
        }}
        onPrev={() => {
          stageRef.current = Math.max(0, index - 1)
          setIndex(stageRef.current)
        }}
        onNext={() => {
          stageRef.current = Math.min(pages.length - 1, index + 1)
          setIndex(stageRef.current)
        }}
      />
    </div>
  )
}

export { PrevNextExample }
