import * as React from "react"

import { ExpandAll } from "@kumi/ui/expand-all"

const GROUPS = [
  { name: "Platform", items: ["API", "Worker"] },
  { name: "Design", items: ["Tokens", "Icons"] },
]

const STAGES: string[][] = [["Platform"], ["Platform", "Design"], []]

/* Living preview: a calm autoplay that cycles how many groups are expanded, so
   the staged grid-rows reveal plays in both directions. It pauses on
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
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ExpandAllExample() {
  const [open, setOpen] = React.useState<string[]>(["Platform"])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setOpen(STAGES[stageRef.current]!)
  })

  function expandAll() {
    setOpen(GROUPS.map((group) => group.name))
  }

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ExpandAll onExpand={expandAll} expandedCount={open.length} totalCount={GROUPS.length} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          OPEN · {open.length}/{GROUPS.length}
        </span>
      </div>
      <div className="grid min-w-0 gap-1">
        {GROUPS.map((group) => {
          const isOpen = open.includes(group.name)
          return (
            <div
              key={group.name}
              className="rounded-lg border border-border/35 bg-card px-3 py-1 text-sm font-normal text-foreground"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setOpen((prev) =>
                    prev.includes(group.name)
                      ? prev.filter((name) => name !== group.name)
                      : [...prev, group.name],
                  )
                }
                className="flex min-h-11 w-full items-center rounded-md px-1 text-left transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                {group.name}
              </button>
              <div
                data-slot="expand-all-group-reveal"
                data-open={isOpen || undefined}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className="grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="min-h-0 overflow-hidden">
                  <ul className="mt-1 grid gap-0.5 pb-2 pl-4 text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
