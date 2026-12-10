import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { delegationPanelVariants, type DelegationPanelVariantProps } from "./delegation-panel.variants"
import type { DelegationPanelProps, DelegatedTaskStatus } from "./delegation-panel.types"

const STATUS_TONE: Record<DelegatedTaskStatus, { word: string; className: string }> = {
  queued: { word: "queued", className: "text-muted-foreground" },
  running: { word: "running", className: "text-rx-sky" },
  done: { word: "done", className: "text-rx-emerald" },
  blocked: { word: "blocked", className: "text-rx-amber" },
}

/**
 * Tasks delegated to agents/people, each with an assignee and a written
 * status. Running tasks carry a mini progress bar; the header summarises
 * done/total in dotmatrix type. Titles are buttons only when `onSelectTask`
 * is provided.
 */
function DelegationPanel({
  title = "Delegated work",
  from,
  tasks,
  onSelectTask,
  variant,
  className,
}: DelegationPanelProps & DelegationPanelVariantProps) {
  const done = tasks.filter((task) => task.status === "done").length

  return (
    <section
      data-slot="delegation-panel"
      aria-label={title}
      className={cn(delegationPanelVariants({ variant }), className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {from ? (
            <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground">
              delegated by {from}
            </p>
          ) : null}
        </div>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          <span
            key={done}
            className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
          >
            {done}/{tasks.length} done
          </span>
        </p>
      </div>

      {tasks.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-2">
          {tasks.map((task) => {
            const status = STATUS_TONE[task.status]
            const progress = Math.min(100, Math.max(0, task.progress ?? 0))
            const titleNode = onSelectTask ? (
              <button
                type="button"
                onClick={() => onSelectTask(task.id)}
                className="min-h-11 min-w-0 flex-1 truncate rounded text-left text-sm font-normal text-foreground outline-none transition-[color,opacity,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] active:opacity-70 sm:min-h-0 motion-reduce:transition-none"
              >
                {task.title}
              </button>
            ) : (
              <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                {task.title}
              </span>
            )

            return (
              <li
                key={task.id}
                data-slot="delegation-row"
                data-status={task.status}
                className="flex flex-col gap-1.5 rounded-lg border border-border/35 bg-background/60 px-2.5 py-2 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/50 focus-within:bg-muted/50 motion-reduce:transition-none"
              >
                <div className="flex items-center gap-2">
                  {titleNode}
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {task.assignee}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 gap-1 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      status.className,
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "size-1 rounded-full bg-current",
                        task.status === "running" && "s02-breathe",
                      )}
                    />
                    {status.word}
                  </Badge>
                </div>
                {task.status === "running" ? (
                  <div className="motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
                    <Progress
                      value={progress}
                      aria-label={`${task.title}: ${progress}% complete`}
                    />
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]">
          Nothing delegated yet.
        </p>
      )}
    </section>
  )
}

export { DelegationPanel }
