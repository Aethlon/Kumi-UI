import * as React from "react"

import { Sparkline } from "../sparkline/sparkline"
import { Button } from "../button/button"
import { CheckIcon, InfoIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type AgentRecapKind = "needs" | "failed" | "done"

interface AgentRecapItem {
  id: string
  label: string
  detail?: string
  actionLabel?: string
}

const SECTIONS: {
  kind: AgentRecapKind
  title: string
  dotClass: string
  empty: string
  defaultAction: string
}[] = [
  { kind: "needs", title: "Needs you", dotClass: "bg-brand", empty: "Nothing waiting on you", defaultAction: "Review" },
  { kind: "failed", title: "Failed", dotClass: "bg-rx-rose", empty: "No failures while away", defaultAction: "Retry" },
  { kind: "done", title: "Done", dotClass: "bg-brand/50", empty: "Nothing finished yet", defaultAction: "View" },
]

function SectionIcon({ kind }: { kind: AgentRecapKind }) {
  if (kind === "failed") {
    return (
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center rounded-md bg-rx-rose/10 text-rx-rose"
      >
        <TriangleAlertIcon className="size-3.5" />
      </span>
    )
  }
  if (kind === "done") {
    return (
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand"
      >
        <CheckIcon className="size-3.5" />
      </span>
    )
  }
  return (
    <span
      aria-hidden
      className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand"
    >
      <InfoIcon className="size-3.5" />
    </span>
  )
}

function AgentRecap({
  timeAway,
  title = "While you were away",
  activity = [],
  needsYou = [],
  failed = [],
  done = [],
  onAction,
  className,
}: {
  timeAway: string
  title?: string
  activity?: number[]
  needsYou?: AgentRecapItem[]
  failed?: AgentRecapItem[]
  done?: AgentRecapItem[]
  onAction?: (kind: AgentRecapKind, id: string) => void
  className?: string
}) {
  const [acted, setActed] = React.useState<ReadonlySet<string>>(new Set())

  const itemsByKind: Record<AgentRecapKind, AgentRecapItem[]> = {
    needs: needsYou,
    failed,
    done,
  }

  function handleAction(kind: AgentRecapKind, id: string) {
    setActed((prev) => new Set(prev).add(`${kind}:${id}`))
    onAction?.(kind, id)
  }

  return (
    <div
      data-slot="agent-recap"
      className={cn(
        "flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
          AWAY <span className="text-foreground">{timeAway}</span>
        </span>
      </div>

      {activity.length > 0 ? (
        <div className="flex flex-col gap-1">
          <p className="text-micro">Activity</p>
          <Sparkline data={activity} label="Activity while you were away" className="h-12" />
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-3">
        {SECTIONS.map((section) => {
          const items = itemsByKind[section.kind]
          return (
            <section
              key={section.kind}
              aria-label={section.title}
              className="flex min-w-0 flex-col gap-2 rounded-xl bg-muted/30 p-2.5"
            >
              <div className="flex items-center gap-2 px-1 pt-0.5">
                <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", section.dotClass)} />
                <p className="text-micro">{section.title}</p>
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                  {items.length}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5">
                {items.map((item) => {
                  const isActed = acted.has(`${section.kind}:${item.id}`)
                  return (
                    <li
                      key={item.id}
                      data-kind={section.kind}
                      className={cn(
                        "flex items-start gap-2 rounded-lg bg-card p-2.5 shadow-[var(--shadow-surface)] transition-opacity duration-200 ease-[var(--ease-snappy)]",
                        section.kind === "failed" && "bg-rx-rose/10 shadow-none",
                        isActed && "opacity-50",
                      )}
                    >
                      <SectionIcon kind={section.kind} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-normal break-words text-foreground">
                          {item.label}
                        </p>
                        {item.detail ? (
                          <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                            {item.detail}
                          </p>
                        ) : null}
                      </div>
                      {isActed ? (
                        <span
                          aria-label="Done"
                          className="flex size-6 shrink-0 items-center justify-center text-brand"
                        >
                          <CheckIcon className="size-3.5" />
                        </span>
                      ) : (
                        <Button
                          type="button"
                          size="xs"
                          variant={section.kind === "needs" ? "secondary" : "ghost"}
                          onClick={() => handleAction(section.kind, item.id)}
                          className={cn(
                            "shrink-0",
                            section.kind === "failed" &&
                              "text-rx-rose hover:bg-rx-rose/10 hover:text-rx-rose",
                            section.kind === "done" && "text-muted-foreground",
                          )}
                        >
                          {item.actionLabel ?? section.defaultAction}
                        </Button>
                      )}
                    </li>
                  )
                })}
              </ul>
              {items.length === 0 ? (
                <p className="px-1 py-2 text-xs font-normal text-muted-foreground">
                  {section.empty}
                </p>
              ) : null}
            </section>
          )
        })}
      </div>
    </div>
  )
}

export { AgentRecap }
export type { AgentRecapItem, AgentRecapKind }
