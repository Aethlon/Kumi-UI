import * as React from "react"
import { ArrowCounterClockwise } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AgentCheckpoint {
  id: string
  label: string
  time?: string
  note?: string
}

function AgentCheckpoints({
  checkpoints,
  activeId,
  defaultActiveId,
  orientation = "vertical",
  onRewind,
  onSelect,
  className,
}: {
  checkpoints: AgentCheckpoint[]
  activeId?: string
  defaultActiveId?: string
  orientation?: "vertical" | "horizontal"
  onRewind?: (id: string) => void
  onSelect?: (id: string) => void
  className?: string
}) {
  const lastId = checkpoints[checkpoints.length - 1]?.id
  const [internalId, setInternalId] = React.useState<string | undefined>(
    defaultActiveId ?? activeId ?? lastId,
  )
  const active = activeId ?? internalId
  const activeIndex = Math.max(
    0,
    checkpoints.findIndex((checkpoint) => checkpoint.id === active),
  )

  function select(id: string) {
    if (activeId === undefined) setInternalId(id)
    onSelect?.(id)
  }

  const horizontal = orientation === "horizontal"

  return (
    <div
      data-slot="agent-checkpoints"
      data-active-id={active}
      data-orientation={orientation}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        horizontal && "max-w-none",
        className,
      )}
    >
      <p className="text-sm font-normal text-foreground">Checkpoints</p>
      <ol
        className={cn(
          "relative flex",
          horizontal ? "flex-row items-start" : "flex-col",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute bg-border/40",
            horizontal
              ? "top-[5px] right-4 left-4 h-px"
              : "top-2 bottom-2 left-[5px] w-px",
          )}
        />
        {checkpoints.map((checkpoint, index) => {
          const isActive = checkpoint.id === active
          const isPast = index < activeIndex
          const isFuture = index > activeIndex
          return (
            <li
              key={checkpoint.id}
              data-state={isActive ? "active" : isPast ? "past" : "future"}
              className={cn(
                "relative flex transition-opacity duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                horizontal ? "flex-1 flex-col gap-2" : "gap-3 pb-5 last:pb-0",
                isFuture && "opacity-50",
              )}
            >
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`Select checkpoint ${checkpoint.label}`}
                onClick={() => select(checkpoint.id)}
                className={cn(
                  "shrink-0 rounded-full transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                  isActive
                    ? "size-[11px] bg-brand ring-4 ring-brand/15"
                    : isPast
                      ? "size-[11px] bg-foreground"
                      : "size-[11px] bg-muted-foreground/50",
                )}
              />
              <div className={cn("flex min-w-0 flex-col gap-0.5", horizontal && "pr-3")}>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(checkpoint.id)}
                    className="rounded-sm text-left text-sm font-normal text-foreground transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {checkpoint.label}
                  </button>
                  {checkpoint.time ? (
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {checkpoint.time}
                    </span>
                  ) : null}
                </div>
                {checkpoint.note ? (
                  <p className="text-xs font-normal text-muted-foreground">{checkpoint.note}</p>
                ) : null}
                {isActive ? (
                  <div className="mt-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onRewind?.(checkpoint.id)}
                      className="gap-1.5"
                    >
                      <ArrowCounterClockwise size={14} weight="light" />
                      Rewind to here
                    </Button>
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
      {checkpoints[activeIndex]?.note ? (
        <p className="border-l border-border/40 pl-3 text-xs font-normal text-muted-foreground">
          {checkpoints[activeIndex].note}
        </p>
      ) : null}
    </div>
  )
}

export { AgentCheckpoints }
export type { AgentCheckpoint }
