import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@/lib/icons"
import { easeSmooth } from "@/lib/motion"
import { cn } from "@/lib/utils"

type ApprovalState = "pending" | "approved" | "denied"
type Risk = "low" | "medium" | "high"

const RISK_LABEL: Record<Risk, string> = {
  low: "LOW RISK",
  medium: "MEDIUM RISK",
  high: "HIGH RISK",
}

const morphTransition = { ...easeSmooth, duration: 0.25 }

function ApprovalCard({
  title,
  description,
  command,
  risk = "medium",
  onApprove,
  onDeny,
  onUndo,
  className,
}: {
  title: string
  description?: string
  command?: string
  risk?: Risk
  onApprove?: () => void
  onDeny?: () => void
  onUndo?: () => void
  className?: string
}) {
  const [state, setState] = React.useState<ApprovalState>("pending")

  function approve() {
    setState("approved")
    onApprove?.()
  }

  function deny() {
    setState("denied")
    onDeny?.()
  }

  function undo() {
    setState("pending")
    onUndo?.()
  }

  const approved = state === "approved"

  return (
    <motion.div
      layout
      data-slot="approval-card"
      data-state={state}
      transition={morphTransition}
      className={cn("w-full max-w-md", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "pending" ? (
          <motion.div
            key="pending"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-normal text-foreground">{title}</p>
              <Badge
                variant="secondary"
                className={cn(
                  "font-dotmatrix text-[0.65rem]",
                  risk === "high" && "bg-rx-rose/10 text-rx-rose",
                  risk === "medium" && "bg-rx-amber/10 text-rx-amber",
                )}
              >
                {RISK_LABEL[risk]}
              </Badge>
            </div>
            {description ? (
              <p className="text-sm font-normal text-muted-foreground">{description}</p>
            ) : null}
            {command ? (
              <pre className="overflow-x-auto rounded-lg bg-muted/60 p-3 font-dotmatrix text-xs text-foreground">
                {command}
              </pre>
            ) : null}
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={deny} className="flex-1">
                Deny
              </Button>
              <Button size="sm" onClick={approve} className="flex-1">
                Approve
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={state}
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex w-full max-w-md items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            {approved ? (
              <CheckIcon className="size-4 shrink-0 text-brand" />
            ) : (
              <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
            )}
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              {approved ? "Approved" : "Denied"} · {title}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              className="gap-1 text-muted-foreground"
            >
              <ChevronLeftIcon className="size-3.5" />
              Undo
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { ApprovalCard }
export type { ApprovalState, Risk }
