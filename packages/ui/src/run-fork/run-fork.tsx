import * as React from "react"
import { CheckIcon as Check, Loader2Icon as CircleNotch, GitForkIcon as GitFork } from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { runForkVariants } from "./run-fork.variants"
import type { RunForkProps, RunForkStatus } from "./run-fork.types"

const STATUS_TONE: Record<RunForkStatus, string> = {
  idle: "text-muted-foreground",
  forking: "text-rx-sky ring-1 ring-rx-sky/25",
  forked: "text-rx-emerald ring-1 ring-rx-emerald/25",
}

function RunFork({
  sourceLabel = "This run",
  sourceBranch,
  sourceCheckpoint,
  title = "Fork run",
  description,
  branchName,
  defaultBranchName = "fork-1",
  disabled = false,
  status,
  defaultStatus = "idle",
  onFork,
  onForked,
  density = "comfortable",
  className,
}: RunForkProps) {
  const inputId = React.useId()
  const [internalStatus, setInternalStatus] = React.useState<RunForkStatus>(defaultStatus)
  const [internalName, setInternalName] = React.useState(defaultBranchName)
  const timerRef = React.useRef<number | undefined>(undefined)
  const controlled = status !== undefined
  const effectiveStatus = controlled ? status : internalStatus
  const nameControlled = branchName !== undefined
  const name = (nameControlled ? branchName : internalName).trim() || "fork-1"
  const forking = effectiveStatus === "forking"
  const forked = effectiveStatus === "forked"

  React.useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function fork() {
    if (disabled || forking) return
    if (!controlled) setInternalStatus("forking")
    onFork?.(name)
    timerRef.current = window.setTimeout(() => {
      if (!controlled) setInternalStatus("forked")
      onForked?.(name)
    }, 900)
  }

  function reset() {
    if (!controlled) setInternalStatus("idle")
  }

  return (
    <AgentSurface
      data-slot="run-fork"
      data-status={effectiveStatus}
      aria-label={title}
      className={cn(runForkVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={
          <GitFork
            size={16}
            weight="light"
            aria-hidden
            className="text-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          />
        }
        title={title}
        subtitle={description ?? `Branch ${sourceLabel} without disturbing the original run.`}
        right={
          <Badge
            variant="outline"
            className={cn(
              "font-dotmatrix text-[0.65rem] transition-[color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_TONE[effectiveStatus],
            )}
          >
            <span
              key={effectiveStatus}
              className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {effectiveStatus.toUpperCase()}
            </span>
          </Badge>
        }
      />
      {(sourceBranch || sourceCheckpoint) ? (
        <AgentTelemetryStrip
          className="s02-list-in"
          cells={[
            { label: "Source", value: sourceLabel },
            ...(sourceBranch ? [{ label: "Branch", value: sourceBranch }] : []),
            ...(sourceCheckpoint ? [{ label: "Checkpoint", value: sourceCheckpoint }] : []),
          ]}
        />
      ) : null}
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-xs font-normal text-muted-foreground">
          New branch name
        </label>
        <input
          id={inputId}
          value={nameControlled ? branchName : internalName}
          disabled={disabled || forking || forked}
          onChange={(e) => { if (!nameControlled) setInternalName(e.target.value) }}
          className="h-10 w-full rounded-lg border border-border/35 bg-background px-3 font-dotmatrix text-sm font-normal text-foreground outline-none transition-[border-color,box-shadow,background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60 max-sm:h-11"
        />
      </div>
      <Button
        onClick={forked ? reset : fork}
        disabled={disabled || forking}
        aria-busy={forking}
        variant={forked ? "ghost" : "default"}
        className="min-h-10 gap-1.5 max-sm:min-h-11 sm:min-h-8"
      >
        {forking ? (
          <>
            <CircleNotch size={16} weight="light" aria-hidden className="motion-safe:animate-spin text-rx-sky" />
            Forking…
          </>
        ) : forked ? (
          <>
            <GitFork size={16} weight="light" aria-hidden data-icon="inline-start" />
            Fork again
          </>
        ) : (
          <>
            <GitFork size={16} weight="light" aria-hidden data-icon="inline-start" />
            Fork run
          </>
        )}
      </Button>

      {/* Forked outcome: always mounted, revealed with grid rows so the exit is
          a tween too, and inert while collapsed so it never traps focus. */}
      <div
        data-slot="run-fork-result"
        data-open={forked ? "" : undefined}
        aria-hidden={!forked}
        inert={!forked}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          forked ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p
            role="status"
            className={cn(
              "flex min-w-0 items-center gap-2 pt-0.5 text-sm font-normal text-foreground",
              forked && "motion-safe:animate-[s02-item-in_220ms_var(--ease-snappy)_both] motion-reduce:animate-none",
            )}
          >
            <Check
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-rx-emerald motion-safe:animate-[s02-check-pop_280ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            />
            <span className="truncate">Forked as <span className="font-dotmatrix">{name}</span></span>
          </p>
        </div>
      </div>
    </AgentSurface>
  )
}

export { RunFork }
