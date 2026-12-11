import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@kumi/ui/collapsible"
import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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

export default function CollapsibleDemo() {
  const [open, setOpen] = React.useState(true)
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-2">
      <Collapsible
        open={open}
        onOpenChange={(next) => {
          loop.handOver()
          setOpen(next)
        }}
      >
        <CollapsibleTrigger render={<Button variant="ghost" />}>
          <ChevronDownIcon
            className={cn(
              "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              open ? "rotate-180" : "rotate-0",
            )}
          />
          Relay details
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mt-3 grid gap-1 rounded-xl bg-muted/40 p-4 font-dotmatrix text-xs text-muted-foreground">
            <p>ID / RELAY-0420</p>
            <p>STATE / ACTIVE</p>
            <p>THROTTLE / 62%</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={cn(
            "mr-2 inline-block size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
            open ? "bg-rx-emerald" : "bg-muted-foreground",
          )}
        />
        STATE / {open ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}
