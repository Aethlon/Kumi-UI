import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  MinusIcon as Minus,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { testResultsCardVariants, type TestResultsCardVariantProps } from "./test-results-card.variants"
import type {
  TestResultsCardFilter,
  TestResultsCardProps,
  TestResultsCardTest,
  TestResultsCardTestState,
} from "./test-results-card.types"

const FILTERS: { id: TestResultsCardFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pass", label: "Passed" },
  { id: "fail", label: "Failed" },
  { id: "skip", label: "Skipped" },
]

/* Keyed counters remount on change so the delta settles in with a 240ms eased
   tween; reduced motion renders the final value without the animation. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function StateIcon({ state }: { state: TestResultsCardTestState }) {
  const label = state === "pass" ? "Passed" : state === "fail" ? "Failed" : "Skipped"
  if (state === "pass") {
    return (
      <span
        role="img"
        aria-label={label}
        className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-emerald/15 transition-colors duration-200 motion-reduce:transition-none"
      >
        <CheckCircle size={16} weight="light" aria-hidden />
      </span>
    )
  }
  if (state === "fail") {
    return (
      <span
        role="img"
        aria-label={label}
        className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-rose/15 transition-colors duration-200 motion-reduce:transition-none"
      >
        <XCircle size={16} weight="light" aria-hidden />
      </span>
    )
  }
  return (
    <span
      role="img"
      aria-label={label}
      className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground transition-colors duration-200 motion-reduce:transition-none"
    >
      <Minus size={16} weight="light" aria-hidden />
    </span>
  )
}

function TestResultsCard({
  tests,
  title = "Test results",
  filterable = true,
  variant,
  density,
  className,
  ...props
}: TestResultsCardProps & TestResultsCardVariantProps) {
  const [filter, setFilter] = React.useState<TestResultsCardFilter>("all")
  const counts: Record<TestResultsCardTestState, number> = {
    pass: tests.filter((t) => t.state === "pass").length,
    fail: tests.filter((t) => t.state === "fail").length,
    skip: tests.filter((t) => t.state === "skip").length,
  }
  const visible = filterable ? tests.filter((t) => filter === "all" || t.state === filter) : tests
  const summary = `${counts.pass}p · ${counts.fail}f · ${counts.skip}s`

  return (
    <div
      data-slot="test-results-card"
      data-filter={filter}
      className={cn(testResultsCardVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        <span
          className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          <span key={summary} className={ROLL}>
            {summary}
          </span>
        </span>
      </div>

      {filterable && tests.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter test results">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "min-h-11 rounded-lg px-2.5 py-1 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] sm:min-h-6",
                filter === f.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/70 text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none mt-3 text-sm font-normal text-muted-foreground">
          {tests.length === 0 ? "No test results yet." : "No tests match this filter."}
        </p>
      ) : (
        <ul
          key={filter}
          className="s02-list-in mt-3 flex max-h-80 flex-col divide-y divide-border/35 overflow-y-auto overscroll-contain"
          aria-label={title}
        >
          {visible.map((test: TestResultsCardTest) => (
            <li
              key={test.id}
              data-state={test.state}
              className="flex min-w-0 items-start gap-2.5 rounded-md py-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/35"
            >
              <StateIcon state={test.state} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-dotmatrix text-xs text-foreground">{test.name}</span>
                {test.error ? (
                  <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">{test.error}</span>
                ) : null}
              </span>
              {test.duration ? (
                <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {test.duration}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { TestResultsCard }
