import * as React from "react"
import {
  NotePencilIcon as NotePencil,
  PlayIcon as Play,
  UploadSimpleIcon as UploadSimple,
} from "@kumi/icons"

import { FloatingActionButton } from "@kumi/ui/floating-action-button"

/* Living preview: a calm autoplay that fans the action stack open and closed.
   It pauses on hover/focus (where the FAB's own hover reveal also applies),
   hands over permanently on the first user interaction, and stays static
   under prefers-reduced-motion. */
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

export default function FloatingActionButtonDemo() {
  const [open, setOpen] = React.useState(false)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop} className="relative h-72 w-full">
      <p className="max-w-xs text-sm font-normal text-muted-foreground">
        The button lives in the corner of the surface. Activate it — or
        hover — to fan out the actions for a new run.
      </p>
      <p aria-live="polite" className="pt-3 font-dotmatrix text-xs text-muted-foreground">
        STATE / {open ? "OPEN" : "CLOSED"} · LAST / {last.toUpperCase()}
      </p>
      <FloatingActionButton
        label="Create"
        open={open}
        onOpenChange={setOpen}
        className="absolute right-2 bottom-2"
        actions={[
          {
            id: "new-run",
            label: "New run",
            icon: <Play size={18} weight="light" />,
            onClick: () => setLast("New run"),
          },
          {
            id: "attach",
            label: "Attach brief",
            icon: <UploadSimple size={18} weight="light" />,
            onClick: () => setLast("Attach brief"),
          },
          {
            id: "note",
            label: "Quick note",
            icon: <NotePencil size={18} weight="light" />,
            onClick: () => setLast("Quick note"),
          },
        ]}
      />
    </div>
  )
}
