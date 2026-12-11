import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  FlaskIcon as Flask,
  MinusCircleIcon as MinusCircle,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { testSummaryCardVariants, type TestSummaryCardVariantProps } from "./test-summary-card.variants"

export interface TestSummaryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  title?: string
  /** Number of passed tests. */
  passed: number
  /** Number of failed tests. */
  failed: number
  /** Number of skipped tests. */
  skipped?: number
  /** Human-readable duration label, e.g. "48s". */
  durationLabel?: string
}

function CountRow({
  icon,
  label,
  count,
  toneClass,
}: {
  icon: React.ReactNode
  label: string
  count: number
  toneClass: string
}) {
  return (
    <li className="flex items-center gap-1.5">
      <span className={toneClass}>{icon}</span>
      <span className="text-xs font-normal text-muted-foreground">{label}</span>
      <span className="ml-auto font-dotmatrix text-sm tabular-nums text-foreground">
        {Math.max(0, Math.round(count)).toLocaleString("en-US")}
      </span>
    </li>
  )
}

function TestSummaryCard({
  title = "Test summary",
  passed,
  failed,
  skipped = 0,
  durationLabel,
  variant,
  size,
  className,
  ...props
}: TestSummaryCardProps & TestSummaryCardVariantProps) {
  const safePassed = Math.max(0, Math.round(passed))
  const safeFailed = Math.max(0, Math.round(failed))
  const safeSkipped = Math.max(0, Math.round(skipped))
  const total = safePassed + safeFailed + safeSkipped
  const passRate = total > 0 ? Math.round((safePassed / total) * 100) : 0
  const share = (value: number) => (total > 0 ? `${(value / total) * 100}%` : "0%")
  const state = total === 0 ? "empty" : safeFailed > 0 ? "failing" : "passing"

  // Segments grow from zero once on mount (<=300ms total, staggered 60ms);
  // reduced motion collapses the transition, so the final widths land at once.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  const segmentStyle = (value: number, delayMs: number): React.CSSProperties => ({
    width: mounted ? share(value) : "0%",
    transitionDelay: `${delayMs}ms`,
  })

  return (
    <div
      data-slot="test-summary-card"
      data-state={state}
      className={cn(testSummaryCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Flask size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        {durationLabel ? (
          <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">{durationLabel}</span>
        ) : null}
      </div>

      <div
        role="meter"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={safePassed}
        aria-valuetext={`${safePassed} passed, ${safeFailed} failed, ${safeSkipped} skipped of ${total} tests`}
        className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-muted"
      >
        {safePassed > 0 ? <span aria-hidden className="h-full shrink-0 bg-rx-emerald transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none" style={segmentStyle(safePassed, 0)} /> : null}
        {safeFailed > 0 ? <span aria-hidden className="h-full shrink-0 bg-rx-rose transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none" style={segmentStyle(safeFailed, 60)} /> : null}
        {safeSkipped > 0 ? <span aria-hidden className="h-full shrink-0 bg-muted-foreground/40 transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none" style={segmentStyle(safeSkipped, 120)} /> : null}
      </div>

      <ul className="flex flex-col gap-2">
        <CountRow
          icon={<CheckCircle size={16} weight="light" aria-hidden />}
          label="Passed"
          count={safePassed}
          toneClass="text-rx-emerald"
        />
        <CountRow
          icon={<XCircle size={16} weight="light" aria-hidden />}
          label="Failed"
          count={safeFailed}
          toneClass="text-rx-rose"
        />
        <CountRow
          icon={<MinusCircle size={16} weight="light" aria-hidden />}
          label="Skipped"
          count={safeSkipped}
          toneClass="text-muted-foreground"
        />
      </ul>

      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">
        {safeFailed > 0 ? <span className="text-rx-rose">{safeFailed} FAILING · </span> : null}
        {passRate}% PASS RATE · {total.toLocaleString("en-US")} TOTAL
      </p>
      {total === 0 ? <p className="text-xs font-normal text-muted-foreground">No tests ran yet.</p> : null}
    </div>
  )
}

export { TestSummaryCard }
