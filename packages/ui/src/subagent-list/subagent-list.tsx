import * as React from "react"
import { ChevronRightIcon as CaretRight, RobotIcon as Robot } from "@kumi/icons"

import { AgentMark, AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import type { SubagentListProps } from "./subagent-list.types"
import { subagentListVariants, type SubagentListVariantProps } from "./subagent-list.variants"

function SubagentList({
  items,
  title = "Subagents",
  subtitle,
  emptyLabel = "No subagents spawned yet.",
  selectedId,
  onSelect,
  className,
  variant,
  size,
  ...props
}: SubagentListProps & SubagentListVariantProps) {
  const [internalId, setInternalId] = React.useState<string | undefined>(items[0]?.id)
  const selected = selectedId ?? internalId
  const running = items.filter((item) => item.status === "running").length

  return (
    <section
      data-slot="subagent-list"
      aria-label={title}
      className={cn(subagentListVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<Robot size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle ?? (items.length > 0 ? `${running} running · ${items.length} total` : undefined)}
        right={
          <Badge variant="secondary" className="font-dotmatrix text-[0.65rem]">
            <span
              key={items.length}
              data-motion="roll"
              className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
            >
              {items.length}
            </span>
          </Badge>
        }
      />

      {items.length === 0 ? (
        <p className="s02-pop-in rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-1">
          {items.map((item) => {
            const isSelected = item.id === selected
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setInternalId(item.id)
                    onSelect?.(item)
                  }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] active:bg-muted/70 motion-reduce:transition-none",
                    isSelected
                      ? "bg-muted/80 shadow-[var(--shadow-surface)] ring-1 ring-border/40"
                      : "hover:translate-x-0.5 hover:bg-muted/45",
                  )}
                >
                  <AgentMark name={item.name} size="sm" active={item.status === "running"} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate font-dotmatrix text-xs text-foreground">{item.name}</span>
                      {item.runId ? (
                        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">#{item.runId}</span>
                      ) : null}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">{item.task}</span>
                  </span>
                  {item.progress !== undefined ? (
                    <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
                      {Math.min(100, Math.max(0, item.progress))}%
                    </span>
                  ) : null}
                  <span
                    key={item.status}
                    data-motion="status"
                    className="inline-flex shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)]"
                  >
                    <AgentStatusPill status={item.status} />
                  </span>
                  <CaretRight
                    size={14}
                    weight="light"
                    className={cn(
                      "shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]",
                      isSelected ? "text-brand" : "text-muted-foreground",
                    )}
                    aria-hidden
                  />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export { SubagentList }
