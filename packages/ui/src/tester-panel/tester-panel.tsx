import { ArrowRight, Flask } from "@phosphor-icons/react"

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
          { label: "Passed", value: passed },
          { label: "Failed", value: failed },
          { label: "Skipped", value: skipped },
          { label: "Pass rate", value: `${passRate}%` },
        ]}
      />

      <Progress value={percent} aria-label={`${resolved} of ${cases.length} test cases resolved`} />

      {cases.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No test cases yet.</p>
      ) : (
        <ul className="grid gap-1.5">
          {cases.map((testCase) => {
            const mapped = PILL_MAP[testCase.status]
            return (
              <li
                key={testCase.id}
                className="flex items-center gap-2 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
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
