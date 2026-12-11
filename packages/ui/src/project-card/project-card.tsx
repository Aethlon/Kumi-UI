import * as React from "react"
import {
  ArrowUpRightIcon as ArrowUpRight,
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
} from "@kumi/icons"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "../avatar/avatar"
import { RadialProgress } from "../radial-progress/radial-progress"
import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

type ProjectCardStatus = "on-track" | "at-risk" | "paused"

interface ProjectCardPerson {
  initials: string
  name?: string
  avatarSrc?: string
}

interface ProjectCardSubtask {
  label: string
  done?: boolean
}

interface ProjectCardLink {
  label: string
  href?: string
}

const STATUS_OPTIONS = [
  { value: "on-track", label: "On track" },
  { value: "at-risk", label: "At risk" },
  { value: "paused", label: "Paused" },
] as const

/* Printed status word + indicator dot, so the status hue is never the only
   signal (INTERACTION-CONTRACT §7). */
const STATUS_META: Record<ProjectCardStatus, { word: string; dot: string }> = {
  "on-track": { word: "On track", dot: "bg-rx-emerald" },
  "at-risk": { word: "At risk", dot: "bg-rx-amber" },
  paused: { word: "Paused", dot: "bg-muted-foreground" },
}

function personParts(person: ProjectCardPerson | string): {
  initials: string
  name?: string
  avatarSrc?: string
} {
  if (typeof person === "string") return { initials: person }
  return person
}

function ProjectCard({
  title,
  subtitle,
  description,
  progress,
  subtasks = [],
  people = [],
  status,
  defaultStatus = "on-track",
  onStatusChange,
  onStatusValueChange,
  links = [],
  href,
  onOpen,
  dueLabel,
  className,
}: {
  title: string
  subtitle?: string
  description?: string
  /** Overall percent. Derived from subtasks when omitted. */
  progress?: number
  subtasks?: ProjectCardSubtask[]
  people?: (ProjectCardPerson | string)[]
  status?: ProjectCardStatus
  defaultStatus?: ProjectCardStatus
  onStatusChange?: (status: ProjectCardStatus) => void
  /** Alias for `onStatusChange`. */
  onStatusValueChange?: (status: ProjectCardStatus) => void
  links?: ProjectCardLink[]
  href?: string
  onOpen?: () => void
  dueLabel?: string
  className?: string
}) {
  const [internalStatus, setInternalStatus] =
    React.useState<ProjectCardStatus>(defaultStatus)
  const currentStatus = status ?? internalStatus
  const statusMeta = STATUS_META[currentStatus]
  /* Detail expansion is an explicit toggle (44px, keyboard + touch), never
     hover-only: subtasks, the status picker and links stay reachable. */
  const [expanded, setExpanded] = React.useState(false)
  const detailId = React.useId()

  const doneCount = subtasks.filter((task) => task.done).length
  const computedProgress =
    progress ??
    (subtasks.length > 0 ? (doneCount / subtasks.length) * 100 : 0)
  const clamped = Math.min(Math.max(computedProgress, 0), 100)

  function handleStatusChange(next: string) {
    const typed = next as ProjectCardStatus
    if (status === undefined) setInternalStatus(typed)
    onStatusChange?.(typed)
    onStatusValueChange?.(typed)
  }

  const visiblePeople = people.slice(0, 3)
  const extraPeople = people.length - visiblePeople.length

  return (
    <article
      data-slot="project-card"
      className={cn(
        "group/project-card flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-[var(--shadow-card)]",
        "transition-[transform,box-shadow] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-safe:hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)] motion-reduce:transition-none",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 [&>div]:items-center">
          <RadialProgress value={clamped} size={56} strokeWidth={5} accent />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-normal tracking-tight text-foreground">
            {href || onOpen ? (
              <a
                href={href}
                onClick={onOpen}
                className="inline-flex min-h-11 items-center rounded-sm outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 truncate text-sm font-normal text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {subtasks.length > 0
                ? `${doneCount}/${subtasks.length} · ${Math.round(clamped)}%`
                : `${Math.round(clamped)}%`}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", statusMeta.dot)} />
              {statusMeta.word}
            </span>
            {dueLabel ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {dueLabel}
              </span>
            ) : null}
          </div>
        </div>
        {people.length > 0 ? (
          <AvatarGroup className="shrink-0 pt-0.5">
            {visiblePeople.map((person, index) => {
              const parts = personParts(person)
              return (
                <Avatar key={`${parts.initials}-${index}`} size="sm" title={parts.name}>
                  {parts.avatarSrc ? (
                    <AvatarImage src={parts.avatarSrc} alt="" />
                  ) : null}
                  <AvatarFallback>{parts.initials}</AvatarFallback>
                </Avatar>
              )
            })}
            {extraPeople > 0 ? (
              <AvatarGroupCount>+{extraPeople}</AvatarGroupCount>
            ) : null}
          </AvatarGroup>
        ) : null}
      </div>

      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={detailId}
        onClick={() => setExpanded((value) => !value)}
        className="-mx-2 inline-flex min-h-11 items-center gap-1.5 self-start rounded-md px-2 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        {expanded ? "Hide details" : "Show details"}
        <CaretDown
          size={14}
          weight="light"
          aria-hidden
          className={cn(
            "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            expanded && "rotate-180",
          )}
        />
      </button>

      {/* Expanded detail: grid-rows trick animates height without a jump,
          driven by the toggle above (never hover alone). */}
      <div
        id={detailId}
        data-slot="project-card-detail"
        data-open={expanded || undefined}
        inert={!expanded || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-3 pt-1">
            {subtasks.length > 0 ? (
              <div className="flex flex-col gap-2">
                <div
                  className="flex gap-1"
                  role="img"
                  aria-label={`${doneCount} of ${subtasks.length} subtasks complete`}
                >
                  {subtasks.map((task, index) => (
                    <span
                      key={`${task.label}-${index}`}
                      title={task.label}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                        task.done ? "bg-brand" : "bg-muted",
                      )}
                    />
                  ))}
                </div>
                <ul className="grid gap-1.5">
                  {subtasks.map((task, index) => (
                    <li
                      key={`${task.label}-${index}`}
                      className="flex items-center gap-2 text-sm font-normal"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded-full",
                          task.done
                            ? "bg-brand/10 text-brand [&_svg]:size-2.5"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {task.done ? (
                          <Check size={10} weight="light" />
                        ) : (
                          <span className="size-1 rounded-full bg-muted-foreground/60" />
                        )}
                      </span>
                      <span
                        className={cn(
                          "min-w-0 flex-1 truncate",
                          task.done
                            ? "text-muted-foreground line-through decoration-muted-foreground/50"
                            : "text-foreground",
                        )}
                      >
                        {task.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <span className="text-micro">Status</span>
              <SegmentedControl
                size="sm"
                options={[...STATUS_OPTIONS]}
                value={currentStatus}
                onValueChange={handleStatusChange}
              />
            </div>

            {links.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href ?? "#"}
                    className="inline-flex min-h-11 items-center gap-1 rounded-sm px-1 text-sm font-normal text-muted-foreground outline-none transition-[color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:size-3.5"
                  >
                    {link.label}
                    <ArrowUpRight size={14} weight="light" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}

export { ProjectCard }
export type {
  ProjectCardStatus,
  ProjectCardPerson,
  ProjectCardSubtask,
  ProjectCardLink,
}
