import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
  CopyIcon as Copy,
  TriangleAlertIcon as Warning,
  WrenchIcon as Wrench,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Spinner } from "../spinner/spinner"
import { cn } from "@kumi/utils"

interface ToolCallCardItem {
  id: string
  name: string
  status: "running" | "complete" | "error"
  duration: string
  summary?: string
  args?: string
  result?: string
}

function ToolCallCard({
  calls,
  title = "Tool invocations",
  onRetry,
  className,
}: {
  calls: ToolCallCardItem[]
  title?: string
  onRetry?: (id: string) => void
  className?: string
}) {
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>({})
  const [copiedId, setCopiedId] = React.useState<string | null>(null)

  const doneCount = calls.filter((c) => c.status === "complete").length
  const errorCount = calls.filter((c) => c.status === "error").length
  const runningCount = calls.filter((c) => c.status === "running").length

  function copyPayload(id: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1200)
  }

  return (
    <section
      data-slot="tool-call-card"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-2.5 rounded-2xl bg-card p-3.5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      {calls.length > 1 ? (
        <>
          <AgentSurfaceHeader
            icon={<Wrench size={15} weight="light" className="text-foreground" aria-hidden />}
            title={title}
            right={
              <AgentStatusPill
                status={errorCount > 0 ? "failed" : runningCount > 0 ? "running" : "done"}
                label={`${doneCount}/${calls.length} Complete`}
                className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              />
            }
          />
          <AgentTelemetryStrip
            cells={[
              { label: "Calls", value: calls.length },
              { label: "Done", value: doneCount },
              { label: "Errors", value: errorCount },
            ]}
          />
        </>
      ) : null}

      <div className="s02-list-in grid gap-2">
        {calls.map((call) => {
          const open = Boolean(openIds[call.id])
          return (
            <div
              key={call.id}
              data-call-id={call.id}
              data-state={open ? "open" : "closed"}
              data-status={call.status}
              className={cn(
                "overflow-hidden rounded-xl bg-muted/35 shadow-[var(--shadow-surface)] transition-shadow duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                call.status === "error" && "shadow-[inset_2px_0_0_var(--rx-rose)]",
              )}
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIds((p) => ({ ...p, [call.id]: !p[call.id] }))}
                className="flex min-h-11 w-full items-center gap-2.5 px-3 py-2 text-left transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/55 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted/70 motion-reduce:transition-none"
              >
                {call.status === "running" ? (
                  <span className="flex size-3.5 shrink-0 items-center justify-center text-rx-sky">
                    <Spinner className="size-3.5" />
                  </span>
                ) : call.status === "error" ? (
                  <Warning size={14} weight="light" className="shrink-0 animate-[s02-item-in_0.24s_var(--ease-snappy)_both] text-rx-rose motion-reduce:animate-none" aria-hidden />
                ) : (
                  <span className="s02-check-pop flex size-3.5 shrink-0 items-center justify-center rounded-full bg-rx-emerald/14 text-rx-emerald ring-1 ring-rx-emerald/25">
                    <Check size={10} weight="light" aria-hidden />
                  </span>
                )}
                <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
                  {call.name}
                  {call.summary ? (
                    <span className="font-sans text-muted-foreground"> · {call.summary}</span>
                  ) : null}
                </span>
                <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {call.duration}
                </span>
                <CaretDown
                  size={13}
                  weight="light"
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    open && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>

              <div
                data-slot="tool-call-reveal"
                data-state={open ? "open" : "closed"}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
                inert={!open}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-2.5 border-t border-border/25 px-3 py-2.5">
                    {call.args ? (
                      <div>
                        <p className="text-micro mb-1">Arguments</p>
                        <pre className="overscroll-contain overflow-x-auto rounded-lg bg-card p-2.5 font-dotmatrix text-xs text-muted-foreground">
                          {call.args}
                        </pre>
                      </div>
                    ) : null}
                    {call.result ? (
                      <div>
                        <div className="mb-1 flex items-center justify-between">
                          <p className="text-micro">Result</p>
                          <Button
                            size="xs"
                            variant="ghost"
                            onClick={() => copyPayload(call.id, call.result ?? "")}
                            className="h-6 gap-1 px-1.5 font-dotmatrix text-[0.6rem] max-sm:min-h-11"
                          >
                            <span key={copiedId === call.id ? "copied" : "copy"} className="s02-check-pop inline-flex">
                              {copiedId === call.id ? <Check size={11} weight="light" /> : <Copy size={11} weight="light" />}
                            </span>
                            <span aria-live="polite">{copiedId === call.id ? "Copied" : "Copy"}</span>
                          </Button>
                        </div>
                        <pre className="overscroll-contain overflow-x-auto rounded-lg bg-card p-2.5 font-dotmatrix text-xs text-foreground">
                          {call.result}
                        </pre>
                      </div>
                    ) : null}
                    {call.status === "error" && onRetry ? (
                      <div className="flex justify-end">
                        <Button
                          size="xs"
                          variant="secondary"
                          onClick={() => onRetry(call.id)}
                          className="gap-1 max-sm:min-h-11"
                        >
                          <ArrowClockwise size={12} weight="light" />
                          Retry call
                        </Button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { ToolCallCard }
export type { ToolCallCardItem }
