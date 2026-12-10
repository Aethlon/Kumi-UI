import * as React from "react"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Card, CardContent, CardHeader } from "../card/card"
import { Chip } from "../chip/chip"
import { Separator } from "../separator/separator"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type WorkbenchStep = "files" | "tools" | "output"
type WorkbenchToolStatus = "done" | "running" | "idle" | "error"

interface AgentWorkbenchTool {
  name: string
  status?: WorkbenchToolStatus
}

interface AgentWorkbenchOutput {
  title: string
  body?: string
  meta?: string
}

/* Tool state rides on the shared status vocabulary instead of a local dot map. */
const TOOL_STATUS: Record<WorkbenchToolStatus, { status: Status; label: string }> = {
  done: { status: "complete", label: "Done" },
  running: { status: "running", label: "Running" },
  idle: { status: "idle", label: "Idle" },
  error: { status: "error", label: "Error" },
}

function initials(name: string) {
  return name
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function ColumnHeader({
  label,
  count,
  active,
  onSelect,
}: {
  label: string
  count?: number
  active: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-active={active || undefined}
      onClick={onSelect}
      className="flex min-h-11 w-full items-center gap-2 rounded-lg px-1 py-0.5 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-8"
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 shrink-0 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
          active ? "scale-125 bg-brand" : "bg-border",
        )}
      />
      <span
        className={cn(
          "text-micro truncate transition-colors duration-200 ease-[var(--ease-snappy)]",
          active && "text-brand",
        )}
      >
        {label}
      </span>
      {count !== undefined ? (
        <Badge
          key={count}
          variant="outline"
          className="s02-pop-in ml-auto font-dotmatrix text-[0.65rem] tabular-nums"
        >
          {count}
        </Badge>
      ) : null}
    </button>
  )
}

function AgentWorkbench({
  requester,
  agent,
  files = [],
  tools = [],
  output,
  activeStep,
  defaultActiveStep = "tools",
  onStepChange,
  title = "Workbench",
  className,
}: {
  requester: { name: string; detail?: string }
  agent: { name: string; role?: string }
  files?: string[]
  tools?: AgentWorkbenchTool[]
  output?: AgentWorkbenchOutput
  /** Controlled active column; omit to let the component manage it. */
  activeStep?: WorkbenchStep
  /** Initial column when uncontrolled. */
  defaultActiveStep?: WorkbenchStep
  onStepChange?: (step: WorkbenchStep) => void
  title?: string
  className?: string
}) {
  const [internalStep, setInternalStep] = React.useState<WorkbenchStep>(defaultActiveStep)
  const currentStep = activeStep ?? internalStep

  function selectStep(step: WorkbenchStep) {
    if (activeStep === undefined) setInternalStep(step)
    onStepChange?.(step)
  }

  return (
    <Card data-slot="agent-workbench" size="sm" className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">{title}</p>
          {agent.role ? (
            <p className="font-dotmatrix text-xs text-muted-foreground">
              {agent.role.toUpperCase()}
            </p>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar>
              <AvatarFallback className="font-dotmatrix text-xs">
                {initials(requester.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">{requester.name}</p>
              {requester.detail ? (
                <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {requester.detail}
                </p>
              ) : null}
            </div>
          </div>

          <span aria-hidden className="flex min-w-8 flex-1 items-center gap-1">
            <Separator className="flex-1" />
            <ChevronRightIcon className="size-3.5 shrink-0 text-muted-foreground" />
          </span>

          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar>
              <AvatarFallback className="bg-foreground font-dotmatrix text-xs text-background">
                {initials(agent.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">{agent.name}</p>
              {agent.role ? (
                <p className="truncate text-xs font-normal text-muted-foreground">{agent.role}</p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <section aria-label="Files given" className="flex min-w-0 flex-1 flex-col gap-2.5">
            <ColumnHeader
              label="Given"
              count={files.length}
              active={currentStep === "files"}
              onSelect={() => selectStep("files")}
            />
            {files.length ? (
              <div key={files.join("|")} className="s02-list-in flex flex-wrap gap-1.5">
                {files.map((file) => (
                  <Chip key={file} variant="secondary" className="font-dotmatrix text-[0.65rem]">
                    {file}
                  </Chip>
                ))}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">No files given</p>
            )}
          </section>

          <Separator className="sm:hidden" />
          <Separator orientation="vertical" className="max-sm:hidden" />

          <section aria-label="Tools" className="flex min-w-0 flex-1 flex-col gap-2.5">
            <ColumnHeader
              label="Tools"
              count={tools.length}
              active={currentStep === "tools"}
              onSelect={() => selectStep("tools")}
            />
            {tools.length ? (
              <div key={tools.map((t) => `${t.name}:${t.status ?? "idle"}`).join("|")} className="s02-list-in flex flex-wrap gap-1.5">
                {tools.map((tool) => {
                  const state = TOOL_STATUS[tool.status ?? "idle"]
                  return (
                    <Chip key={tool.name} variant="muted" className="transition-colors duration-200 ease-[var(--ease-snappy)]">
                      <StatusIndicator
                        status={state.status}
                        label={state.label}
                        showLabel={false}
                        className="[&>span:first-child]:size-1.5"
                      />
                      <span className="font-dotmatrix text-[0.65rem]">{tool.name}</span>
                    </Chip>
                  )
                })}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">No tools called yet</p>
            )}
          </section>

          <Separator className="sm:hidden" />
          <Separator orientation="vertical" className="max-sm:hidden" />

          <section aria-label="Output" className="flex min-w-0 flex-1 flex-col gap-2.5">
            <ColumnHeader
              label="Output"
              active={currentStep === "output"}
              onSelect={() => selectStep("output")}
            />
            {output ? (
              <div key={output.title} className="s02-pop-in rounded-xl bg-muted/50 p-3">
                <p className="truncate text-sm font-normal text-foreground">{output.title}</p>
                {output.body ? (
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed font-normal text-muted-foreground">
                    {output.body}
                  </p>
                ) : null}
                {output.meta ? (
                  <p className="mt-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {output.meta}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">Waiting for output</p>
            )}
          </section>
        </div>
      </CardContent>
    </Card>
  )
}

export { AgentWorkbench }
export type {
  AgentWorkbenchOutput,
  AgentWorkbenchTool,
  WorkbenchStep,
  WorkbenchToolStatus,
}
