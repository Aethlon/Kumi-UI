import { useEffect, useRef, useState } from "react"

import { Label } from "@kumi/ui/label"
import { Switch } from "@kumi/ui/switch"
import { useDemoValues } from "@kumi/ui/playground"
import { cn } from "@kumi/utils"

type SwitchValues = { checked: boolean; size: "default" | "sm" }

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const stepRef = useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SwitchDemo() {
  const v = useDemoValues<SwitchValues>("switch")
  const [checked, setChecked] = useState(v.checked)
  const loop = useLivingLoop(() => setChecked((current) => !current))

  useEffect(() => {
    setChecked(v.checked)
  }, [v.checked])

  return (
    <div {...loop} className="flex flex-wrap items-center gap-3">
      <Switch
        id="demo-switch"
        size={v.size}
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      <Label htmlFor="demo-switch" className="font-normal">
        Mirror mode
      </Label>
      <span
        aria-hidden
        className={cn(
          "size-2 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          checked ? "bg-rx-emerald" : "bg-muted-foreground",
        )}
      />
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {checked ? "ON" : "OFF"}
      </span>
    </div>
  )
}
