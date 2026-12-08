import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { TaskChecklist, type TaskState } from "@/components/ui/task-checklist"
import { CheckIcon, ChevronLeftIcon } from "@/lib/icons"
import { easeSmooth } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface PlanStep {
  title: string
  detail?: string
  state: TaskState
}

const morphTransition = { ...easeSmooth, duration: 0.25 }

function PlanViewer({
  title,
  goal,
  steps,
  onApprove,
  className,
}: {
  title: string
  goal: string
  steps: PlanStep[]
  onApprove?: () => void
  className?: string
}) {
  const [approved, setApproved] = React.useState(false)

  function approve() {
    setApproved(true)
    onApprove?.()
  }

  return (
    <motion.div
      layout
      data-slot="plan-viewer"
      data-state={approved ? "approved" : "pending"}
      transition={morphTransition}
      className={cn(
        "flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-micro">Plan</p>
        <p className="text-base font-normal text-foreground">{title}</p>
        <p className="text-sm leading-relaxed font-normal text-muted-foreground">
          {goal}
        </p>
      </div>

      <TaskChecklist
        title="Steps"
        steps={steps.map((step, index) => ({
          label: `${String(index + 1).padStart(2, "0")} · ${step.title}`,
          detail: step.detail,
          state: step.state,
        }))}
        className="max-w-none rounded-none bg-transparent p-0 shadow-none"
      />

      <AnimatePresence mode="wait" initial={false}>
        {approved ? (
          <motion.div
            key="approved"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex items-center gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
          >
            <CheckIcon className="size-4 shrink-0 text-brand" />
            <p className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
              Plan approved · {title}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setApproved(false)}
              className="gap-1 text-muted-foreground"
            >
              <ChevronLeftIcon className="size-3.5" />
              Undo
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="pending"
            initial={{ opacity: 0, y: 6, height: "auto" }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: "auto" }}
            transition={morphTransition}
            className="flex items-center justify-end"
          >
            <Button size="sm" onClick={approve}>
              Approve plan
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export { PlanViewer }
export type { PlanStep }
