import * as React from "react"

import { UserMenu } from "@kumi/ui/user-menu"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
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
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
    onKeyDownCapture: () => setHandedOver(true),
  }
}

export default function UserMenuDemo() {
  const [last, setLast] = React.useState("none")
  const [open, setOpen] = React.useState(false)
  const openRef = React.useRef(false)
  const loop = useLivingLoop(() => {
    openRef.current = !openRef.current
    setOpen(openRef.current)
  })

  return (
    <div {...loop} className="flex flex-col gap-3">
      <UserMenu
        user={{ name: "Ada Lovelace", email: "ada@example.com", role: "Admin" }}
        open={open}
        onOpenChange={(next) => {
          openRef.current = next
          setOpen(next)
        }}
        onSelect={(id) => setLast(id)}
        onSignOut={() => setLast("sign-out")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · MENU / {open ? "OPEN" : "CLOSED"}
      </p>
    </div>
  )
}
