import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Avatar, AvatarFallback, AvatarImage } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { TaskAssignee, TaskAssignmentProps } from "./task-assignment.types"
import {
  taskAssignmentVariants,
  type TaskAssignmentVariantProps,
} from "./task-assignment.variants"

const AVAILABILITY_META: Record<NonNullable<TaskAssignee["availability"]>, { label: string; className: string }> = {
  available: { label: "Available", className: "bg-rx-emerald/12 text-rx-emerald" },
  busy: { label: "Busy", className: "bg-rx-amber/12 text-rx-amber" },
  offline: { label: "Offline", className: "bg-muted text-muted-foreground" },
}

/* Indicator hue per availability; a printed or sr-only word always carries it too. */
const AVAILABILITY_DOT: Record<NonNullable<TaskAssignee["availability"]>, string> = {
  available: "bg-rx-emerald",
  busy: "bg-rx-amber",
  offline: "bg-muted-foreground/50",
}

function initialsFor(assignee: TaskAssignee): string {
  if (assignee.initials) return assignee.initials
  return assignee.name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

function AssigneeAvatar({
  assignee,
  size,
}: {
  assignee: TaskAssignee
  size: "sm" | "default"
}) {
  return (
    <Avatar size={size} aria-hidden>
      {assignee.avatarUrl ? <AvatarImage src={assignee.avatarUrl} alt="" /> : null}
      <AvatarFallback>{initialsFor(assignee)}</AvatarFallback>
    </Avatar>
  )
}

function TaskAssignment({
  taskTitle,
  taskId,
  assignees,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  label = "Assignee",
  disabled,
  variant,
  size,
  className,
  ...props
}: TaskAssignmentProps & TaskAssignmentVariantProps) {
  const [internalValue, setInternalValue] = React.useState<string | null>(defaultValue)
  const value = valueProp !== undefined ? valueProp : internalValue
  const selected = assignees.find((assignee) => assignee.id === value)
  const avatarSize = size === "sm" ? "sm" : "default"
  const availability = selected?.availability ?? "offline"
  const availabilityMeta = AVAILABILITY_META[availability]

  function select(next: string | null, assignee?: TaskAssignee) {
    if (valueProp === undefined) setInternalValue(next)
    onValueChange?.(next, assignee)
  }

  return (
    <section
      data-slot="task-assignment"
      aria-label={taskTitle ?? label}
      data-assignee={value ?? undefined}
      className={cn(taskAssignmentVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-micro">{label}</p>
          {taskTitle ? (
            <p className="min-w-0 truncate text-sm font-normal text-foreground">
              {taskTitle}
              {taskId ? (
                <span className="ml-2 font-dotmatrix text-[0.68rem] text-muted-foreground">
                  {taskId}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
        {selected ? (
          <Badge
            key={availability}
            variant="outline"
            className={cn(
              availabilityMeta.className,
              "transition-colors duration-200 ease-[var(--ease-snappy)] [animation:s02-item-in_200ms_var(--ease-snappy)]",
            )}
          >
            {availabilityMeta.label}
          </Badge>
        ) : null}
      </div>

      <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border/25 bg-muted/25 px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)]">
        {selected ? (
          <AssigneeAvatar assignee={selected} size={avatarSize} />
        ) : (
          <Avatar size={avatarSize} aria-hidden>
            <AvatarFallback>—</AvatarFallback>
          </Avatar>
        )}
        <div className="flex min-w-0 flex-1 flex-col" key={value ?? "unassigned"}>
          <span className="truncate text-sm font-normal text-foreground [animation:s02-item-in_240ms_var(--ease-snappy)]">
            {selected ? selected.name : "Unassigned"}
          </span>
          <span className="truncate text-xs font-normal text-muted-foreground [animation:s02-item-in_240ms_var(--ease-snappy)]">
            {selected
              ? (selected.role ?? "Ready to receive tasks")
              : "Pick an assignee below"}
          </span>
        </div>
        {selected ? (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            disabled={disabled}
            onClick={() => select(null)}
            aria-label="Unassign task"
            className="min-h-11 shrink-0 sm:min-h-6"
          >
            Unassign
          </Button>
        ) : null}
      </div>

      {assignees.length === 0 ? (
        <p className="s02-pop-in rounded-lg border border-dashed border-border/35 px-3 py-3 text-sm font-normal text-muted-foreground">
          No assignees available.
        </p>
      ) : (
        <div className="s02-list-in grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2" role="group" aria-label="Choose assignee">
          {assignees.map((assignee) => {
            const isSelected = assignee.id === value
            const optionDisabled = disabled || assignee.availability === "offline"
            return (
              <button
                key={assignee.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Assign to ${assignee.name}`}
                disabled={optionDisabled}
                onClick={() => select(assignee.id, assignee)}
                className={cn(
                  "flex min-h-11 min-w-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left outline-none transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
                  isSelected
                    ? "border-border/60 bg-accent text-accent-foreground shadow-[var(--shadow-surface)]"
                    : "border-border/25 bg-transparent hover:bg-accent/70 hover:text-accent-foreground",
                )}
              >
                <AssigneeAvatar assignee={assignee} size="sm" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="flex min-w-0 items-center gap-1.5">
                    {assignee.availability ? (
                      <>
                        <span
                          aria-hidden
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            AVAILABILITY_DOT[assignee.availability],
                          )}
                        />
                        <span className="sr-only">{assignee.availability}</span>
                      </>
                    ) : null}
                    <span className="truncate text-sm font-normal">{assignee.name}</span>
                  </span>
                  <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {assignee.availability === "offline"
                      ? "offline"
                      : assignee.load === undefined
                        ? (assignee.role ?? "ready")
                        : assignee.load === 0
                          ? "idle"
                          : `${assignee.load} ${assignee.load === 1 ? "task" : "tasks"}`}
                  </span>
                </span>
                {isSelected ? (
                  <Check size={16} weight="light" aria-hidden className="shrink-0 text-brand s02-check-pop" />
                ) : null}
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}

export { TaskAssignment }
