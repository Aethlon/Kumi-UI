import * as React from "react"

import { FileIcon } from "@kumi/ui/file-icon"
import { cn } from "@kumi/utils"

const NAMES = ["settings.tsx", "tokens.ts", "server.py", "data.json", "notes.md", "hero.png"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FileIconDemo() {
  const [active, setActive] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % NAMES.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex flex-wrap items-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      {NAMES.map((name, index) => {
        const isActive = index === active
        return (
          <span
            key={name}
            data-active={isActive || undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-1.5 py-1 transition-[transform,box-shadow] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isActive && "shadow-[var(--shadow-surface)] ring-2 ring-ring/50",
            )}
          >
            <FileIcon filename={name} className={cn(isActive && "scale-110")} />
            <span
              className={cn(
                "font-dotmatrix text-xs text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
                isActive && "text-foreground",
              )}
            >
              {name}
            </span>
          </span>
        )
      })}
    </div>
  )
}
