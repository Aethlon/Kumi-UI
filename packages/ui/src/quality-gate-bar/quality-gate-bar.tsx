import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import {
  CircleCheckIcon as CheckCircle,
  ListChecksIcon as ListChecks,
  MinusIcon as Minus,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const qualityGateBarVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type QualityGateBarVariantProps = VariantProps<typeof qualityGateBarVariants>

const FILL_TONE = {
  brand: "bg-brand",
  foreground: "bg-foreground",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/50",
} as const

type MeterTone = keyof typeof FILL_TONE


export type QualityGateStatus = "pass" | "fail" | "pending"

export interface QualityGate {
  /** Stable gate id. */
  id: string
  /** Gate name, e.g. "Unit tests". */
  label: string
  /** Gate outcome. */
  status: QualityGateStatus
  /** Optional detail value, e.g. "1,204 passed". */
  detail?: string
}

export interface QualityGateBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  label?: string
  /** Gates in display order. */
  gates: QualityGate[]
}
const GATE_ICON = {
  pass: CheckCircle,
  fail: XCircle,
  pending: Minus,
} as const

const GATE_CLASS = {
  pass: "text-rx-emerald",
  fail: "text-rx-rose",
  pending: "text-muted-foreground",
} as const

function QualityGateBar({
  label = "Quality gates",
  gates,
  variant,
  size,
  className,
  ...props
}: QualityGateBarProps & QualityGateBarVariantProps) {
  const passed = gates.filter((gate) => gate.status === "pass").length
  const failed = gates.filter((gate) => gate.status === "fail").length
  const fillTone: MeterTone = failed > 0 ? "rose" : "brand"
  const meterValue = passed
  const meterMax = Math.max(gates.length, 1)
  const meterLabel = label
  const meterValueText = `${passed} of ${gates.length} quality gates passing${failed > 0 ? `, ${failed} failing` : ""}`
  const tickPercent = undefined

  return (
    <div
      data-slot="quality-gate-bar"
      data-tone={fillTone}
      data-passed={passed}
      data-failed={failed}
      className={cn(qualityGateBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ListChecks size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {passed}/{gates.length} PASS
        </p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={meterValue}
        min={0}
        max={meterMax}
        aria-label={meterLabel}
        aria-valuetext={meterValueText}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_TONE[fillTone], "motion-reduce:transition-none [&>span]:hidden")}
          />
          {tickPercent !== undefined ? (
            <span
              aria-hidden
              className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
              style={{ left: `${tickPercent}%` }}
            />
          ) : null}
        </ProgressTrack>
      </ProgressPrimitive.Root>
      {gates.length > 0 ? (
        <ul className="grid gap-1">
          {gates.map((gate) => {
            const Icon = GATE_ICON[gate.status]
            return (
              <li key={gate.id} data-status={gate.status} className="flex min-h-8 min-w-0 items-center gap-2 rounded-lg bg-muted/35 px-2.5 py-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
                <span key={gate.status} className="s02-check-pop flex shrink-0">
                  <Icon size={15} weight="light" aria-hidden className={cn("shrink-0", GATE_CLASS[gate.status])} />
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-normal text-foreground">{gate.label}</span>
                <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                  {gate.status === "pass" ? "Pass" : gate.status === "fail" ? "Fail" : "Pending"}
                </span>
                {gate.detail ? (
                  <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    {gate.detail}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No quality gates configured.</p>
      )}
    </div>
  )
}
export { QualityGateBar }
