import * as React from "react"
import { Check, Scales } from "@phosphor-icons/react"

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
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {openCount} OPEN
          </span>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Total", value: items.length },
            { label: "Open", value: openCount },
            { label: "Decided", value: decidedCount },
          ]}
        />
      ) : null}

      <ul className="grid gap-2">
        {items.map((item) => {
          const picked = choices[item.id]
          if (picked) {
            return (
              <li
                key={item.id}
                className="s02-pop-in flex items-center justify-between gap-2 rounded-xl bg-muted/30 px-3 py-2 text-xs text-muted-foreground"
              >
                <span className="flex min-w-0 items-center gap-2 truncate">
                  <Check size={13} weight="light" className="shrink-0 text-foreground" aria-hidden />
                  <span className="truncate">
                    <span className="text-foreground">{picked}</span> · {item.prompt}
                  </span>
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <AgentStatusPill status="done" label={picked} />
                  <Button
                    size="xs"
                    variant="ghost"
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
            <li key={item.id} className="flex flex-col gap-2.5 rounded-xl bg-muted/40 p-3">
              <p className="text-sm font-normal text-foreground">{item.prompt}</p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="min-h-10 sm:min-h-8"
                  onClick={() => {
                    setChoices((prev) => ({ ...prev, [item.id]: item.optionA }))
                    onDecide?.(item.id, item.optionA)
                  }}
                >
                  {item.optionA}
                </Button>
                <Button
                  size="sm"
                  className="min-h-10 sm:min-h-8"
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
