import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Chip } from "@/components/ui/chip"
import { ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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

const TOOL_DOT: Record<WorkbenchToolStatus, string> = {
  done: "bg-brand",
  running: "bg-rx-amber s02-breathe",
  idle: "bg-muted-foreground/40",
  error: "bg-rx-rose",
}

const TOOL_LABEL: Record<WorkbenchToolStatus, string> = {
  done: "Done",
  running: "Running",
  idle: "Idle",
  error: "Error",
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
}: {
  label: string
  count?: number
  active: boolean
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden
        className={cn("size-1.5 shrink-0 rounded-full", active ? "bg-brand" : "bg-border")}
      />
      <p className={cn("text-micro", active && "text-brand")}>{label}</p>
      {count !== undefined ? (
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
          {count}
        </span>
      ) : null}
    </div>
  )
}

function AgentWorkbench({
  requester,
  agent,
  files = [],
  tools = [],
  output,
  activeStep = "tools",
  title = "Workbench",
  className,
}: {
  requester: { name: string; detail?: string }
  agent: { name: string; role?: string }
  files?: string[]
  tools?: AgentWorkbenchTool[]
  output?: AgentWorkbenchOutput
  activeStep?: WorkbenchStep
  title?: string
  className?: string
}) {
  return (
    <div
      data-slot="agent-workbench"
      className={cn(
        "flex w-full flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        {agent.role ? (
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {agent.role.toUpperCase()}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback className="font-dotmatrix text-xs">
              {initials(requester.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">
              {requester.name}
            </p>
            {requester.detail ? (
              <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                {requester.detail}
              </p>
            ) : null}
          </div>
        </div>

        <span aria-hidden className="flex min-w-8 flex-1 items-center gap-1">
          <span className="h-px flex-1 bg-border/60" />
          <ChevronRightIcon className="size-3.5 shrink-0 text-muted-foreground" />
        </span>

        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand/10 font-dotmatrix text-xs text-brand"
          >
            {initials(agent.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{agent.name}</p>
            {agent.role ? (
              <p className="truncate text-xs font-normal text-muted-foreground">
                {agent.role}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <section aria-label="Files given" className="flex flex-col gap-2.5">
          <ColumnHeader label="Given" count={files.length} active={activeStep === "files"} />
          {files.length ? (
            <div className="flex flex-wrap gap-1.5">
              {files.map((file) => (
                <Chip
                  key={file}
                  variant="secondary"
                  className="font-dotmatrix text-[0.65rem]"
                >
                  {file}
                </Chip>
              ))}
            </div>
          ) : (
            <p className="text-xs font-normal text-muted-foreground">No files given</p>
          )}
        </section>

        <section
          aria-label="Tools"
          className="flex flex-col gap-2.5 border-border/30 max-sm:border-t max-sm:pt-4 sm:border-l sm:pl-4"
        >
          <ColumnHeader label="Tools" count={tools.length} active={activeStep === "tools"} />
          {tools.length ? (
            <div className="flex flex-wrap gap-1.5">
              {tools.map((tool) => {
                const status = tool.status ?? "idle"
                return (
                  <Chip key={tool.name} variant="muted">
                    <span
                      aria-hidden
                      className={cn("size-1.5 shrink-0 rounded-full", TOOL_DOT[status])}
                    />
                    <span className="font-dotmatrix text-[0.65rem]">{tool.name}</span>
                    <span className="sr-only">({TOOL_LABEL[status]})</span>
                  </Chip>
                )
              })}
            </div>
          ) : (
            <p className="text-xs font-normal text-muted-foreground">No tools called yet</p>
          )}
        </section>

        <section
          aria-label="Output"
          className="flex flex-col gap-2.5 border-border/30 max-sm:border-t max-sm:pt-4 sm:border-l sm:pl-4"
        >
          <ColumnHeader label="Output" active={activeStep === "output"} />
          {output ? (
            <div className="rounded-xl bg-muted/50 p-3">
              <p className="truncate text-sm font-normal text-foreground">
                {output.title}
              </p>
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
            <p className="text-xs font-normal text-muted-foreground">
              Waiting for output
            </p>
          )}
        </section>
      </div>
    </div>
  )
}

export { AgentWorkbench }
export type {
  AgentWorkbenchOutput,
  AgentWorkbenchTool,
  WorkbenchStep,
  WorkbenchToolStatus,
}
