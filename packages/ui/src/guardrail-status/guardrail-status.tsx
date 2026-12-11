import { Badge } from "../badge/badge"
import { CheckIcon, OctagonXIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type GuardrailStatusKind = "pass" | "blocked" | "warn"

interface GuardrailCheck {
  label: string
  status: GuardrailStatusKind
  detail?: string
}

function GuardrailStatus({
  checks,
  title = "Guardrails",
  className,
}: {
  checks: GuardrailCheck[]
  title?: string
  className?: string
}) {
  const blocked = checks.some((check) => check.status === "blocked")
  const warned = !blocked && checks.some((check) => check.status === "warn")

  return (
    <div
      data-slot="guardrail-status"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <Badge
          variant="secondary"
          className={cn(
            "font-dotmatrix text-[0.6rem]",
            blocked
              ? "bg-rx-rose/10 text-rx-rose"
              : warned
                ? "bg-rx-amber/10 text-rx-amber"
                : "bg-brand/10 text-brand",
          )}
        >
          {blocked ? "BLOCKED" : warned ? "WARNING" : "CLEAR"}
        </Badge>
      </div>
      <ul className="s02-list-in grid gap-2">
        {checks.map((check) => (
          <li key={check.label} className="flex items-center gap-2.5 text-sm">
            {check.status === "pass" ? (
              <CheckIcon className="size-4 shrink-0 text-rx-emerald" />
            ) : check.status === "blocked" ? (
              <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
            ) : (
              <TriangleAlertIcon className="size-4 shrink-0 text-rx-amber" />
            )}
            <span className="min-w-0 flex-1 truncate font-normal text-foreground">{check.label}</span>
            <span
              className={cn(
                "shrink-0 font-dotmatrix text-[0.6rem] tracking-wide uppercase",
                check.status === "pass" && "text-rx-emerald",
                check.status === "warn" && "text-rx-amber",
                check.status === "blocked" && "text-rx-rose",
              )}
            >
              {check.status === "pass" ? "Pass" : check.status === "warn" ? "Warn" : "Blocked"}
            </span>
            {check.detail ? (
              <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">{check.detail}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}

export { GuardrailStatus }
export type { GuardrailCheck, GuardrailStatusKind }
