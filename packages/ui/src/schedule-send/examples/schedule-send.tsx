import * as React from "react"

import { ScheduleSend, type SchedulePresetId } from "@kumi/ui/schedule-send"

/* Living preview: opens and dismisses the real popover on a calm cadence so the
   staged menu enter/exit is visible. It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. Focus inside the portaled popup does not pause it. */
export function ScheduleSendExample() {
  const [when, setWhen] = React.useState<Date | null>(null)
  const [preset, setPreset] = React.useState<SchedulePresetId>("now")
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => {
      rootRef.current?.querySelector<HTMLElement>('[data-slot="popover-trigger"]')?.click()
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion])

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on"}
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(event) => {
        if (rootRef.current?.contains(event.target as Node)) setPaused(true)
      }}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
    >
      <div ref={rootRef} className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-normal text-muted-foreground">Send</span>
        <ScheduleSend
          value={when}
          onChange={(date, nextPreset) => {
            setWhen(date)
            setPreset(nextPreset)
          }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground">preset={preset}</span>
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        {when
          ? `Queued for ${when.toLocaleString("en-US")}.`
          : "Will send as soon as you hit Send."}
      </p>
    </div>
  )
}

export default ScheduleSendExample
