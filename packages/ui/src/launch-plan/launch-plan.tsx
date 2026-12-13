import * as React from "react"

import {
  AvatarCatIcon,
  AvatarCurlyIcon,
  AvatarGlassesIcon,
  AvatarGrinIcon,
  AvatarHatIcon,
  AvatarSkyIcon,
  DotsSixVerticalIcon,
  SearchIcon,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  launchPlanStatusVariants,
  launchPlanVariants,
  type LaunchPlanVariantProps,
} from "./launch-plan.variants"
import type {
  LaunchPlanGroup,
  LaunchPlanGroupTone,
  LaunchPlanPriority,
  LaunchPlanProps,
  LaunchPlanStatus,
  LaunchPlanTask,
} from "./launch-plan.types"

const GROUP_DOT: Record<LaunchPlanGroupTone, string> = {
  emerald: "bg-rx-emerald",
  violet: "bg-rx-violet",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  amber: "bg-rx-amber",
}

const AVATAR_ICONS = [
  AvatarSkyIcon,
  AvatarHatIcon,
  AvatarGlassesIcon,
  AvatarCurlyIcon,
  AvatarCatIcon,
  AvatarGrinIcon,
]

function OwnerAvatar({ name }: { name: string }) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  const Icon = AVATAR_ICONS[hash % AVATAR_ICONS.length]
  return (
    <span aria-hidden className="size-8 shrink-0 overflow-hidden rounded-full ring-1 ring-border/40">
      <Icon size={32} weight="light" className="h-full w-full" preserveAspectRatio="xMidYMid slice" />
    </span>
  )
}

function Sparkline({ values }: { values: number[] }) {
  if (!values.length) return <span aria-hidden className="block h-8 w-[84px] lg:border-l lg:border-border/15 lg:pl-3" />
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const points = values
    .map((value, index) => {
      const x = values.length === 1 ? 60 : (index / (values.length - 1)) * 120
      const y = 24 - ((value - min) / range) * 20 - 2
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 28"
      preserveAspectRatio="none"
      className="h-8 w-[84px] shrink-0 lg:border-l lg:border-border/15 lg:pl-3"
    >
      <polyline
        points={points}
        fill="none"
        stroke="var(--rx-orange)"
        strokeWidth={1.75}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

const STATUS_LABEL: Record<LaunchPlanStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  "in-review": "In review",
  blocked: "Blocked",
  done: "Done",
}

function StatusCell({ status, onCycle }: { status: LaunchPlanStatus; onCycle: () => void }) {
  const inner =
    status === "done" ? (
      <span className={launchPlanStatusVariants({ tone: "done" })}>Done</span>
    ) : status === "blocked" ? (
      <span className={launchPlanStatusVariants({ tone: "blocked" })}>Blocked</span>
    ) : status === "in-review" ? (
      <span className={launchPlanStatusVariants({ tone: "review" })}>In review</span>
    ) : (
      <span className="text-xs font-normal whitespace-nowrap text-muted-foreground">
        {STATUS_LABEL[status]}
      </span>
    )
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Status ${STATUS_LABEL[status]}. Activate to change status.`}
      title="Change status"
      className="rounded-full outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      {inner}
    </button>
  )
}

function LaunchPlan({
  title = "Launch plan",
  groups,
  allTeamsLabel = "All teams",
  onOpen,
  onTasksChange,
  className,
  variant,
  size,
  ...props
}: LaunchPlanProps & LaunchPlanVariantProps) {
  const [query, setQuery] = React.useState("")
  const [team, setTeam] = React.useState<string>("all")
  const [internalGroups, setInternalGroups] = React.useState(groups)
  const [dragId, setDragId] = React.useState<string | null>(null)
  const [overGroupId, setOverGroupId] = React.useState<string | null>(null)

  React.useEffect(() => {
    setInternalGroups(groups)
  }, [groups])

  function updateGroups(next: LaunchPlanGroup[]) {
    setInternalGroups(next)
    onTasksChange?.(next)
  }

  function patchTask(taskId: string, patch: Partial<LaunchPlanTask>) {
    updateGroups(
      internalGroups.map((group) => ({
        ...group,
        tasks: group.tasks.map((task) => (task.id === taskId ? { ...task, ...patch } : task)),
      })),
    )
  }

  function cycleStatus(task: LaunchPlanTask) {
    const order: LaunchPlanStatus[] = ["not-started", "in-progress", "in-review", "done", "blocked"]
    const next = order[(order.indexOf(task.status ?? "not-started") + 1) % order.length]
    patchTask(task.id, { status: next })
  }

  function cyclePriority(task: LaunchPlanTask) {
    const order: LaunchPlanPriority[] = ["low", "medium", "high"]
    const next = order[(order.indexOf(task.priority ?? "low") + 1) % order.length]
    patchTask(task.id, { priority: next })
  }

  function moveTask(taskId: string, toGroupId: string) {
    let moved: LaunchPlanTask | undefined
    const without = internalGroups.map((group) => ({
      ...group,
      tasks: group.tasks.filter((task) => {
        if (task.id === taskId) {
          moved = task
          return false
        }
        return true
      }),
    }))
    if (!moved) return
    const task = moved as LaunchPlanTask
    updateGroups(
      without.map((group) =>
        group.id === toGroupId ? { ...group, tasks: [...group.tasks, task] } : group,
      ),
    )
  }

  const normalizedQuery = query.trim().toLowerCase()
  const visibleGroups = internalGroups
    .filter((group) => team === "all" || group.id === team)
    .map((group) => ({
      ...group,
      tasks: group.tasks.filter((task) => {
        if (!normalizedQuery) return true
        return `${task.title} ${task.detail ?? ""} ${task.owner?.name ?? ""} ${task.owner?.email ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery)
      }),
    }))
    .filter((group) => group.tasks.length > 0)

  const hasAny = visibleGroups.length > 0

  return (
    <div
      data-slot="launch-plan"
      className={cn(launchPlanVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5">
        <p className="text-base font-normal text-foreground">{title}</p>
        <div className="relative">
          <select
            value={team}
            onChange={(event) => setTeam(event.target.value)}
            aria-label="Team"
            className="min-h-9 cursor-pointer appearance-none rounded-md bg-transparent pr-6 pl-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&>option]:bg-popover [&>option]:text-foreground"
          >
            <option value="all">{allTeamsLabel}</option>
            {internalGroups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.label}
              </option>
            ))}
          </select>
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 text-[0.6rem] text-muted-foreground"
          >
            ▾
          </span>
        </div>
      </div>

      <div className="relative mx-4 max-w-xs sm:mx-5">
        <SearchIcon
          aria-hidden
          size={15}
          weight="light"
          className="pointer-events-none absolute top-1/2 left-2.5 z-10 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("")
          }}
          placeholder="Search tasks"
          aria-label="Search tasks"
          className="pl-9"
        />
      </div>

      <div
        aria-hidden
        className="mt-2 hidden items-center gap-2.5 border-b border-border/30 px-4 pb-2 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase sm:px-5 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,170px)_96px_60px_84px_52px_52px]"
      >
        <span>Task</span>
        <span className="border-l border-border/15 pl-3">Owner</span>
        <span className="border-l border-border/15 pl-3">Status</span>
        <span className="border-l border-border/15 pl-3">Priority</span>
        <span className="border-l border-border/15 pl-3">Progress</span>
        <span className="border-l border-border/15 pl-3">Due</span>
        <span className="border-l border-border/15 pl-3" />
      </div>

      {hasAny ? (
        visibleGroups.map((group) => (
          <div
            key={group.id}
            data-group-id={group.id}
            onDragOver={(event) => {
              event.preventDefault()
              event.dataTransfer.dropEffect = "move"
              setOverGroupId(group.id)
            }}
            onDragLeave={(event) => {
              if (event.currentTarget === event.target) setOverGroupId(null)
            }}
            onDrop={(event) => {
              event.preventDefault()
              const id = event.dataTransfer.getData("text/plain") || dragId
              if (id) moveTask(id, group.id)
              setOverGroupId(null)
              setDragId(null)
            }}
            className={cn(
              "mt-3 rounded-xl transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              overGroupId === group.id && "bg-brand/5 shadow-[inset_0_0_0_1px_var(--brand)]",
            )}
          >
            <div className="flex items-center gap-2 px-4 pt-2 pb-1.5 sm:px-5">
              <span
                aria-hidden
                className={cn("size-2 rounded-full", GROUP_DOT[group.tone ?? "emerald"])}
              />
              <p className="text-sm font-normal text-foreground">{group.label}</p>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {group.tasks.length}
              </span>
            </div>

            <div className="flex flex-col">
              {group.tasks.map((task: LaunchPlanTask) => (
                <div
                  key={task.id}
                  data-task-id={task.id}
                  draggable
                  onDragStart={(event) => {
                    setDragId(task.id)
                    event.dataTransfer.effectAllowed = "move"
                    event.dataTransfer.setData("text/plain", task.id)
                  }}
                  onDragEnd={() => {
                    setDragId(null)
                    setOverGroupId(null)
                  }}
                  className={cn(
                    "s02-list-in flex flex-wrap items-center gap-x-2.5 gap-y-2 border-b border-border/15 px-4 py-3 transition-[background-color,opacity] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/50 motion-reduce:transition-none sm:px-5 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,170px)_96px_60px_84px_52px_52px]",
                    dragId === task.id && "opacity-40",
                  )}
                >
                  <div className="flex min-w-[140px] flex-1 items-center gap-2 lg:min-w-0">
                    <span
                      aria-hidden
                      className="shrink-0 cursor-grab text-muted-foreground/60 active:cursor-grabbing"
                    >
                      <DotsSixVerticalIcon size={16} weight="light" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm leading-snug font-normal text-foreground">{task.title}</p>
                      {task.detail ? (
                        <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">
                          {task.detail}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {task.owner ? (
                    <div className="flex w-[170px] min-w-0 shrink-0 items-center gap-2.5 lg:w-auto lg:border-l lg:border-border/15 lg:pl-3">
                      <OwnerAvatar name={task.owner.name} />
                      <div className="min-w-0">
                        <p className="truncate text-sm leading-tight font-normal text-foreground">
                          {task.owner.name}
                        </p>
                        {task.owner.email ? (
                          <p className="truncate text-[0.7rem] leading-tight font-normal text-muted-foreground">
                            {task.owner.email}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ) : (
                    <span className="w-[170px] shrink-0 text-xs text-muted-foreground lg:w-auto lg:border-l lg:border-border/15 lg:pl-3">Unassigned</span>
                  )}

                  <div className="w-[100px] shrink-0 lg:w-auto lg:border-l lg:border-border/15 lg:pl-3">
                    <StatusCell status={task.status ?? "not-started"} onCycle={() => cycleStatus(task)} />
                  </div>

                  <div className="w-[60px] shrink-0 lg:w-auto lg:border-l lg:border-border/15 lg:pl-3">
                    {task.priority ? (
                      <button
                        type="button"
                        onClick={() => cyclePriority(task)}
                        aria-label={`Priority ${task.priority === "medium" ? "Medium" : task.priority}. Activate to change priority.`}
                        title="Change priority"
                        className="rounded-md px-1 py-0.5 -ml-1 text-xs font-normal text-muted-foreground capitalize outline-none transition-[color,transform] duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100"
                      >
                        {task.priority === "medium" ? "Medium" : task.priority}
                      </button>
                    ) : null}
                  </div>

                  <Sparkline values={task.progress ?? []} />

                  <div className="w-[52px] shrink-0 lg:w-auto lg:border-l lg:border-border/15 lg:pl-3">
                    {task.due ? (
                      <span className="text-xs font-normal whitespace-nowrap text-muted-foreground">
                        {task.due}
                      </span>
                    ) : null}
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => onOpen?.(task)}
                    aria-label={`Open ${task.title}`}
                    className="min-h-9 shrink-0 sm:min-h-8"
                  >
                    Open
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border/50 px-4 py-10 text-center">
          <p className="text-sm font-normal text-foreground">No tasks match</p>
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setTeam("all")
            }}
            className="inline-flex min-h-9 items-center rounded-md px-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}

export { LaunchPlan }
