import * as React from "react"
import { Timer } from "@phosphor-icons/react"
import { motion, useReducedMotion } from "motion/react"

import { ApprovalCard } from "../approval-card/approval-card"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Card, CardContent, CardHeader } from "../card/card"
import { Chip } from "../chip/chip"
import { Separator } from "../separator/separator"
import { Stat } from "../stat/stat"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { TaskChecklist } from "../task-checklist/task-checklist"
import { easeSnappy } from "@kumi/ui/motion"
import { TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface AgentMonitorFinishedStep {
  label: string
  /** tool chip shown next to the finished step, e.g. "edit_file" */
  tool?: string
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

const STATUS_KEYS: Status[] = [
  "online",
  "busy",
  "running",
  "idle",
  "offline",
  "paused",
  "error",
  "complete",
]

/* The public `status` prop is a free label; map it onto the shared status
   vocabulary so the dot never invents its own colour. */
function toStatus(value: string): Status {
  const key = value.toLowerCase() as Status
  return STATUS_KEYS.includes(key) ? key : "idle"
}

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function formatTokens(tokens: number): string {
  if (tokens >= 1000) return `${(tokens / 1000).toFixed(1).replace(/\.0$/, "")}k`
  return `${Math.round(tokens)}`
}

function AgentMonitor({
  name,
  role,
  status = "Running",
  currentStep,
  currentTool,
  elapsedSeconds = 0,
  live = true,
  costSoFar,
  tokensSoFar,
  finishedSteps = [],
  approvalTitle,
  approvalDescription,
  command,
  onApprove,
  onDeny,
  className,
}: {
  name: string
  role?: string
  status?: string
  currentStep: string
  currentTool?: string
  /** starting value for the elapsed timer */
  elapsedSeconds?: number
  /** when false (or under reduced motion) the timer stays static */
  live?: boolean
  costSoFar?: number | string
  tokensSoFar?: number
  finishedSteps?: AgentMonitorFinishedStep[]
  approvalTitle?: string
  approvalDescription?: string
  command?: string
  onApprove?: () => void
  onDeny?: () => void
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [elapsed, setElapsed] = React.useState(elapsedSeconds)

  React.useEffect(() => {
    if (!live || reduceMotion) return
    const timer = window.setInterval(() => {
      setElapsed((current) => current + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [live, reduceMotion])

  const showApproval = Boolean(command || approvalTitle || approvalDescription)
  const costText =
    costSoFar === undefined
      ? undefined
      : typeof costSoFar === "number"
        ? `$${costSoFar.toFixed(2)}`
        : costSoFar

  return (
    <Card data-slot="agent-monitor" size="sm" className={cn("w-full max-w-md", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback className="font-dotmatrix text-xs">{initials(name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-normal text-foreground">{name}</p>
            {role ? (
              <p className="truncate text-xs font-normal text-muted-foreground">{role}</p>
            ) : null}
          </div>
          <StatusIndicator
            status={toStatus(status)}
            label={status}
            className="shrink-0 text-xs"
          />
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5 rounded-lg bg-muted/35 p-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-micro">Current step</p>
            <span
              role="timer"
              aria-label={`Elapsed ${formatElapsed(elapsed)}`}
              className="inline-flex items-center gap-1.5 font-dotmatrix text-sm text-foreground tabular-nums"
            >
              {live && !reduceMotion ? (
                <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-rx-sky" />
              ) : null}
              <Timer weight="light" className="size-3.5 text-muted-foreground" aria-hidden />
              <motion.span
                key={elapsed}
                data-slot="agent-monitor-timer"
                initial={reduceMotion ? false : { opacity: 0.35, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                transition={easeSnappy}
                className="inline-block"
              >
                {formatElapsed(elapsed)}
              </motion.span>
            </span>
          </div>
          <p className="text-sm font-normal text-foreground">{currentStep}</p>
          {currentTool ? (
            <Chip variant="muted" className="w-fit font-dotmatrix text-[0.65rem]">
              {currentTool}
            </Chip>
          ) : null}
        </div>

        {finishedSteps.length > 0 ? (
          <>
            <Separator />
            <TaskChecklist
              variant="plain"
              title="Finished"
              steps={finishedSteps.map((step) => ({
                label: step.label,
                state: "done" as const,
                detail: step.tool,
              }))}
            />
          </>
        ) : null}

        <div
          data-slot="agent-monitor-approval"
          data-open={showApproval || undefined}
          inert={!showApproval}
          aria-hidden={!showApproval}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            showApproval ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <Separator />
            <div className="mt-3 flex flex-col gap-2 rounded-lg bg-rx-amber/[0.04] p-2.5 shadow-[inset_2px_0_0_var(--rx-amber)]">
              <span className="text-micro inline-flex items-center gap-1.5 text-foreground">
                <TriangleAlertIcon className="size-3.5 text-rx-amber" aria-hidden />
                Awaiting OK
              </span>
              <ApprovalCard
                variant="plain"
                title={approvalTitle ?? "Approve the next action"}
                description={approvalDescription}
                command={command}
                onApprove={onApprove}
                onDeny={onDeny}
              />
            </div>
          </div>
        </div>

        {costText !== undefined ||
        tokensSoFar !== undefined ||
        finishedSteps.length > 0 ? (
          <div className="grid grid-cols-3 divide-x divide-border/30 rounded-lg border border-border/30 bg-muted/25">
            <Stat label="Cost so far" value={costText ?? "—"} className="px-2.5 py-2" />
            <Stat
              label="Tokens"
              value={tokensSoFar !== undefined ? formatTokens(tokensSoFar) : "—"}
              className="px-2.5 py-2"
            />
            <Stat label="Steps done" value={finishedSteps.length} className="px-2.5 py-2" />
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}

export { AgentMonitor }
export type { AgentMonitorFinishedStep }
