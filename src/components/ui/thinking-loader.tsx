import * as React from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function ThinkingLoader({
  phases = ["Thinking"],
  intervalMs = 1600,
  showElapsed = true,
  className,
}: {
  phases?: string[]
  intervalMs?: number
  showElapsed?: boolean
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const [elapsed, setElapsed] = React.useState(0)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (reducedMotion || phases.length <= 1 || intervalMs <= 0) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % phases.length)
    }, intervalMs)
    return () => window.clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, phases.length, intervalMs])

  React.useEffect(() => {
    if (reducedMotion || !showElapsed) return
    const timer = window.setInterval(() => {
      setElapsed((current) => current + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [reducedMotion, showElapsed])

  const safeIndex =
    phases.length === 0 || reducedMotion ? 0 : index % phases.length
  const currentPhase = phases[safeIndex] ?? "Thinking"

  return (
    <div
      data-slot="thinking-loader"
      role="status"
      aria-label={currentPhase}
      className={cn(
        "inline-flex flex-col gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-foreground shadow-[var(--shadow-surface)]",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2.5">
        <Spinner className="size-3.5 shrink-0 text-muted-foreground" />
        <span
          key={safeIndex}
          className="s02-pop-in text-sm font-normal whitespace-nowrap text-foreground"
          style={{ animationDuration: "var(--duration-micro)" }}
        >
          {currentPhase}
        </span>
        {showElapsed ? (
          <span
            aria-hidden
            className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
          >
            {formatElapsed(elapsed)}
          </span>
        ) : null}
      </span>
      {phases.length > 1 ? (
        <span className="flex items-center justify-center gap-1" aria-hidden>
          {phases.map((phase, dotIndex) => (
            <span
              key={`${phase}-${dotIndex}`}
              className={cn(
                "size-1 rounded-full transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                dotIndex === safeIndex
                  ? "bg-foreground"
                  : "bg-muted-foreground/35",
              )}
            />
          ))}
        </span>
      ) : null}
    </div>
  )
}

export { ThinkingLoader }
