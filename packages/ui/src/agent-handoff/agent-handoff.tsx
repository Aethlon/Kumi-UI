import * as React from "react"
import { ArrowRightIcon as ArrowRight, ArrowsLeftRightIcon as ArrowsLeftRight } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface AgentHandoffStep {
  from: string
  to: string
  summary: string
  kept: string[]
  dropped?: string[]
  tokens?: string
}

function AgentHandoff({
  handoffs,
  title = "Context handoffs",
  subtitle,
  showTelemetry = true,
  className,
}: {
  handoffs: AgentHandoffStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const active = handoffs[activeIndex]
  const totalKept = handoffs.reduce((sum, h) => sum + h.kept.length, 0)
  const totalDropped = handoffs.reduce((sum, h) => sum + (h.dropped?.length ?? 0), 0)

  return (
    <AgentSurface
      data-slot="agent-handoff"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ArrowsLeftRight size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status="done" label={`${handoffs.length} Relays`} />}
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Relays", value: handoffs.length },
            { label: "Active", value: active ? `${active.from} → ${active.to}` : "—" },
            { label: "Carried", value: totalKept },
            { label: "Trimmed", value: totalDropped },
          ]}
        />
      ) : null}

      <ol className="grid gap-1.5 sm:grid-cols-2">
        {handoffs.map((step, idx) => {
          const selected = idx === activeIndex
          return (
            <li key={`${step.from}-${step.to}-${idx}`}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/50",
                )}
              >
                <span className="flex min-w-0 items-center gap-1.5 text-xs text-foreground">
                  <AgentMark name={step.from} size="sm" />
                  <span className="truncate font-dotmatrix">{step.from}</span>
                  <ArrowRight size={12} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
                  <AgentMark name={step.to} size="sm" />
                  <span className="truncate font-dotmatrix">{step.to}</span>
                </span>
                {step.tokens ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {step.tokens}
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
      </ol>

      {active ? (
        <div
          key={`${active.from}-${active.to}-${activeIndex}`}
          data-slot="agent-handoff-detail"
          className="s02-pop-in grid gap-3 rounded-xl bg-muted/35 p-3.5 motion-reduce:animate-none"
        >
          <p className="text-sm font-normal leading-relaxed text-foreground">{active.summary}</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div>
              <p className="text-micro mb-1.5 inline-flex items-center gap-1.5">
                <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
                Carried forward (
                <span key={active.kept.length} className="s02-pop-in inline-block tabular-nums">
                  {active.kept.length}
                </span>
                )
              </p>
              <div className="s02-list-in flex flex-wrap gap-1">
                {active.kept.map((item) => (
                  <Badge key={item} variant="secondary" className="font-dotmatrix text-[0.65rem]">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-micro mb-1.5 inline-flex items-center gap-1.5">
                <span aria-hidden className="size-1.5 rounded-full bg-rx-amber" />
                Trimmed (
                <span key={active.dropped?.length ?? 0} className="s02-pop-in inline-block tabular-nums">
                  {active.dropped?.length ?? 0}
                </span>
                )
              </p>
              {active.dropped?.length ? (
                <div className="s02-list-in flex flex-wrap gap-1">
                  {active.dropped.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="font-dotmatrix text-[0.65rem] text-muted-foreground line-through decoration-muted-foreground/50"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">None trimmed</p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentHandoff }
export type { AgentHandoffStep }
