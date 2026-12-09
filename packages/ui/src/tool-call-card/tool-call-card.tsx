import * as React from "react"
import { ArrowClockwise, CaretDown, Check, Copy, Warning } from "@phosphor-icons/react"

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
  onRetry,
  className,
}: {
  calls: ToolCallCardItem[]
  onRetry?: (id: string) => void
  className?: string
}) {
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>({})
  const [copiedId, setCopiedId] = React.useState<string | null>(null)

  const doneCount = calls.filter((c) => c.status === "complete").length

  function copyPayload(id: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => {})
    setCopiedId(id)
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1200)
  }

  return (
    <div
      data-slot="tool-call-card"
      className={cn("grid w-full max-w-lg gap-2", className)}
    >
      {calls.length > 1 ? (
        <div className="flex items-center justify-between px-1 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
          <span>TOOL GROUP</span>
          <span className="tabular-nums">
            {doneCount}/{calls.length} COMPLETE
          </span>
        </div>
      ) : null}

      {calls.map((call) => {
        const open = Boolean(openIds[call.id])
        return (
          <div
            key={call.id}
            className="overflow-hidden rounded-xl bg-card shadow-[var(--shadow-surface)]"
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIds((p) => ({ ...p, [call.id]: !p[call.id] }))}
              className="flex min-h-11 w-full items-center gap-2.5 px-3 py-2 text-left transition-colors hover:bg-muted/40 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {call.status === "running" ? (
                <Spinner className="size-3.5 shrink-0" />
              ) : call.status === "error" ? (
                <Warning size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
              ) : (
                <Check size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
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
                  "shrink-0 text-muted-foreground transition-transform duration-200",
                  open && "rotate-180",
                )}
                aria-hidden
              />
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]",
              )}
              inert={!open}
            >
              <div className="overflow-hidden">
                <div className="grid gap-2.5 border-t border-border/25 px-3 py-2.5">
                  {call.args ? (
                    <div>
                      <p className="text-micro mb-1">Arguments</p>
                      <pre className="overflow-x-auto rounded-lg bg-muted/45 p-2.5 font-dotmatrix text-xs text-muted-foreground">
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
                          className="h-6 gap-1 px-1.5 font-dotmatrix text-[0.6rem]"
                        >
                          {copiedId === call.id ? <Check size={11} weight="light" /> : <Copy size={11} weight="light" />}
                          {copiedId === call.id ? "Copied" : "Copy"}
                        </Button>
                      </div>
                      <pre className="overflow-x-auto rounded-lg bg-muted/45 p-2.5 font-dotmatrix text-xs text-foreground">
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
                        className="gap-1"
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
  )
}

export { ToolCallCard }
export type { ToolCallCardItem }
