import { Badge } from "@/components/ui/badge"
import { CheckIcon, OctagonXIcon, TriangleAlertIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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
            blocked ? "bg-rx-rose/10 text-rx-rose" : "bg-brand/10 text-brand",
          )}
        >
          {blocked ? "BLOCKED" : "CLEAR"}
        </Badge>
      </div>
      <ul className="grid gap-2">
        {checks.map((check) => (
          <li key={check.label} className="flex items-center gap-2.5 text-sm">
            {check.status === "pass" ? (
              <CheckIcon className="size-4 shrink-0 text-brand" />
            ) : check.status === "blocked" ? (
              <OctagonXIcon className="size-4 shrink-0 text-rx-rose" />
            ) : (
              <TriangleAlertIcon className="size-4 shrink-0 text-rx-amber" />
            )}
            <span className="min-w-0 flex-1 truncate font-normal text-foreground">{check.label}</span>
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
