import { RefreshCwIcon as ArrowsClockwise, Loader2Icon as CircleNotch } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { testRunPanelVariants, type TestRunPanelVariantProps } from "./test-run-panel.variants"
import type { TestRunPanelProps, TestRunPanelSuite, TestRunPanelSuiteState } from "./test-run-panel.types"

function suiteTotal(suite: TestRunPanelSuite) {
  return suite.total ?? suite.passed + suite.failed + (suite.skipped ?? 0)
}

function suiteState(suite: TestRunPanelSuite): TestRunPanelSuiteState {
  if (suite.state) return suite.state
  if (suite.failed > 0) return "fail"
  if (suiteTotal(suite) === 0) return "pending"
  return "pass"
}

/* State hues live on indicators (dot, bar segment, badge), never on body text;
   each one is paired with a printed word or an sr-only state name. */
const STATE_DOT: Record<TestRunPanelSuiteState, string> = {
  pass: "bg-rx-emerald",
  fail: "bg-rx-rose",
  running: "bg-rx-sky s02-breathe",
  pending: "bg-muted-foreground/50",
}

const STATE_BAR: Record<TestRunPanelSuiteState, string> = {
  pass: "[&_[data-slot=progress-indicator]]:bg-rx-emerald",
  fail: "[&_[data-slot=progress-indicator]]:bg-rx-rose",
  running: "[&_[data-slot=progress-indicator]]:bg-rx-sky",
  pending: "[&_[data-slot=progress-indicator]]:bg-muted-foreground/50",
}

const STATE_WORD: Record<TestRunPanelSuiteState, string> = {
  pass: "passing",
  fail: "failing",
  running: "running",
  pending: "pending",
}

const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function TestRunPanel({
  suites,
  title = "Test run",
  running = false,
  onRerun,
  variant,
  density,
  className,
  ...props
}: TestRunPanelProps & TestRunPanelVariantProps) {
  const passed = suites.reduce((sum, s) => sum + s.passed, 0)
  const failed = suites.reduce((sum, s) => sum + s.failed, 0)
  const skipped = suites.reduce((sum, s) => sum + (s.skipped ?? 0), 0)
  const total = suites.reduce((sum, s) => sum + suiteTotal(s), 0)
  const completed = passed + failed + skipped
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const overall = running ? "running" : failed > 0 ? "failing" : total > 0 && completed >= total ? "passing" : "pending"
  const overallDot =
    overall === "passing"
      ? "bg-rx-emerald"
      : overall === "failing"
        ? "bg-rx-rose"
        : overall === "running"
          ? "bg-rx-sky s02-breathe"
          : "bg-muted-foreground/50"

  return (
    <div
      data-slot="test-run-panel"
      data-overall={overall}
      className={cn(testRunPanelVariants({ variant, density }), className)}
      {...props}
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        {running ? (
          <CircleNotch
            size={16}
            weight="light"
            aria-hidden
            className="shrink-0 text-rx-sky motion-safe:animate-spin"
          />
        ) : null}
        <Badge
          variant={overall === "passing" ? "default" : overall === "failing" ? "destructive" : "outline"}
          className="shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] transition-colors duration-200 motion-reduce:transition-none"
        >
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", overallDot)} />
          {overall}
        </Badge>
      </div>

      <div className="mt-3">
        <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span className="tabular-nums">
            {passed}/{total} passed
          </span>
          {failed > 0 ? (
            <span className="rounded bg-rx-rose/15 px-1.5 py-0.5 text-foreground tabular-nums">{failed} failed</span>
          ) : null}
          {skipped > 0 ? <span className="tabular-nums">{skipped} skipped</span> : null}
          <span className="ml-auto tabular-nums" aria-live="polite">
            <span key={pct} className={ROLL}>
              {pct}%
            </span>
          </span>
        </div>
        <Progress
          value={pct}
          aria-label={`${passed} of ${total} tests passed`}
          className="gap-0 [&_[data-slot=progress-indicator]]:bg-brand"
        />
      </div>

      {suites.length === 0 ? (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none mt-3 text-sm font-normal text-muted-foreground">
          No suites in this run.
        </p>
      ) : (
        <ul
          className="s02-list-in mt-3 flex max-h-72 flex-col gap-2.5 overflow-y-auto overscroll-contain"
          aria-label={title}
        >
          {suites.map((suite) => {
            const sTotal = suiteTotal(suite)
            const sPct = sTotal > 0 ? Math.round(((suite.passed + suite.failed + (suite.skipped ?? 0)) / sTotal) * 100) : 0
            const state = suiteState(suite)
            return (
              <li key={suite.id} data-state={state} className="min-w-0">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    role="img"
                    aria-label={STATE_WORD[state]}
                    className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200", STATE_DOT[state])}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{suite.name}</span>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    <span key={`${suite.passed}-${suite.failed}-${suite.skipped ?? 0}`} className={ROLL}>
                      {suite.passed}p · {suite.failed}f
                      {(suite.skipped ?? 0) > 0 ? ` · ${suite.skipped}s` : ""}
                      {suite.duration ? ` · ${suite.duration}` : ""}
                    </span>
                  </span>
                </div>
                <Progress
                  value={sPct}
                  aria-label={`${suite.name}: ${suite.passed} of ${sTotal} passed`}
                  className={cn("mt-1 gap-0", STATE_BAR[state])}
                />
              </li>
            )
          })}
        </ul>
      )}

      {onRerun ? (
        <div className="mt-4 flex justify-end">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={onRerun}
            disabled={running}
            className="min-h-11 gap-1.5 sm:min-h-7"
          >
            <ArrowsClockwise size={14} weight="light" aria-hidden />
            {running ? "Running…" : "Re-run"}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { TestRunPanel }
