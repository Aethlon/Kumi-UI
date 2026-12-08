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
  const total = Math.max(0, Math.trunc(progress.total))
  const done = Math.min(total, Math.max(0, Math.trunc(progress.done)))

  const progressSteps: TaskStep[] = Array.from(
    { length: total },
    (_, index) => ({
      label: `Step ${index + 1}`,
      state:
        index < done
          ? "done"
          : index === done && done < total
            ? "running"
            : "pending",
    }),
  )

  return (
    <div
      data-slot="agent-run-timeline"
      className={cn(
        "flex w-full max-w-xl flex-col gap-5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid gap-0.5">
          <span className="text-micro">Run</span>
          <span className="font-dotmatrix text-sm text-foreground">{runId}</span>
        </div>
        <ExecutionControls
          initialState="running"
          onPause={onPause}
          onResume={onResume}
          onCancel={onCancel}
          onRetry={onRetry}
        />
      </div>

      {events.length > 0 ? (
        <Timeline>
          {events.map((event, index) => {
            const isLast = index === events.length - 1
            const toolStatus = event.tool?.status
            const isRunning =
              toolStatus === "running" ||
              (!toolStatus && isLast && done < total)
            const isComplete =
              toolStatus === "complete" || (!toolStatus && !isRunning)

            return (
              <TimelineItem key={`${event.time}-${event.title}-${index}`}>
                <TimelineMarker
                  {...(isRunning ? { "data-running": true } : {})}
                  {...(isComplete ? { "data-complete": true } : {})}
                />
                <TimelineContent>
                  <TimelineTime>{event.time}</TimelineTime>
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
        <p className="text-sm font-normal text-muted-foreground">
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
