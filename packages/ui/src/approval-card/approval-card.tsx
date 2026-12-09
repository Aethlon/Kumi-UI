import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent } from "../card/card"
import { CheckIcon, ChevronLeftIcon, OctagonXIcon } from "@kumi/icons"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type ApprovalState = "pending" | "approved" | "denied"
type Risk = "low" | "medium" | "high"

const RISK_LABEL: Record<Risk, string> = {
  low: "LOW RISK",
  medium: "MEDIUM RISK",
  high: "HIGH RISK",
}

/* Risk is carried by the badge variant (monochrome, destructive = muted),
   never by a colored surface; the label spells the level out too. */
const RISK_VARIANT: Record<Risk, "outline" | "secondary" | "destructive"> = {
  low: "outline",
  medium: "secondary",
  high: "destructive",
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
  variant = "card",
  className,
}: {
  title: string
  description?: string
  command?: string
  risk?: Risk
  onApprove?: () => void
  onDeny?: () => void
  onUndo?: () => void
  /** "plain" drops the Card chrome for embedding inside another surface. */
  variant?: "card" | "plain"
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

  const prompt = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{title}</p>
        <Badge variant={RISK_VARIANT[risk]} className="shrink-0 font-dotmatrix text-[0.65rem]">
          {RISK_LABEL[risk]}
        </Badge>
      </div>
      {description ? (
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      ) : null}
      {command ? (
        <pre className="overflow-x-auto rounded-lg bg-muted/50 p-3 font-dotmatrix text-xs text-foreground">
          {command}
        </pre>
      ) : null}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Button variant="secondary" size="sm" onClick={deny} className="min-h-10 flex-1 sm:min-h-8">
          Deny
        </Button>
        <Button size="sm" onClick={approve} className="min-h-10 flex-1 sm:min-h-8">
          Approve
        </Button>
      </div>
    </>
  )

  return (
    <motion.div
      layout
      data-slot="approval-card"
      data-state={state}
      transition={morphTransition}
      className={cn("w-full", variant === "card" && "max-w-md", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "pending" ? (
          <motion.div
            key="pending"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={morphTransition}
          >
            {variant === "card" ? (
              <Card data-slot="approval-card-panel" size="sm" className="w-full">
                <CardContent className="flex flex-col gap-3">{prompt}</CardContent>
              </Card>
            ) : (
              <div className="flex flex-col gap-3 rounded-xl bg-muted/40 p-3">{prompt}</div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={state}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={morphTransition}
            className="flex w-full items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            {approved ? (
              <CheckIcon className="size-4 shrink-0 text-foreground" />
            ) : (
              <OctagonXIcon className="size-4 shrink-0 text-muted-foreground" />
            )}
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              {approved ? "Approved" : "Denied"} · {title}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              className="shrink-0 gap-1 text-muted-foreground"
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
