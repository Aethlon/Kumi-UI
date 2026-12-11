import * as React from "react"
import { ArrowDownRightIcon as ArrowDownRight, ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"
import { cn } from "@kumi/utils"

function StatCard({
  label,
  value,
  delta,
  trend = "up",
  points = [],
  href,
  className,
}: {
  label: string
  value: string
  delta?: string
  trend?: "up" | "down"
  points?: number[]
  href?: string
  className?: string
}) {
  const max = Math.max(1, ...points)
  /* Bars grow from zero once on mount (stagger capped at 210ms); later point
     changes tween their height. Reduced motion renders the final heights. */
  const [reducedOnMount] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [entered, setEntered] = React.useState(reducedOnMount)
  const [settled, setSettled] = React.useState(reducedOnMount)
  React.useEffect(() => {
    if (entered) return
    const frame = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [entered])
  /* Clear the entrance stagger once it finishes so later point changes
     tween immediately instead of replaying the mount delay. */
  React.useEffect(() => {
    if (!entered || settled) return
    const timer = window.setTimeout(() => setSettled(true), 540)
    return () => window.clearTimeout(timer)
  }, [entered, settled])
  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-micro">{label}</p>
        {delta ? (
          <span
            data-trend={trend}
            className="inline-flex items-center gap-0.5 rounded-md bg-muted/60 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            {trend === "up" ? (
              <ArrowUpRight size={11} weight="light" aria-hidden />
            ) : (
              <ArrowDownRight size={11} weight="light" aria-hidden />
            )}
            {delta}
          </span>
        ) : null}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="font-dotmatrix text-2xl text-foreground tabular-nums">{value}</p>
        {points.length > 0 ? (
          <div className="flex h-7 w-20 items-end gap-0.5" aria-hidden>
            {points.map((pt, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-[1px] bg-foreground transition-[height,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{
                  height: entered ? `${Math.max(12, (pt / max) * 100)}%` : "4%",
                  opacity: idx === points.length - 1 ? 1 : 0.4,
                  transitionDelay: entered && !settled ? `${Math.min(idx * 30, 210)}ms` : undefined,
                }}
              />
            ))}
          </div>
        ) : null}
      </div>
    </>
  )

  const cls = cn(
    "flex w-full max-w-xs flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-[transform,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
    href &&
      "hover:-translate-y-0.5 hover:bg-accent/40 active:scale-[0.98] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
    className,
  )

  if (href) {
    return (
      <a data-slot="stat-card" href={href} className={cls}>
        {content}
      </a>
    )
  }

  return (
    <div data-slot="stat-card" className={cls}>
      {content}
    </div>
  )
}

export { StatCard }
