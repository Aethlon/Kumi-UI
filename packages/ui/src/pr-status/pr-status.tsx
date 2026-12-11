import {
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  MinusIcon as Minus,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { prStatusVariants, type PrStatusVariantProps } from "./pr-status.variants"
import type { PrStatusCheck, PrStatusCheckState, PrStatusProps } from "./pr-status.types"

const STATE_LABEL: Record<PrStatusCheckState, string> = {
  pass: "passed",
  fail: "failed",
  running: "running",
  pending: "pending",
  skipped: "skipped",
}

function StateIcon({ state }: { state: PrStatusCheckState }) {
  const common = "size-4 shrink-0"
  switch (state) {
    case "pass":
      return (
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-emerald/15">
          <CheckCircle size={16} weight="light" aria-hidden className={common} />
        </span>
      )
    case "fail":
      return (
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-rose/15">
          <XCircle size={16} weight="light" aria-hidden className={common} />
        </span>
      )
    case "running":
      return (
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-sky/15 text-rx-sky">
          <CircleNotch size={16} weight="light" aria-hidden className={cn(common, "motion-safe:animate-spin")} />
        </span>
      )
    case "skipped":
      return (
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground">
          <Minus size={16} weight="light" aria-hidden className={common} />
        </span>
      )
    default:
      return (
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-rx-amber/10 text-rx-amber">
          <Clock size={16} weight="light" aria-hidden className={common} />
        </span>
      )
  }
}

function PrStatus({
  checks,
  title = "Checks",
  onRerun,
  variant,
  density,
  className,
  ...props
}: PrStatusProps & PrStatusVariantProps) {
  const passed = checks.filter((c) => c.state === "pass").length
  const failed = checks.filter((c) => c.state === "fail").length
  const running = checks.filter((c) => c.state === "running").length
  const overall = failed > 0 ? "failing" : running > 0 ? "running" : passed === checks.length && checks.length > 0 ? "passing" : "pending"

  return (
    <div data-slot="pr-status" data-overall={overall} className={cn(prStatusVariants({ variant, density }), className)} {...props}>
      <div className="flex items-center gap-2" aria-live="polite">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        <Badge
          variant={overall === "passing" ? "default" : overall === "failing" ? "destructive" : "outline"}
          className="shrink-0 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)]"
        >
          {overall}
        </Badge>
        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {passed}/{checks.length} passed
        </span>
      </div>

      {checks.length === 0 ? (
        <p className="mt-3 text-sm font-normal text-muted-foreground">No checks reported yet.</p>
      ) : (
        <ul className="s02-list-in mt-3 flex flex-col divide-y divide-border/35" aria-label={title}>
          {checks.map((check: PrStatusCheck) => (
            <li
              key={check.id}
              data-state={check.state}
              className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-1 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/30"
            >
              <span
                key={check.state}
                data-state={check.state}
                className="shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)_both]"
              >
                <StateIcon state={check.state} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-normal text-foreground">{check.name}</span>
                {check.detail ? (
                  <span className="block truncate text-xs font-normal text-muted-foreground">{check.detail}</span>
                ) : null}
              </span>
              <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {STATE_LABEL[check.state]}
                {check.duration ? ` · ${check.duration}` : ""}
              </span>
            </li>
          ))}
        </ul>
      )}

      {onRerun ? (
        <div className="mt-3 flex justify-end">
          <Button type="button" size="sm" variant="secondary" onClick={onRerun} className="max-sm:min-h-11">
            Re-run checks
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { PrStatus }
