import * as React from "react"
import { CheckIcon as Check, ScalesIcon as Scales } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface QuickDecision {
  id: string
  prompt: string
  optionA: string
  optionB: string
}

function DecisionInbox({
  items,
  title = "Open decisions",
  subtitle,
  showTelemetry = true,
  onDecide,
  className,
}: {
  items: QuickDecision[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onDecide?: (id: string, choice: string) => void
  className?: string
}) {
  const [choices, setChoices] = React.useState<Record<string, string>>({})
  const decidedCount = items.filter((i) => i.id in choices).length
  const openCount = items.length - decidedCount
  const decidedPercent = items.length > 0 ? Math.round((decidedCount / items.length) * 100) : 0

  return (
    <AgentSurface
      data-slot="decision-inbox"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<Scales size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <span
              key={openCount}
              className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
            >
              {openCount} OPEN
            </span>
          </span>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Total", value: items.length },
            {
              label: "Open",
              value: (
                <span key={openCount} className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
                  {openCount}
                </span>
              ),
            },
            {
              label: "Decided",
              value: (
                <span key={decidedCount} className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
                  {decidedCount}
                </span>
              ),
            },
          ]}
        />
      ) : null}

      <div
        role="progressbar"
        aria-label={`${title} resolved`}
        aria-valuenow={decidedPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${decidedCount} of ${items.length} decisions made`}
        className="h-1 w-full overflow-hidden rounded-full bg-muted"
      >
        <span
          data-part="decided-fill"
          className="block h-full rounded-full bg-brand transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${decidedPercent}%` }}
        />
      </div>

      <ul className="s02-list-in grid gap-2">
        {items.map((item) => {
          const picked = choices[item.id]
          if (picked) {
            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-muted/30 px-3 py-2 text-xs text-muted-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
              >
                <span className="flex min-w-0 items-center gap-2 truncate">
                  <span key={picked} className="s02-check-pop inline-flex shrink-0">
                    <Check size={13} weight="light" className="text-foreground" aria-hidden />
                  </span>
                  <span className="truncate">
                    <span className="text-foreground">{picked}</span> · {item.prompt}
                  </span>
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <AgentStatusPill status="done" label={picked} />
                  <Button
                    size="xs"
                    variant="ghost"
                    className="min-h-11 sm:min-h-6 active:scale-[0.98]"
                    onClick={() =>
                      setChoices((prev) => {
                        const next = { ...prev }
                        delete next[item.id]
                        return next
                      })
                    }
                  >
                    Undo
                  </Button>
                </div>
              </li>
            )
          }
          return (
            <li key={item.id} className="flex flex-col gap-2.5 rounded-xl bg-muted/40 p-3 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              <p className="text-sm font-normal text-foreground">{item.prompt}</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-8"
                  onClick={() => {
                    setChoices((prev) => ({ ...prev, [item.id]: item.optionA }))
                    onDecide?.(item.id, item.optionA)
                  }}
                >
                  {item.optionA}
                </Button>
                <Button
                  size="sm"
                  className="min-h-11 gap-1.5 active:scale-[0.98] sm:min-h-8"
                  onClick={() => {
                    setChoices((prev) => ({ ...prev, [item.id]: item.optionB }))
                    onDecide?.(item.id, item.optionB)
                  }}
                >
                  {item.optionB}
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </AgentSurface>
  )
}

export { DecisionInbox }
export type { QuickDecision }
