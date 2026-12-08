import { Badge } from "@/components/ui/badge"
import { CheckIcon, OctagonXIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type GateStatus = "pass" | "fail" | "pending"

interface QualityCheck {
  label: string
  status: GateStatus
  detail?: string
}

function QualityGate({
  title = "Quality gate",
  checks,
  className,
}: {
  title?: string
  checks: QualityCheck[]
  className?: string
}) {
  const failed = checks.some((check) => check.status === "fail")
  const pending = checks.some((check) => check.status === "pending")
  const overall: GateStatus = failed ? "fail" : pending ? "pending" : "pass"

  return (
    <div
      data-slot="quality-gate"
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <Badge
          variant="secondary"
          className={cn(
            "font-dotmatrix text-[0.6rem]",
            overall === "pass" && "bg-brand/10 text-brand",
            overall === "fail" && "bg-rx-rose/10 text-rx-rose",
            overall === "pending" && "bg-rx-amber/10 text-rx-amber",
          )}
        >
          {overall.toUpperCase()}
        </Badge>
      </div>
      <ul className="grid gap-2">
        {checks.map((check) => (
          <li key={check.label} className="flex items-center gap-2.5 text-sm">
            {check.status === "pass" ? (
              <CheckIcon className="size-4 shrink-0 text-brand" />
            ) : check.status === "fail" ? (
              <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
            ) : (
              <span aria-hidden className="size-1.5 shrink-0 translate-x-[3px] rounded-full bg-rx-amber" />
            )}
            <span className="min-w-0 flex-1 truncate font-normal text-foreground">
              {check.label}
            </span>
            {check.detail ? (
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {check.detail}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

export { QualityGate }
export type { QualityCheck, GateStatus }
