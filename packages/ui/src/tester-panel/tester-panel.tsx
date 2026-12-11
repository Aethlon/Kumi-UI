import type * as React from "react"
import { ArrowRightIcon as ArrowRight, FlaskIcon as Flask } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { testerPanelVariants, type TesterPanelVariantProps } from "./tester-panel.variants"
import type { TesterCaseStatus, TesterPanelProps } from "./tester-panel.types"

const PILL_MAP: Record<TesterCaseStatus, { pill: AgentPillStatus; label: string }> = {
  pending: { pill: "idle", label: "Pending" },
  running: { pill: "running", label: "Running" },
  passed: { pill: "done", label: "Passed" },
  failed: { pill: "failed", label: "Failed" },
  skipped: { pill: "paused", label: "Skipped" },
}

/* Keyed readouts remount on change so the delta settles in with a 240ms eased
   tween; reduced motion renders the final value without the animation. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function rolled(value: React.ReactNode, key: string | number) {
  return (
    <span key={key} className={ROLL}>
      {value}
    </span>
  )
}

function TesterPanel({
  title = "Test results",
  subtitle,
  cases,
  onAdvanceCase,
  variant,
  size,
  className,
}: TesterPanelProps & TesterPanelVariantProps) {
  const passed = cases.filter((c) => c.status === "passed").length
  const failed = cases.filter((c) => c.status === "failed").length
  const skipped = cases.filter((c) => c.status === "skipped").length
  const resolved = passed + failed + skipped
  const passRate = passed + failed > 0 ? Math.round((passed / (passed + failed)) * 100) : 0
  const percent = cases.length > 0 ? Math.round((resolved / cases.length) * 100) : 0
  const aggregate: AgentPillStatus =
    failed > 0
      ? "failed"
      : cases.some((c) => c.status === "running")
        ? "running"
        : cases.length > 0 && resolved === cases.length
          ? "done"
          : "idle"

  return (
    <AgentSurface
      data-slot="tester-panel"
      aria-label={title}
      className={cn(testerPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Flask size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregate} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Passed", value: rolled(passed, passed) },
          { label: "Failed", value: rolled(failed, failed) },
          { label: "Skipped", value: rolled(skipped, skipped) },
          { label: "Pass rate", value: rolled(`${passRate}%`, passRate) },
        ]}
      />

      <Progress
        value={percent}
        aria-label={`${resolved} of ${cases.length} test cases resolved`}
        className="[&_[data-slot=progress-indicator]]:bg-brand"
      />

      {cases.length === 0 ? (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none text-xs font-normal text-muted-foreground">
          No test cases yet.
        </p>
      ) : (
        <ul className="s02-list-in grid gap-1.5">
          {cases.map((testCase) => {
            const mapped = PILL_MAP[testCase.status]
            return (
              <li
                key={testCase.id}
                data-status={testCase.status}
                className="flex min-h-11 min-w-0 flex-wrap items-center gap-2 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/50"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-normal text-foreground">{testCase.name}</p>
                  {testCase.suite ? (
                    <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {testCase.suite}
                    </p>
                  ) : null}
                </div>
                {testCase.duration ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {testCase.duration}
                  </span>
                ) : null}
                <AgentStatusPill status={mapped.pill} label={mapped.label} />
                {onAdvanceCase ? (
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Advance test ${testCase.name}`}
                    onClick={() => onAdvanceCase(testCase.id)}
                    className="min-h-11 min-w-11 sm:min-h-6 sm:min-w-6"
                  >
                    <ArrowRight size={12} weight="light" aria-hidden />
                  </Button>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </AgentSurface>
  )
}

export { TesterPanel }
