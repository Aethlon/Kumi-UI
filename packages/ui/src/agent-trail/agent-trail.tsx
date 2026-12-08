import { motion, useReducedMotion } from "motion/react"
import { Check, Hourglass } from "@phosphor-icons/react"

import { fadeUp, staggerContainer } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AgentTrailStatus = "done" | "running" | "approval" | "pending"

interface AgentTrailSubstep {
  label: string
  status: AgentTrailStatus
  time?: string
}

interface AgentTrailStep {
  label: string
  status: AgentTrailStatus
  time?: string
  substeps?: AgentTrailSubstep[]
}

function SubstepDot({ status }: { status: AgentTrailStatus }) {
  if (status === "running") {
    return <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-brand s02-breathe" />
  }
  if (status === "done") {
    return <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-foreground/30" />
  }
  if (status === "approval") {
    return (
      <span
        aria-hidden
        className="mt-1 flex size-2.5 shrink-0 items-center justify-center rounded-full border border-dashed border-brand bg-brand/10"
      />
    )
  }
  return (
    <span
      aria-hidden
      className="mt-1.5 size-2 shrink-0 rounded-full border border-muted-foreground/40 bg-background"
    />
  )
}

function StepNode({ status }: { status: AgentTrailStatus }) {
  if (status === "done") {
    return (
      <span
        aria-hidden
        className="absolute top-1 left-0 flex size-[15px] items-center justify-center rounded-full bg-foreground/15 text-foreground/70"
      >
        <Check weight="light" className="size-2.5" />
      </span>
    )
  }
  if (status === "running") {
    return (
      <span
        aria-hidden
        className="absolute top-1 left-px size-[13px] rounded-full bg-brand s02-breathe"
      />
    )
  }
  if (status === "approval") {
    return (
      <span
        aria-hidden
        className="absolute top-0.5 left-0 flex size-4 items-center justify-center rounded-full border border-dashed border-brand bg-brand/10 text-brand"
      >
        <Hourglass weight="light" className="size-2.5" />
      </span>
    )
  }
  return (
    <span
      aria-hidden
      className="absolute top-1 left-px size-[13px] rounded-full border border-muted-foreground/40 bg-background"
    />
  )
}

function StepBody({ step }: { step: AgentTrailStep }) {
  return (
    <>
      <StepNode status={step.status} />
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-sm font-normal",
            step.status === "pending" ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {step.label}
        </span>
        {step.status === "approval" ? (
          <span className="mt-0.5 block font-dotmatrix text-xs text-brand">Waiting for approval</span>
        ) : null}
        {step.substeps?.length ? (
          <ul className="mt-2 flex flex-col gap-1.5" aria-label={`Sub-steps of ${step.label}`}>
            {step.substeps.map((substep, index) => (
              <li key={`${substep.label}-${index}`} className="flex items-baseline gap-2.5">
                <SubstepDot status={substep.status} />
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-xs font-normal",
                    substep.status === "pending" ? "text-muted-foreground" : "text-foreground",
                  )}
                >
                  {substep.label}
                </span>
                {substep.time ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {substep.time}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </span>
      {step.time ? (
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">{step.time}</span>
      ) : null}
    </>
  )
}

function AgentTrail({
  steps,
  title,
  className,
}: {
  steps: AgentTrailStep[]
  title?: string
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const doneCount = steps.filter((step) => step.status === "done").length

  const header = title ? (
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-sm font-normal text-foreground">{title}</p>
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {doneCount}/{steps.length} DONE
      </p>
    </div>
  ) : null

  if (reduceMotion) {
    return (
      <div data-slot="agent-trail" className={cn("flex w-full max-w-md flex-col gap-3", className)}>
        {header}
        <ol aria-label="Agent trail" className="relative flex flex-col gap-4 pl-1">
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] border-l border-dotted border-muted-foreground/30" />
          {steps.map((step, index) => (
            <li key={`${step.label}-${index}`} className="relative flex items-baseline gap-3 pl-6">
              <StepBody step={step} />
            </li>
          ))}
        </ol>
      </div>
    )
  }

  return (
    <div data-slot="agent-trail" className={cn("flex w-full max-w-md flex-col gap-3", className)}>
      {header}
      <motion.ol
        aria-label="Agent trail"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative flex flex-col gap-4 pl-1"
      >
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] border-l border-dotted border-muted-foreground/30" />
        {steps.map((step, index) => (
          <motion.li
            key={`${step.label}-${index}`}
            variants={fadeUp}
            className="relative flex items-baseline gap-3 pl-6"
          >
            <StepBody step={step} />
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}

export { AgentTrail }
export type { AgentTrailStatus, AgentTrailStep, AgentTrailSubstep }
