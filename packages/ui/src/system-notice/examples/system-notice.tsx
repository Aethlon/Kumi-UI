import * as React from "react"

import { InfoIcon } from "@kumi/icons"
import { SystemNotice } from "@kumi/ui/system-notice"

const NOTICES = ["Today", "Conversation encrypted", "Maya joined the thread"] as const

/* Living preview: the centred notice advances on a calm 2.6s loop. It pauses
   on hover or focus, hands over permanently on the first interaction, and
   stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SystemNoticeDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setIndex((current) => (current + 1) % NOTICES.length)
  })
  const notice = NOTICES[index] ?? "Today"

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-col gap-4">
      <SystemNotice icon={index === 1 ? <InfoIcon size={14} /> : undefined}>
        {notice}
      </SystemNotice>
      <p className="text-sm font-normal text-muted-foreground">
        Jonas joined the thread and shared the release checklist.
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        Priya: build is green, shipping after lunch.
      </p>
      <p
        role="status"
        className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
      >
        notice {String(index + 1).padStart(2, "0")} / {String(NOTICES.length).padStart(2, "0")}
      </p>
    </div>
  )
}
