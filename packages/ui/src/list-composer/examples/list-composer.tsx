import * as React from "react"

import { ListComposer } from "@kumi/ui/list-composer"

/* Living example: the editor steps through list shapes until the user
   interacts. Pauses on hover/focus, hands over permanently on first press,
   static under prefers-reduced-motion. */
const FRAMES = [
  { kind: "bullet" as const, items: ["First point", "Second point"] },
  { kind: "bullet" as const, items: ["Plan", "Build", "Ship"] },
  { kind: "numbered" as const, items: ["Scope", "Draft", "Review"] },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function ListComposerExample() {
  const [text, setText] = React.useState("Launch checklist\n")
  const [frame, setFrame] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => setFrame((current) => current + 1), 2700)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const shape = FRAMES[frame % FRAMES.length]

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ListComposer
        key={`${shape.kind}-${shape.items.length}`}
        label="Build a list"
        value={text}
        onValueChange={setText}
        defaultKind={shape.kind}
        defaultItems={shape.items}
      />
      <ListComposer label="Numbered, disabled" defaultKind="numbered" disabled />
    </div>
  )
}

export default ListComposerExample
