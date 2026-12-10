import * as React from "react"
import { ExecutionControls } from "../execution-controls/execution-controls"
import { TaskChecklist, type TaskStep } from "../task-checklist/task-checklist"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "../timeline/timeline"
import { ToolCall, type ToolCallStatus } from "../tool-call/tool-call"
import { cn } from "@kumi/utils"

interface AgentRunTimelineTool {
  name: string
  status: ToolCallStatus
  duration?: string
}

interface AgentRunTimelineEvent {
  time: string
  title: string
  description?: string
  tool?: AgentRunTimelineTool
}

interface AgentRunTimelineProgress {
  done: number
  total: number
}

function AgentRunTimeline({
  runId,
  events,
  progress,
  onPause,
  onResume,
  onCancel,
  onRetry,
  className,
}: {
  runId: string
  events: AgentRunTimelineEvent[]
  progress: AgentRunTimelineProgress
  onPause?: () => void
  onResume?: () => void
  onCancel?: () => void
  onRetry?: () => void
  className?: string
}) {
  const [runStatus, setRunStatus] = React.useState<"running" | "paused" | "cancelled">("running")
  const total = Math.max(0, Math.trunc(progress.total))
  const done = Math.min(total, Math.max(0, Math.trunc(progress.done)))

  const progressSteps: TaskStep[] = Array.from(
    { length: total },
    (_, index) => ({
      label: `Step ${index + 1}`,
      state:
        index < done
          ? "done"
          : index === done && done < total && runStatus === "running"
            ? "running"
            : "pending",
    }),
  )

  return (
    <div
      data-slot="agent-run-timeline"
      data-state={runStatus}
      className={cn(
        "flex w-full min-w-0 max-w-xl flex-col gap-5 rounded-2xl bg-card p-3 shadow-[var(--shadow-card)] sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid min-w-0 gap-0.5">
          <span className="text-micro flex items-center gap-1.5" aria-live="polite">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                runStatus === "running" && "bg-rx-sky s02-breathe",
                runStatus === "paused" && "bg-rx-amber",
                runStatus === "cancelled" && "bg-rx-rose",
              )}
            />
            Run ·{" "}
            <span
              key={runStatus}
              className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {runStatus}
            </span>
          </span>
          <span className="min-w-0 truncate font-dotmatrix text-sm text-foreground">
            {runId}
          </span>
        </div>
        <ExecutionControls
          initialState="running"
          onPause={() => {
            setRunStatus("paused")
            onPause?.()
          }}
          onResume={() => {
            setRunStatus("running")
            onResume?.()
          }}
          onCancel={() => {
            setRunStatus("cancelled")
            onCancel?.()
          }}
          onRetry={() => {
            setRunStatus("running")
            onRetry?.()
          }}
        />
      </div>

      {events.length > 0 ? (
        /* Tighter rail indent on small screens so the content column (and
           the tool-call pills inside it) keeps usable width at ~390px;
           the sm: classes restore the desktop rhythm. */
        <Timeline className="s02-list-in pl-3 after:left-[5px] sm:pl-6 sm:after:left-[7px]">
          {events.map((event, index) => {
            const isLast = index === events.length - 1
            const toolStatus = event.tool?.status
            const isRunning =
              toolStatus === "running" ||
              (!toolStatus && isLast && done < total)
            const isComplete =
              toolStatus === "complete" || (!toolStatus && !isRunning)

            return (
              <TimelineItem
                key={`${event.time}-${event.title}-${index}`}
                className="min-w-0 gap-2.5 sm:gap-4"
              >
                <TimelineMarker
                  {...(isRunning ? { "data-running": true } : {})}
                  {...(isComplete ? { "data-complete": true } : {})}
                />
                <TimelineContent className="min-w-0 flex-1">
                  <TimelineTime className="whitespace-nowrap">
                    {event.time}
                  </TimelineTime>
                  <TimelineTitle>{event.title}</TimelineTitle>
                  {event.description ? (
                    <TimelineDescription>
                      {event.description}
                    </TimelineDescription>
                  ) : null}
                  {event.tool ? (
                    <ToolCall
                      name={event.tool.name}
                      status={event.tool.status}
                      duration={event.tool.duration}
                      className="mt-1 max-w-none"
                    />
                  ) : null}
                </TimelineContent>
              </TimelineItem>
            )
          })}
        </Timeline>
      ) : (
        <p className="s02-pop-in text-sm font-normal text-muted-foreground">
          No events yet.
        </p>
      )}

      {total > 0 ? (
        <TaskChecklist
          title="Progress"
          steps={progressSteps}
          className="max-w-none rounded-none bg-transparent p-0 shadow-none"
        />
      ) : null}
    </div>
  )
}

export { AgentRunTimeline }
export type {
  AgentRunTimelineEvent,
  AgentRunTimelineProgress,
  AgentRunTimelineTool,
}
