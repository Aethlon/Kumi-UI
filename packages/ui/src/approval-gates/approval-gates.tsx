import * as React from "react"
import { ArrowCounterClockwise, Check, PencilSimple, X } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

interface ApprovalGateItem {
  id: string
  tool: string
  action: string
  args: string
  risk?: "low" | "medium" | "high"
}

function ApprovalGates({
  gates: initialGates,
  title = "Approval gates",
  onResolve,
  className,
}: {
  gates: ApprovalGateItem[]
  title?: string
  onResolve?: (id: string, decision: "approved" | "rejected" | "edited", editedArgs?: string) => void
  className?: string
}) {
  const [gates, setGates] = React.useState(initialGates)
  const [editing, setEditing] = React.useState(false)
  const [draftArgs, setDraftArgs] = React.useState(initialGates[0]?.args ?? "")

  const top = gates[0]

  React.useEffect(() => {
    setDraftArgs(top?.args ?? "")
    setEditing(false)
  }, [top?.id, top?.args])

  function decide(decision: "approved" | "rejected" | "edited") {
    if (!top) return
    onResolve?.(top.id, decision, decision === "edited" ? draftArgs : undefined)
    setGates((prev) => prev.slice(1))
  }

  return (
    <section
      data-slot="approval-gates"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {gates.length} QUEUED
        </span>
      </div>

      {top ? (
        <div className="relative pb-2">
          {gates.length > 1 ? (
            <div aria-hidden className="mx-3 h-2 translate-y-1 rounded-t-lg bg-muted/40" />
          ) : null}
          <div
            key={top.id}
            className="s02-pop-in flex flex-col gap-3 rounded-xl bg-muted/50 p-3.5 shadow-[var(--shadow-surface)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {top.tool}
                </span>
                <p className="mt-0.5 text-sm font-normal text-foreground">{top.action}</p>
              </div>
              {top.risk ? (
                <Badge variant="outline" className="shrink-0 font-dotmatrix text-[0.65rem] uppercase">
                  {top.risk} RISK
                </Badge>
              ) : null}
            </div>

            {editing ? (
              <Textarea
                value={draftArgs}
                onChange={(e) => setDraftArgs(e.target.value)}
                rows={3}
                aria-label="Edit arguments"
                className="font-dotmatrix text-xs"
              />
            ) : (
              <pre className="overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs text-muted-foreground">
                {top.args}
              </pre>
            )}

            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => decide("rejected")}
                className="min-h-10 gap-1 sm:min-h-8"
              >
                <X size={13} weight="light" aria-hidden />
                Reject
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditing((v) => !v)}
                className="min-h-10 gap-1 sm:min-h-8"
              >
                <PencilSimple size={13} weight="light" aria-hidden />
                {editing ? "Preview" : "Modify"}
              </Button>
              <Button
                size="sm"
                onClick={() => decide(editing ? "edited" : "approved")}
                className="min-h-10 gap-1 sm:min-h-8"
              >
                <Check size={13} weight="light" aria-hidden />
                {editing ? "Save & OK" : "Approve"}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl bg-muted/35 px-3 py-4 text-xs text-muted-foreground">
          <span>All gates cleared</span>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setGates(initialGates)}
            className="gap-1"
          >
            <ArrowCounterClockwise size={12} weight="light" />
            Replay stack
          </Button>
        </div>
      )}
    </section>
  )
}

export { ApprovalGates }
export type { ApprovalGateItem }
