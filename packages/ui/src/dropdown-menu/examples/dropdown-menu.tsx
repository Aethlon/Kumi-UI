import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@kumi/ui/dropdown-menu"
import { MoreHorizontalIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type DropdownMenuValues = {
  align: "start" | "center" | "end"
  side: "bottom" | "top" | "right" | "left"
}

const READY_STEPS = ["READY", "DEPLOY QUEUED", "TELEMETRY READY"] as const

/* Living preview: a calm autoplay that cycles the readiness readout beside the
   menu (the menu itself stays user-opened, so playground align/side controls
   below the stage keep working). It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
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

export default function DropdownMenuDemo() {
  const v = useDemoValues<DropdownMenuValues>("dropdown-menu")
  const [step, setStep] = React.useState(0)
  const [last, setLast] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setStep((value) => (value + 1) % READY_STEPS.length))

  return (
    <div {...loop} className="grid gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          <MoreHorizontalIcon />
          Actions
        </DropdownMenuTrigger>
        <DropdownMenuContent align={v.align} side={v.side}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>RELAY-0420</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setLast("Deploy")}>
              Deploy
              <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLast("Inspect telemetry")}>
              Inspect telemetry
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setLast("Delete relay")}>
            Delete relay
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {last ? `LAST ACTION / ${last.toUpperCase()}` : `${READY_STEPS[step]} / OPEN ACTIONS`}
      </p>
    </div>
  )
}
