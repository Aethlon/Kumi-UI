import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { Button } from "../button/button"
import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

function formatValue(value: number) {
  return value.toLocaleString(undefined, { maximumFractionDigits: 1 })
}

function ChartWidget({
  title,
  data,
  intervalMs = 2000,
  maxPoints = 24,
  className,
}: {
  title: string
  data: number[]
  intervalMs?: number
  maxPoints?: number
  className?: string
}) {
  const [points, setPoints] = React.useState<number[]>(() =>
    data.slice(-maxPoints),
  )
  const [paused, setPaused] = React.useState(false)
  const [reduceMotion, setReduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(query.matches)
    function onChange(event: MediaQueryListEvent) {
      setReduceMotion(event.matches)
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  /* Follow a changed series instead of freezing the mount-time snapshot. */
  React.useEffect(() => {
    setPoints(data.slice(-maxPoints))
  }, [data, maxPoints])

  React.useEffect(() => {
    if (paused || reduceMotion || intervalMs <= 0) return
    const id = window.setInterval(() => {
      setPoints((current) => {
        const last = current[current.length - 1] ?? 0
        const step = Math.max(1, Math.abs(last) * 0.08)
        /* Deterministic wave from the tick count (no randomness): the same
           seed series always walks the same path, so reduced-motion and
           test renders are reproducible. */
        const wave = Math.sin(current.length * 1.7) * 0.8 + Math.cos(current.length * 0.6) * 0.2
        const next = Math.max(0, last + wave * step)
        return [...current, Math.round(next * 10) / 10].slice(-maxPoints)
      })
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [paused, reduceMotion, intervalMs, maxPoints])

  const current = points[points.length - 1] ?? 0
  const first = points[0] ?? current
  const delta = first === 0 ? 0 : ((current - first) / first) * 100
  const deltaLabel = `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}%`
  const live = !paused && !reduceMotion

  return (
    <section
      data-slot="chart-widget"
      aria-label={title}
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </h3>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          disabled={reduceMotion}
          aria-label={paused ? "Play updates" : "Pause updates"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
        >
          {paused ? (
            <Play size={16} weight="light" />
          ) : (
            <Pause size={16} weight="light" />
          )}
        </Button>
      </div>
      <div className="flex items-baseline gap-2.5">
        <span
          key={current}
          className="s02-reveal font-dotmatrix text-2xl text-foreground"
          style={{ animationDuration: "200ms" }}
        >
          {formatValue(current)}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-dotmatrix text-xs",
            delta >= 0 ? "text-foreground" : "text-muted-foreground",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              delta >= 0 ? "bg-rx-emerald" : "bg-rx-rose",
            )}
          />
          {deltaLabel}
        </span>
      </div>
      <Sparkline data={points} label={title} />
      <p className="flex items-center gap-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {live ? (
          <span
            aria-hidden
            className="size-1.5 rounded-full bg-brand s02-breathe"
          />
        ) : null}
        {live ? "LIVE" : "PAUSED"}
      </p>
    </section>
  )
}

export { ChartWidget }
