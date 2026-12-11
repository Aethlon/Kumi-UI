import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible/collapsible"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface SetupGuideTaskCta {
  label: string
  href?: string
  onClick?: () => void
}

interface SetupGuideTask {
  label: string
  done: boolean
  cta?: string | SetupGuideTaskCta
}

interface SetupGuideGroup {
  label: string
  tasks: SetupGuideTask[]
}

function ctaLabel(cta: SetupGuideTask["cta"]): string | undefined {
  if (!cta) return undefined
  return typeof cta === "string" ? cta : cta.label
}

function SetupGuide({
  title = "Setup guide",
  description,
  groups,
  onToggle,
  onTaskCta,
  onCtaClick,
  className,
}: {
  title?: string
  description?: string
  groups: SetupGuideGroup[]
  onToggle?: (
    task: SetupGuideTask,
    nextDone: boolean,
    group: SetupGuideGroup,
    groupIndex: number,
    taskIndex: number,
  ) => void
  onTaskCta?: (
    task: SetupGuideTask,
    group: SetupGuideGroup,
    groupIndex: number,
    taskIndex: number,
  ) => void
  onCtaClick?: (
    task: SetupGuideTask,
    group: SetupGuideGroup,
    groupIndex: number,
    taskIndex: number,
  ) => void
  className?: string
}) {
  // Fallback flips for consumers that render without an onToggle handler;
  // when a handler updates `groups`, the prop stays the source of truth and
  // the override mirrors the same value.
  const [overrides, setOverrides] = React.useState<Record<string, boolean>>({})
  const [openGroups, setOpenGroups] = React.useState<Record<string, boolean>>({})

  const flat = groups.flatMap((group) => group.tasks)
  const total = flat.length
  const doneCount = groups.reduce(
    (sum, group, groupIndex) =>
      sum +
      group.tasks.filter(
        (task) => overrides[`${groupIndex}:${task.label}`] ?? task.done,
      ).length,
    0,
  )
  const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0

  function handleToggle(
    task: SetupGuideTask,
    group: SetupGuideGroup,
    groupIndex: number,
    taskIndex: number,
  ) {
    const key = `${groupIndex}:${task.label}`
    const current = overrides[key] ?? task.done
    const next = !current
    setOverrides((prev) => ({ ...prev, [key]: next }))
    onToggle?.(task, next, group, groupIndex, taskIndex)
  }

  function handleCta(
    task: SetupGuideTask,
    group: SetupGuideGroup,
    groupIndex: number,
    taskIndex: number,
  ) {
    if (task.cta && typeof task.cta === "object") task.cta.onClick?.()
    onTaskCta?.(task, group, groupIndex, taskIndex)
    onCtaClick?.(task, group, groupIndex, taskIndex)
  }

  return (
    <section
      data-slot="setup-guide"
      data-complete-pct={percent}
      data-done-count={doneCount}
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-base font-normal tracking-tight text-foreground">
            {title}
          </h3>
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            {doneCount}/{total} complete
          </span>
        </div>
        {description ? (
          <p className="text-sm font-normal text-muted-foreground">{description}</p>
        ) : null}
        <Progress value={percent} aria-label={title} className="mt-2" />
      </div>

      <div className="flex flex-col gap-3">
        {groups.map((group, groupIndex) => {
          const groupDone = group.tasks.filter(
            (task) => overrides[`${groupIndex}:${task.label}`] ?? task.done,
          ).length
          const groupKey = `${groupIndex}:${group.label}`
          const open = openGroups[groupKey] ?? true
          return (
            <Collapsible
              key={groupKey}
              open={open}
              onOpenChange={(next) =>
                setOpenGroups((prev) => ({ ...prev, [groupKey]: next }))
              }
            >
              <CollapsibleTrigger
                render={
                  <button
                    type="button"
                    className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-left transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none"
                  />
                }
              >
                <CaretDown
                  size={14}
                  weight="light"
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]",
                    open ? "rotate-0" : "-rotate-90",
                  )}
                />
                <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                  {group.label}
                </span>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {groupDone}/{group.tasks.length}
                </span>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ul className="mt-1 flex flex-col">
                  {group.tasks.map((task, taskIndex) => {
                    const done =
                      overrides[`${groupIndex}:${task.label}`] ?? task.done
                    const label = ctaLabel(task.cta)
                    const ctaHref =
                      task.cta && typeof task.cta === "object"
                        ? task.cta.href
                        : undefined
                    return (
                      <li
                        key={`${task.label}-${taskIndex}`}
                        data-done={done || undefined}
                        className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-within:bg-muted/50 motion-reduce:transition-none"
                      >
                        <Checkbox
                          aria-label={task.label}
                          checked={done}
                          onCheckedChange={() =>
                            handleToggle(task, group, groupIndex, taskIndex)
                          }
                        />
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate text-sm font-normal transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                            done
                              ? "text-muted-foreground line-through decoration-muted-foreground/50"
                              : "text-foreground",
                          )}
                        >
                          {task.label}
                        </span>
                        {!done && label ? (
                          ctaHref ? (
                            <Button
                              variant="secondary"
                              size="xs"
                              nativeButton={false}
                              className="min-h-11 shrink-0 active:scale-[0.98]"
                              render={<a href={ctaHref} />}
                              onClick={() =>
                                handleCta(task, group, groupIndex, taskIndex)
                              }
                            >
                              {label}
                            </Button>
                          ) : (
                            <Button
                              variant="secondary"
                              size="xs"
                              className="min-h-11 shrink-0 active:scale-[0.98]"
                              onClick={() =>
                                handleCta(task, group, groupIndex, taskIndex)
                              }
                            >
                              {label}
                            </Button>
                          )
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              </CollapsibleContent>
            </Collapsible>
          )
        })}
      </div>
    </section>
  )
}

export { SetupGuide }
export type { SetupGuideGroup, SetupGuideTask, SetupGuideTaskCta }
