import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CheckIcon as Check,
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  HandIcon as Hand,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"
import { useReducedMotion } from "motion/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type AgentRecapKind = "needs" | "failed" | "done"

interface AgentRecapItem {
  id: string
  label: string
  detail?: string
  actionLabel?: string
}

function AgentRecap({
  timeAway,
  activity,
  needsYou,
  failed,
  done,
  title = "Away recap",
  subtitle,
  showTelemetry = true,
  onAction,
  className,
}: {
  timeAway: string
  activity?: number[]
  needsYou: AgentRecapItem[]
  failed: AgentRecapItem[]
  done: AgentRecapItem[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onAction?: (kind: AgentRecapKind, id: string) => void
  className?: string
}) {
  const [acted, setActed] = React.useState<Record<string, boolean>>({})
  const reduceMotion = useReducedMotion()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const barsLive = mounted || Boolean(reduceMotion)
  const bars = activity ?? []
  const maxBar = Math.max(1, ...bars)

  const sections: {
    kind: AgentRecapKind
    title: string
    items: AgentRecapItem[]
    defaultAction: string
    empty: string
  }[] = [
    { kind: "needs", title: "Needs you", items: needsYou, defaultAction: "Open", empty: "Nothing waiting" },
    { kind: "failed", title: "Failed", items: failed, defaultAction: "Retry", empty: "No failures" },
    { kind: "done", title: "Completed", items: done, defaultAction: "Inspect", empty: "None yet" },
  ]

  function trigger(kind: AgentRecapKind, id: string) {
    setActed((prev) => ({ ...prev, [`${kind}:${id}`]: true }))
    onAction?.(kind, id)
  }

  return (
    <AgentSurface
      data-slot="agent-recap"
      aria-label={title}
      className={cn("max-w-3xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? `Summary of agent activity while away (${timeAway})`}
        right={
          <AgentStatusPill
            status={needsYou.length > 0 ? "waiting" : "done"}
            label={needsYou.length > 0 ? `${needsYou.length} Needs you` : "All clear"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Away", value: timeAway },
            { label: "Needs you", value: needsYou.length },
            { label: "Failed", value: failed.length },
            { label: "Done", value: done.length },
          ]}
        />
      ) : null}

      {bars.length > 0 ? (
        <div className="grid gap-1.5 rounded-lg bg-muted/30 px-3 py-2">
          <div className="flex items-center justify-between font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
            <span>Background cadence</span>
            <span className="tabular-nums">{bars.reduce((s, n) => s + n, 0)} TICKS</span>
          </div>
          <div className="flex h-7 items-end gap-1" aria-hidden>
            {bars.map((val, idx) => (
              <span
                key={`${val}-${idx}`}
                data-slot="agent-recap-activity-bar"
                className="min-w-0 flex-1 rounded-t-[2px] bg-foreground/55 transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{
                  height: barsLive ? `${Math.max(12, Math.round((val / maxBar) * 100))}%` : "0%",
                  transitionDelay: reduceMotion ? undefined : `${Math.min(idx * 30, 300)}ms`,
                }}
              />
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid gap-3 md:grid-cols-3">
        {sections.map((section) => (
          <section key={section.kind} className="flex min-w-0 flex-col gap-2 rounded-xl bg-muted/30 p-2.5">
            <div className="flex items-center justify-between gap-2 px-1">
              <p className="text-micro">{section.title}</p>
              <span
                key={section.items.length}
                className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums motion-reduce:animate-none"
              >
                {section.items.length}
              </span>
            </div>

            {section.items.length > 0 ? (
              <ul className="s02-list-in grid gap-1.5">
                {section.items.map((item) => {
                  const key = `${section.kind}:${item.id}`
                  const isActed = Boolean(acted[key])
                  return (
                    <li
                      key={item.id}
                      data-kind={section.kind}
                      className={cn(
                        "flex items-start justify-between gap-2 rounded-lg bg-card p-2.5 shadow-[var(--shadow-surface)] transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        section.kind === "failed" && "shadow-[inset_2px_0_0_var(--rx-rose)]",
                        isActed && "opacity-50",
                      )}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2">
                        {section.kind === "needs" ? (
                          <Hand size={13} weight="light" className="mt-0.5 shrink-0 text-rx-amber" aria-hidden />
                        ) : section.kind === "failed" ? (
                          <Warning size={13} weight="light" className="mt-0.5 shrink-0 text-rx-rose" aria-hidden />
                        ) : (
                          <Check size={13} weight="light" className="mt-0.5 shrink-0 text-rx-emerald" aria-hidden />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs leading-snug text-foreground">{item.label}</p>
                          {item.detail ? (
                            <p className="mt-0.5 truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
                              {item.detail}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {isActed ? (
                        <Check size={13} weight="light" className="s02-check-pop mt-0.5 shrink-0 text-foreground" aria-label="Done" />
                      ) : (
                        <Button
                          size="xs"
                          variant={section.kind === "needs" ? "secondary" : "ghost"}
                          onClick={() => trigger(section.kind, item.id)}
                          className="pointer-coarse:min-h-11 shrink-0 gap-1"
                        >
                          {section.kind === "failed" ? (
                            <ArrowClockwise size={11} weight="light" aria-hidden />
                          ) : null}
                          {item.actionLabel ?? section.defaultAction}
                        </Button>
                      )}
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="px-1 py-3 text-xs text-muted-foreground">{section.empty}</p>
            )}
          </section>
        ))}
      </div>
    </AgentSurface>
  )
}

export { AgentRecap }
export type { AgentRecapItem, AgentRecapKind }
