import * as React from "react"
import { Check, CircleNotch, GitFork } from "@phosphor-icons/react"

import { AgentSurface, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { runForkVariants } from "./run-fork.variants"
import type { RunForkProps, RunForkStatus } from "./run-fork.types"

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

  React.useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function fork() {
    if (disabled || effectiveStatus === "forking") return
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
    <AgentSurface data-slot="run-fork" aria-label={title} className={cn(runForkVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<GitFork size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={description ?? `Branch ${sourceLabel} without disturbing the original run.`}
        right={
          <Badge
            variant={effectiveStatus === "forked" ? "default" : effectiveStatus === "forking" ? "secondary" : "outline"}
            className="font-dotmatrix text-[0.65rem]"
          >
            {effectiveStatus.toUpperCase()}
          </Badge>
        }
      />
      {(sourceBranch || sourceCheckpoint) ? (
        <AgentTelemetryStrip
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
          disabled={disabled || effectiveStatus !== "idle"}
          onChange={(e) => { if (!nameControlled) setInternalName(e.target.value) }}
          className="h-10 w-full rounded-lg border border-border/35 bg-background px-3 font-dotmatrix text-sm font-normal text-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
        />
      </div>
      {effectiveStatus === "forked" ? (
        <div className="flex flex-wrap items-center gap-2">
          <p role="status" className="flex min-w-0 flex-1 items-center gap-2 text-sm font-normal text-foreground">
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
            <span className="truncate">Forked as <span className="font-dotmatrix">{name}</span></span>
          </p>
          <Button variant="ghost" size="sm" onClick={reset} disabled={disabled} className="shrink-0">
            Fork again
          </Button>
        </div>
      ) : (
        <Button onClick={fork} disabled={disabled || effectiveStatus === "forking"} className="min-h-10 gap-1.5 sm:min-h-8" aria-busy={effectiveStatus === "forking"}>
          {effectiveStatus === "forking" ? (
            <>
              <CircleNotch size={16} weight="light" aria-hidden className="motion-safe:animate-spin" />
              Forking…
            </>
          ) : (
            <>
              <GitFork size={16} weight="light" aria-hidden data-icon="inline-start" />
              Fork run
            </>
          )}
        </Button>
      )}
    </AgentSurface>
  )
}

export { RunFork }
