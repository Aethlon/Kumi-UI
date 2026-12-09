import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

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
  onAction,
  className,
}: {
  durationAway?: string
  items: AwaySummaryItem[]
  onAction?: (id: string) => void
  className?: string
}) {
  const [handled, setHandled] = React.useState<Record<string, boolean>>({})

  function trigger(id: string) {
    setHandled((prev) => ({ ...prev, [id]: true }))
    onAction?.(id)
  }

  return (
    <section
      data-slot="away-summary"
      aria-label="While you were away"
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/30 pb-3">
        <div>
          <p className="text-micro">While you were away</p>
          <p className="mt-1 text-base font-normal text-foreground">
            Gone for <span className="font-dotmatrix">{durationAway}</span>
          </p>
        </div>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {items.length} UPDATES
        </span>
      </div>

      <ul className="grid gap-1.5">
        {items.map((item) => {
          const isHandled = Boolean(handled[item.id])
          return (
            <li
              key={item.id}
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 transition-opacity duration-200",
                isHandled ? "bg-muted/25 opacity-55" : "bg-muted/45",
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
                  {isHandled ? "Handled" : item.actionLabel}
                  {!isHandled ? <ArrowRight size={12} weight="light" aria-hidden /> : null}
                </Button>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { AwaySummary }
export type { AwaySummaryItem }
