import { motion, useReducedMotion } from "motion/react"
import { CheckIcon as Check, HandIcon as Hand, ListChecksIcon as ListChecks } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { LatticeLoader } from "../lattice-loader/lattice-loader"
import { fadeUp } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

type AgentTrailStatus = "done" | "running" | "approval" | "pending"

interface AgentTrailSubstep {
  label: string
  status?: AgentTrailStatus
}

interface AgentTrailStep {
  label: string
  status?: AgentTrailStatus
  time?: string
  substeps?: AgentTrailSubstep[]
}

function StepGlyph({ status }: { status: AgentTrailStatus }) {
  if (status === "running") {
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full border border-rx-sky/50 bg-rx-sky/10 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        <LatticeLoader grid={3} size="sm" tone="sky" />
      </span>
    )
  }
  if (status === "done") {
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-rx-emerald text-white transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        <Check size={10} weight="bold" aria-hidden />
      </span>
    )
  }
  if (status === "approval") {
    return (
      <span className="grid size-5 shrink-0 place-items-center rounded-full border border-dashed border-rx-amber bg-rx-amber/12 text-rx-amber">
        <Hand size={10} weight="light" aria-hidden className="s02-breathe" />
      </span>
    )
  }
  return (
    <span className="grid size-5 shrink-0 place-items-center rounded-full border border-border/65 bg-card transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none" />
  )
}

function StepRow({ step }: { step: AgentTrailStep }) {
  const status = step.status ?? "pending"
  return (
    <div
      data-status={status}
      className="flex w-full items-start gap-3 rounded-lg px-1 py-0.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/25"
    >
      <div className="relative z-10 mt-0.5 shrink-0">
        <StepGlyph status={status} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <p
              className={cn(
                "text-sm leading-snug",
                status === "pending" ? "text-muted-foreground" : "text-foreground",
              )}
            >
              {step.label}
            </p>
            {status === "running" ? (
              <span className="rounded bg-rx-sky/12 px-1.5 py-0.5 font-dotmatrix text-[0.58rem] text-rx-sky uppercase">
                Editing
              </span>
            ) : status === "approval" ? (
              <span className="rounded border border-rx-amber/35 bg-rx-amber/12 px-1.5 py-0.5 font-dotmatrix text-[0.58rem] text-rx-amber uppercase">
                Approval
              </span>
            ) : null}
          </div>
          {step.time ? (
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {step.time}
            </span>
          ) : null}
        </div>
        {step.substeps && step.substeps.length > 0 ? (
          <ul className="s02-list-in mt-2 grid gap-1.5 border-l border-rx-sky/35 pl-3.5">
            {step.substeps.map((sub, i) => {
              const s = sub.status ?? "pending"
              return (
                <li
                  key={`${sub.label}-${i}`}
                  data-status={s}
                  className="flex min-h-11 items-center justify-between gap-2 text-xs text-muted-foreground sm:min-h-0"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 shrink-0 rounded-full",
                        s === "done" && "bg-rx-emerald",
                        s === "running" && "bg-rx-sky s02-breathe",
                        s === "pending" && "bg-muted-foreground/40",
                      )}
                    />
                    <span className={cn("truncate", s === "running" && "text-foreground")}>
                      {sub.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-dotmatrix text-[0.58rem] uppercase">
                    {s}
                  </span>
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    </div>
  )
}

function AgentTrail({
  steps,
  title = "Run trail",
  subtitle,
  showTelemetry = true,
  className,
}: {
  steps: AgentTrailStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const doneCount = steps.filter((s) => s.status === "done").length
  const approvalCount = steps.filter((s) => s.status === "approval").length
  const runningCount = steps.filter((s) => s.status === "running").length

  const List = reduceMotion ? "ol" : motion.ol
  /* 50ms per step keeps the whole cascade at or under 300ms. */
  const trailStagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  }

  return (
    <AgentSurface
      data-slot="agent-trail"
      data-motion={reduceMotion ? "reduced" : "full"}
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={approvalCount > 0 ? "waiting" : runningCount > 0 ? "running" : "done"}
            label={approvalCount > 0 ? "Needs approval" : runningCount > 0 ? "Running" : "Complete"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Steps", value: steps.length },
            { label: "Done", value: doneCount },
            { label: "Waiting", value: approvalCount },
          ]}
        />
      ) : null}

      <List
        aria-label="Agent trail"
        {...(!reduceMotion
          ? { variants: trailStagger, initial: "hidden", animate: "visible" }
          : {})}
        className="relative grid gap-3.5 pl-0.5"
      >
        {steps.map((step, index) => {
          // Center-to-center connector: glyph is size-5 inside px-1/py-0.5 with mt-0.5 wrapper, so its center is 14px right / 14px down; +0.875rem crosses the gap-3.5 row gap.
          const connector =
            index < steps.length - 1 ? (
              <span aria-hidden data-rail className="absolute top-3.5 left-[13.5px] h-[calc(100%+0.875rem)] w-px bg-rx-sky/35" />
            ) : null
          return reduceMotion ? (
            <li key={`${step.label}-${index}`} className="relative">
              {connector}
              <StepRow step={step} />
            </li>
          ) : (
            <motion.li key={`${step.label}-${index}`} variants={fadeUp} className="relative">
              {connector}
              <StepRow step={step} />
            </motion.li>
          )
        })}
      </List>
    </AgentSurface>
  )
}

export { AgentTrail }
export type { AgentTrailStatus, AgentTrailStep, AgentTrailSubstep }
