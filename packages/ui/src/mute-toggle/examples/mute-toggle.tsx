import * as React from "react"

import { MuteToggle, type MuteDuration } from "@kumi/ui/mute-toggle"

/* Living preview: cycle mute state and duration on a calm 2.6s beat, pause on
   hover/focus, hand over permanently on first interaction, static under
   prefers-reduced-motion. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

const SEQUENCE: Array<{ muted: boolean; duration: MuteDuration }> = [
  { muted: false, duration: "1h" },
  { muted: true, duration: "1h" },
  { muted: true, duration: "8h" },
  { muted: true, duration: "24h" },
]

export default function MuteToggleExample() {
  const [muted, setMuted] = React.useState(false)
  const [duration, setDuration] = React.useState<MuteDuration>("1h")
  const loop = useLivingLoop(() => {
    const index = SEQUENCE.findIndex((entry) => entry.muted === muted && entry.duration === duration)
    const next = SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]!
    setMuted(next.muted)
    setDuration(next.duration)
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col items-start gap-4">
      <MuteToggle
        label="Design crit"
        muted={muted}
        onMutedChange={setMuted}
        duration={duration}
        onDurationChange={setDuration}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {muted ? `Muted for ${duration}` : "Not muted"}
      </p>
    </div>
  )
}
