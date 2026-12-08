import * as React from "react"
import { Check, Terminal, Timer, Warning, X } from "@phosphor-icons/react"
import { useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { cn } from "@/lib/utils"

interface AgentMonitorFinishedStep {
  label: string
  /** tool chip shown next to the finished step, e.g. "edit_file" */
  tool?: string
}

type ApprovalDecision = "pending" | "approved" | "denied"

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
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
  const [decision, setDecision] = React.useState<ApprovalDecision>("pending")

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

  function approve() {
    setDecision("approved")
    onApprove?.()
  }

  function deny() {
    setDecision("denied")
    onDeny?.()
  }

  return (
    <div
      data-slot="agent-monitor"
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted font-dotmatrix text-sm text-foreground"
        >
          {initials(name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{name}</p>
          {role ? <p className="truncate text-xs font-normal text-muted-foreground">{role}</p> : null}
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-brand">
          <span aria-hidden className="size-1.5 rounded-full bg-brand s02-breathe" />
          {status.toUpperCase()}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">Current step</p>
          <span
            role="timer"
            aria-label={`Elapsed ${formatElapsed(elapsed)}`}
            className="inline-flex items-center gap-1.5 font-dotmatrix text-sm text-foreground tabular-nums"
          >
            <Timer weight="light" className="size-3.5 text-muted-foreground" aria-hidden />
            {formatElapsed(elapsed)}
          </span>
        </div>
        <p className="text-sm font-normal text-foreground">{currentStep}</p>
        {currentTool ? (
          <span>
            <Chip variant="muted" className="font-dotmatrix text-[0.65rem]">
              {currentTool}
            </Chip>
          </span>
        ) : null}
      </div>

      {finishedSteps.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-micro">Finished</p>
          <ul className="flex flex-col gap-1.5">
            {finishedSteps.map((step, index) => (
              <li key={`${step.label}-${index}`} className="flex items-center gap-2.5">
                <Check weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
                <span className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                  {step.label}
                </span>
                {step.tool ? (
                  <Chip variant="muted" className="font-dotmatrix text-[0.65rem]">
                    {step.tool}
                  </Chip>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showApproval ? (
        <div className="flex flex-col gap-3 rounded-xl bg-muted/40 p-3">
          <div className="flex items-center gap-2">
            <Warning weight="light" className="size-4 shrink-0 text-rx-amber" aria-hidden />
            <p className="font-dotmatrix text-[0.65rem] tracking-widest text-rx-amber uppercase">
              Awaiting OK
            </p>
          </div>
          {decision === "pending" ? (
            <>
              {approvalTitle ? (
                <p className="text-sm font-normal text-foreground">{approvalTitle}</p>
              ) : null}
              {approvalDescription ? (
                <p className="text-sm font-normal text-muted-foreground">{approvalDescription}</p>
              ) : null}
              {command ? (
                <pre className="flex items-start gap-2 overflow-x-auto rounded-lg bg-muted/60 p-3 font-dotmatrix text-xs text-foreground">
                  <Terminal weight="light" className="mt-px size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="whitespace-pre">{command}</span>
                </pre>
              ) : null}
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={deny} className="flex-1">
                  <X weight="light" className="size-3.5" aria-hidden />
                  Deny
                </Button>
                <Button size="sm" onClick={approve} className="flex-1">
                  <Check weight="light" className="size-3.5" aria-hidden />
                  Approve
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2.5">
              {decision === "approved" ? (
                <Check weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
              ) : (
                <X weight="light" className="size-4 shrink-0 text-rx-rose" aria-hidden />
              )}
              <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                {decision === "approved" ? "Approved" : "Denied"}
                {approvalTitle ? ` · ${approvalTitle}` : ""}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDecision("pending")}
                className="shrink-0 text-muted-foreground"
              >
                Undo
              </Button>
            </div>
          )}
        </div>
      ) : null}

      {(costText !== undefined || tokensSoFar !== undefined || finishedSteps.length > 0) ? (
        <div className="grid grid-cols-3 gap-3">
          {costText !== undefined ? (
            <div className="flex flex-col gap-0.5">
              <span className="text-micro">Cost so far</span>
              <span className="font-dotmatrix text-sm text-foreground tabular-nums">{costText}</span>
            </div>
          ) : (
            <span />
          )}
          {tokensSoFar !== undefined ? (
            <div className="flex flex-col gap-0.5">
              <span className="text-micro">Tokens</span>
              <span className="font-dotmatrix text-sm text-foreground tabular-nums">
                {formatTokens(tokensSoFar)}
              </span>
            </div>
          ) : (
            <span />
          )}
          <div className="flex flex-col gap-0.5">
            <span className="text-micro">Steps done</span>
            <span className="font-dotmatrix text-sm text-foreground tabular-nums">{finishedSteps.length}</span>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { AgentMonitor }
export type { AgentMonitorFinishedStep }
