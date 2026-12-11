import * as React from "react"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@kumi/ui/context-menu"

const READY_STEPS = ["RIGHT-CLICK THE SURFACE", "OR PRESS SHIFT+F10 WHEN FOCUSED", "MENU READY — ARROWS + ENTER"] as const

/* Living preview: a calm autoplay that cycles the readiness readout for the
   menu's two open paths. It pauses on hover/focus, hands over permanently on
   the first user interaction, and stays static under prefers-reduced-motion. */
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

export default function ContextMenuDemo() {
  const [step, setStep] = React.useState(0)
  const [last, setLast] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setStep((value) => (value + 1) % READY_STEPS.length))

  return (
    <div {...loop} className="grid w-full gap-3">
      <ContextMenu>
        <ContextMenuTrigger
          tabIndex={0}
          className="flex min-h-32 w-full flex-col items-center justify-center gap-1 rounded-xl bg-muted/40 px-3 text-center font-normal text-sm text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span>Right-click this surface</span>
          <span className="font-dotmatrix text-xs">OR FOCUS + SHIFT+F10</span>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => setLast("Deploy relay")}>Deploy relay</ContextMenuItem>
          <ContextMenuItem onClick={() => setLast("Inspect telemetry")}>
            Inspect telemetry
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onClick={() => setLast("Delete relay")}>
            Delete relay
            <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {last ? `LAST ACTION / ${last.toUpperCase()}` : `READY / ${READY_STEPS[step]}`}
      </p>
    </div>
  )
}
