import { motion } from "motion/react"

import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AgentQueuePriority = "high" | "normal" | "low"

interface AgentQueueWorker {
  id: string
  name: string
  busy?: boolean
  job?: string
  progress?: number
}

interface AgentQueueJob {
  id: string
  label: string
  priority?: AgentQueuePriority
}

const PRIORITY_BADGE: Record<AgentQueuePriority, string> = {
  high: "bg-rx-rose/10 text-rx-rose",
  normal: "bg-muted text-muted-foreground",
  low: "bg-muted/60 text-muted-foreground/70",
}

function initials(name: string) {
  return name
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, value))
}

function AgentQueue({
  workers,
  queue,
  depthHistory = [],
  title = "Agent queue",
  className,
}: {
  workers: AgentQueueWorker[]
  queue: AgentQueueJob[]
  depthHistory?: number[]
  title?: string
  className?: string
}) {
  const busyCount = workers.filter((worker) => worker.busy).length
  const depthMax = Math.max(...depthHistory, queue.length, 1)

  return (
    <div
      data-slot="agent-queue"
      className={cn(
        "flex w-full max-w-3xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {busyCount}/{workers.length} WORKING · {queue.length} QUEUED
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-micro">
            Workers <span className="text-foreground">{workers.length}</span>
          </p>
          <div className="flex flex-col gap-2">
            {workers.map((worker) => {
              const busy = Boolean(worker.busy)
              const progress =
                worker.progress === undefined ? undefined : clampPercent(worker.progress)
              return (
                <div
                  key={worker.id}
                  data-busy={busy || undefined}
                  className="flex items-start gap-2.5 rounded-xl bg-muted/40 p-3 transition-colors duration-200 ease-[var(--ease-snappy)]"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-xs",
                      busy ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {initials(worker.name)}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-normal text-foreground">
                        {worker.name}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 font-dotmatrix text-[0.65rem]",
                          busy ? "text-brand" : "text-muted-foreground",
                        )}
                      >
                        {busy ? "WORKING" : "IDLE"}
                      </span>
                    </div>
                    {busy && worker.job ? (
                      <motion.span
                        layoutId={`agent-queue-job-${worker.job}`}
                        transition={easeSnappy}
                        className="w-fit max-w-full truncate rounded-full bg-brand/10 px-2 py-0.5 font-dotmatrix text-[0.65rem] text-brand"
                      >
                        {worker.job}
                      </motion.span>
                    ) : null}
                    {busy && progress !== undefined ? (
                      <div className="flex items-center gap-2">
                        <div
                          role="progressbar"
                          aria-valuenow={Math.round(progress)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${worker.name} progress`}
                          className="h-1 flex-1 overflow-hidden rounded-full bg-muted"
                        >
                          <div
                            className="h-full rounded-full bg-brand transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {Math.round(progress)}%
                        </span>
                      </div>
                    ) : null}
                    {!busy ? (
                      <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                        READY
                      </span>
                    ) : null}
                  </div>
                </div>
              )
            })}
            {workers.length === 0 ? (
              <p className="text-xs font-normal text-muted-foreground">No workers on shift</p>
            ) : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-micro">
            Queue <span className="text-foreground">{queue.length}</span>
          </p>
          <ol className="flex flex-col gap-1.5">
            {queue.map((job, index) => (
              <motion.li
                key={job.id}
                layout
                layoutId={`agent-queue-job-${job.label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={easeSnappy}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60"
              >
                <span className="w-6 shrink-0 font-dotmatrix text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                  {job.label}
                </span>
                {job.priority ? (
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-1.5 py-0.5 font-dotmatrix text-[0.65rem] uppercase",
                      PRIORITY_BADGE[job.priority],
                    )}
                  >
                    {job.priority}
                  </span>
                ) : null}
              </motion.li>
            ))}
          </ol>
          {queue.length === 0 ? (
            <p className="px-2 py-3 text-xs font-normal text-muted-foreground">
              Queue clear — nothing waiting
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">Depth chart</p>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            NOW <span className="text-brand">{queue.length}</span>
            {depthHistory.length > 0 ? (
              <>
                {" · "}PEAK <span className="text-foreground">{Math.max(...depthHistory)}</span>
              </>
            ) : null}
          </span>
        </div>
        {depthHistory.length > 0 ? (
          <div className="flex h-12 items-end gap-[3px]" aria-hidden>
            {depthHistory.map((value, index) => {
              const isLast = index === depthHistory.length - 1
              const height = Math.max(8, (clampPercent((value / depthMax) * 100) || 8))
              return (
                <span
                  key={`${value}-${index}`}
                  title={`${value} waiting`}
                  className={cn(
                    "min-w-0 flex-1 rounded-t-[2px] transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                    isLast ? "bg-brand" : "bg-foreground/20",
                  )}
                  style={{ height: `${height}%` }}
                />
              )
            })}
          </div>
        ) : (
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            NO DEPTH HISTORY YET
          </p>
        )}
      </div>
    </div>
  )
}

export { AgentQueue }
export type { AgentQueueJob, AgentQueuePriority, AgentQueueWorker }
