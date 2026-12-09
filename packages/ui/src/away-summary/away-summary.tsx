import * as React from "react"
import { ArrowRight, Check, ClockCounterClockwise } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface AwaySummaryItem {
  id: string
  category: "needs" | "failed" | "done"
  title: string
  actionLabel?: string
}

const SECTION_LABEL: Record<AwaySummaryItem["category"], string> = {
  needs: "Needs you",
  failed: "Failed",
  done: "Completed",
}

function AwaySummary({
  durationAway = "2h 14m",
  items,
  title = "While you were away",
  subtitle,
  showTelemetry = true,
  onAction,
  className,
}: {
  durationAway?: string
  items: AwaySummaryItem[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onAction?: (id: string) => void
  className?: string
}) {
  const [handled, setHandled] = React.useState<Record<string, boolean>>({})
  const [filter, setFilter] = React.useState<"all" | AwaySummaryItem["category"]>("all")

  function trigger(id: string) {
    setHandled((prev) => ({ ...prev, [id]: true }))
    onAction?.(id)
  }

  const needsCount = items.filter((i) => i.category === "needs").length
  const failedCount = items.filter((i) => i.category === "failed").length
  const doneCount = items.filter((i) => i.category === "done").length
  const visible =
    filter === "all" ? items : items.filter((i) => i.category === filter)

  return (
    <AgentSurface
      data-slot="away-summary"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? `Gone for ${durationAway}`}
        right={
          <AgentStatusPill
            status={needsCount > 0 || failedCount > 0 ? "waiting" : "done"}
            label={needsCount + failedCount > 0 ? `${needsCount + failedCount} Attention` : "Settled"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Away", value: durationAway },
            { label: "Needs you", value: needsCount },
            { label: "Failed", value: failedCount },
            { label: "Done", value: doneCount },
          ]}
        />
      ) : null}

      <div role="tablist" aria-label="Filter updates" className="inline-flex w-fit rounded-md bg-muted/45 p-0.5">
        {(["all", "needs", "failed", "done"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={filter === tab}
            onClick={() => setFilter(tab)}
            className={cn(
              "rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              filter === tab
                ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <ul className="grid gap-1.5">
        {visible.map((item) => {
          const isHandled = Boolean(handled[item.id])
          return (
            <li
              key={item.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2.5 transition-opacity duration-200",
                isHandled
                  ? "bg-muted/20 opacity-55"
                  : item.category === "failed"
                    ? "bg-muted/55 shadow-[inset_2px_0_0_var(--foreground)]"
                    : "bg-muted/35",
              )}
            >
              <div className="min-w-0 flex-1">
                <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  {SECTION_LABEL[item.category]}
                </span>
                <p className="truncate text-sm text-foreground">{item.title}</p>
              </div>
              {item.actionLabel ? (
                <Button
                  size="xs"
                  variant={item.category === "done" || isHandled ? "ghost" : "secondary"}
                  disabled={isHandled}
                  onClick={() => trigger(item.id)}
                  className="min-h-8 gap-1 sm:min-h-7"
                >
                  {isHandled ? (
                    <>
                      <Check size={11} weight="light" aria-hidden />
                      Handled
                    </>
                  ) : (
                    <>
                      {item.actionLabel}
                      <ArrowRight size={12} weight="light" aria-hidden />
                    </>
                  )}
                </Button>
              ) : null}
            </li>
          )
        })}
      </ul>
    </AgentSurface>
  )
}

export { AwaySummary }
export type { AwaySummaryItem }
