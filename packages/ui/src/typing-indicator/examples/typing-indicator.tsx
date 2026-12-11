import * as React from "react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { TypingIndicator } from "@kumi/ui/typing-indicator"

const LABELS = [
  "Planning the change",
  "Reading 3 files",
  "Writing the patch",
  "Running typecheck",
]

/* Living example: the activity label advances on a calm 2.6s loop; hover or
   focus pauses it (dots freeze too), any interaction hands over permanently,
   timers clean up on unmount, and reduced motion pins the first label. */
export default function TypingIndicatorDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const loopActive = !paused && !handedOver && !reduced

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % LABELS.length),
      2600,
    )
    return () => window.clearInterval(timer)
  }, [loopActive])

  return (
    <div
      data-example="typing-indicator"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <div className="flex flex-col gap-3 rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <div className="flex min-h-8 items-center gap-2.5">
          <Avatar size="sm" className="rounded-lg">
            <AvatarFallback className="s02-breathe rounded-lg bg-muted font-dotmatrix text-[0.7rem] text-muted-foreground">
              AM
            </AvatarFallback>
          </Avatar>
          <TypingIndicator
            label={LABELS[index % LABELS.length]}
            paused={paused || handedOver}
            className="min-w-0"
          />
        </div>
        <div className="border-l border-border/40 pl-3.5">
          <TypingIndicator
            label="Agent is typing"
            showLabel={false}
            paused={paused || handedOver}
            className="opacity-70"
          />
        </div>
      </div>
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {LABELS[index % LABELS.length]}
      </p>
    </div>
  )
}
