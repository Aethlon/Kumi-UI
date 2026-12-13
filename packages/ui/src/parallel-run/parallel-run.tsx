import {
  CheckIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  ClockIcon,
  FileTextIcon,
  GitForkIcon,
  Loader2Icon,
  RefreshCwIcon,
  SearchIcon,
  SettingsIcon,
  TagIcon,
  WarningCircleIcon,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  parallelRunPillVariants,
  parallelRunVariants,
  type ParallelRunVariantProps,
} from "./parallel-run.variants"
import type {
  ParallelRunPhase,
  ParallelRunProps,
  ParallelRunSubStep,
  ParallelRunTask,
} from "./parallel-run.types"

const SUB_STEP_ICONS = {
  search: SearchIcon,
  read: FileTextIcon,
  doc: FileTextIcon,
  retry: RefreshCwIcon,
  price: TagIcon,
  gear: SettingsIcon,
} as const

function formatTokens(tokens: number): string {
  if (tokens >= 1000) return `${Number((tokens / 1000).toFixed(1))}k`
  return String(Math.round(tokens))
}

function activeStepIndex(task: ParallelRunTask): number {
  let index = -1
  task.steps.forEach((step, i) => {
    if (step.state === "active") index = i
  })
  return index
}

function SubStepRow({
  step,
  showShimmer,
  isLast,
}: {
  step: ParallelRunSubStep
  showShimmer: boolean
  isLast: boolean
}) {
  const state = step.state ?? "settled"
  const Icon =
    step.tone === "warning"
      ? WarningCircleIcon
      : (SUB_STEP_ICONS[step.icon ?? "doc"] ?? FileTextIcon)
  const elbowTone =
    step.tone === "warning"
      ? "border-rx-rose/50"
      : state === "active"
        ? "border-brand/60"
        : "border-border/70"

  return (
    <div className="relative pl-5" data-substep-state={state}>
      {/* Tree elbow: rounds from the sub-step rail into this row. */}
      <span
        aria-hidden
        className={cn(
          "absolute top-0 left-[7px] h-2.5 w-2.5 rounded-bl-md border-b border-l",
          elbowTone,
          isLast && "bg-background/70",
        )}
      />
      <div className="flex items-center gap-2">
        <Icon
          size={13}
          weight="light"
          aria-hidden
          className={cn(
            "shrink-0",
            step.tone === "warning"
              ? "text-rx-rose"
              : state === "active" && (step.icon === "read" || step.icon === "doc")
                ? "text-brand"
                : "text-muted-foreground",
          )}
        />
        <p
          className={cn(
            "min-w-0 flex-1 truncate text-xs font-normal transition-[filter,opacity,color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            step.tone === "warning"
              ? "text-rx-rose"
              : state === "pending"
                ? "text-muted-foreground/70"
                : "text-foreground",
            /* In-progress sub-steps arrive blurred and sharpen as they settle. */
            state === "active" && "blur-[0.6px] opacity-70",
            state === "pending" && "opacity-60",
          )}
        >
          {step.label}
        </p>
      </div>
      {state === "active" && showShimmer ? (
        <div
          aria-hidden
          className="relative mt-1.5 h-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="absolute inset-0 -translate-x-full motion-safe:animate-[s02-shimmer_1.6s_ease-in-out_infinite] motion-reduce:translate-x-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, color-mix(in srgb, var(--foreground) 22%, transparent), transparent)",
            }}
          />
        </div>
      ) : null}
    </div>
  )
}

function TaskRow({ task, isLast }: { task: ParallelRunTask; isLast: boolean }) {
  const running = !task.done && task.steps.length > 0
  const activeIndex = activeStepIndex(task)
  const railTone = task.done ? "border-rx-emerald/60" : "border-brand/50"
  const railLineTone = task.done ? "bg-rx-emerald/50" : "bg-brand/40"

  return (
    <div
      className="relative flex gap-2"
      data-task-state={task.done ? "done" : running ? "working" : "pending"}
    >
      {/* Branch rail: vertical violet line with a rounded elbow into the task. */}
      <div aria-hidden className="relative w-6 shrink-0">
        <span
          className={cn(
            "absolute left-[11px] w-px",
            isLast ? "top-0 h-3.5" : "inset-y-0",
            railLineTone,
          )}
        />
        <span
          className={cn(
            "absolute top-0 left-[11px] h-3.5 w-5 rounded-bl-lg border-b border-l",
            railTone,
          )}
        />
      </div>

      <div className={cn("min-w-0 flex-1 pt-0.5", isLast ? "pb-0" : "pb-4")}>
        <div className="flex items-center gap-2.5">
          {task.done ? (
            <CircleCheckIcon
              size={18}
              weight="fill"
              className="shrink-0 text-rx-emerald"
              aria-hidden
            />
          ) : running ? (
            <Loader2Icon
              size={16}
              weight="light"
              className="shrink-0 text-brand motion-safe:animate-spin"
              aria-hidden
            />
          ) : (
            <ClockIcon
              size={16}
              weight="light"
              className="shrink-0 text-muted-foreground"
              aria-hidden
            />
          )}
          <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
            {task.label}
          </p>
          {task.elapsed ? (
            <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {task.elapsed}
            </span>
          ) : null}
          {task.done ? (
            <ChevronRightIcon
              size={14}
              weight="light"
              className="shrink-0 text-muted-foreground"
              aria-hidden
            />
          ) : null}
        </div>

        {task.steps.length > 0 ? (
          <div className="relative mt-2 ml-1 space-y-2">
            <span
              aria-hidden
              className="absolute top-1 bottom-1 left-[7px] w-px bg-border/50"
            />
            {task.steps.map((step, index) => (
              <SubStepRow
                key={step.id}
                step={step}
                showShimmer={index === activeIndex}
                isLast={index === task.steps.length - 1}
              />
            ))}
          </div>
        ) : null}

        {task.done && task.result ? (
          <p className="mt-2 ml-7 flex items-center gap-1.5 text-xs font-normal text-rx-emerald">
            <CheckIcon size={12} weight="light" aria-hidden />
            {task.result}
          </p>
        ) : null}
      </div>
    </div>
  )
}

function ParallelRun({
  title,
  subtitle,
  prompt,
  splitLabel,
  tasks,
  phase,
  answer,
  stats,
  showStop = true,
  onStop,
  className,
  variant,
  size,
  ...props
}: ParallelRunProps & ParallelRunVariantProps) {
  const workingCount = tasks.filter((task) => !task.done && task.steps.length > 0).length
  const allDone = tasks.length > 0 && tasks.every((task) => task.done)

  const resolvedPhase: ParallelRunPhase =
    phase ??
    (allDone
      ? answer
        ? "writing"
        : "done"
      : workingCount > 0
        ? "working"
        : "planning")

  const pillTone =
    resolvedPhase === "done"
      ? "done"
      : resolvedPhase === "stopped"
        ? "stopped"
        : "brand"
  const pillText =
    resolvedPhase === "planning"
      ? "Planning"
      : resolvedPhase === "working"
        ? workingCount > 0
          ? `${workingCount} working`
          : "Working"
        : resolvedPhase === "writing"
          ? "Writing"
          : resolvedPhase === "done"
            ? "Done"
            : "Stopped"

  const resolvedSubtitle =
    subtitle ??
    (tasks.length > 0
      ? `${tasks.length} agent${tasks.length === 1 ? "" : "s"} in parallel`
      : undefined)
  const resolvedSplitLabel =
    splitLabel ??
    `Split into ${tasks.length} parallel task${tasks.length === 1 ? "" : "s"}`

  return (
    <div
      data-slot="parallel-run"
      className={cn(parallelRunVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-foreground text-background"
          >
            <SearchIcon size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">
              {title ?? "Research run"}
            </p>
            {resolvedSubtitle ? (
              <p className="truncate text-xs font-normal text-muted-foreground">
                {resolvedSubtitle}
              </p>
            ) : null}
          </div>
        </div>
        <span className={parallelRunPillVariants({ tone: pillTone })} role="status">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full bg-current",
              resolvedPhase === "working" &&
                "motion-safe:animate-[s02-breathe_1.8s_ease-in-out_infinite]",
            )}
          />
          {pillText}
        </span>
      </div>

      <div className="rounded-xl border border-border/30 bg-background/70 px-3.5 py-3.5 sm:px-4">
        {prompt ? (
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden
              className="mt-[7px] size-1.5 shrink-0 rounded-full bg-foreground"
            />
            <p className="text-sm font-normal text-foreground">{prompt}</p>
          </div>
        ) : null}

        {tasks.length > 0 ? (
          <p className="mt-2 flex items-center gap-1.5 pl-4 text-xs font-normal text-muted-foreground">
            <GitForkIcon size={12} weight="light" aria-hidden className="shrink-0" />
            {resolvedSplitLabel}
          </p>
        ) : null}

        {tasks.length > 0 ? (
          <div className="mt-4">
            {tasks.map((task, index) => (
              <TaskRow key={task.id} task={task} isLast={index === tasks.length - 1} />
            ))}
          </div>
        ) : null}

        {answer ? (
          <div className="mt-4 border-t border-border/25 pt-3">
            {resolvedPhase === "writing" ? (
              <div className="flex items-center gap-2">
                <Loader2Icon
                  size={15}
                  weight="light"
                  className="shrink-0 text-brand motion-safe:animate-spin"
                  aria-hidden
                />
                <p className="text-sm font-normal text-foreground">
                  {answer.heading ?? "Writing answer"}
                </p>
              </div>
            ) : answer.heading ? (
              <p className="text-sm font-normal text-foreground">{answer.heading}</p>
            ) : null}
            {answer.lines.length > 0 ? (
              <ol className="mt-2 space-y-1.5">
                {answer.lines.map((line, index) => (
                  <li
                    key={index}
                    className="s02-list-in flex items-baseline gap-2.5"
                  >
                    <span className="font-dotmatrix text-xs text-brand tabular-nums">
                      {index + 1}
                    </span>
                    <span className="text-sm font-normal text-foreground">{line}</span>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        ) : null}
      </div>

      {stats || showStop ? (
        <div className="flex items-end justify-between gap-3 border-t border-border/25 pt-3">
          {stats ? (
            <div className="flex divide-x divide-border/40">
              <div className="pr-3 sm:pr-4">
                <p className="text-[0.65rem] font-normal tracking-wider text-muted-foreground uppercase">
                  Time
                </p>
                <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                  {stats.time}
                </p>
              </div>
              <div className="px-3 sm:px-4">
                <p className="text-[0.65rem] font-normal tracking-wider text-muted-foreground uppercase">
                  Sources
                </p>
                <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                  {stats.sources}
                </p>
              </div>
              <div className="pl-3 sm:pl-4">
                <p className="text-[0.65rem] font-normal tracking-wider text-muted-foreground uppercase">
                  Tokens
                </p>
                <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                  {formatTokens(stats.tokens)}
                </p>
              </div>
            </div>
          ) : (
            <span />
          )}
          {showStop ? (
            <Button
              type="button"
              size="sm"
              onClick={onStop}
              className="min-h-11 shrink-0 rounded-full px-4 sm:min-h-8"
            >
              {resolvedPhase === "done" || resolvedPhase === "stopped" ? "Reset" : "Stop"}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { ParallelRun }
