import { SirenIcon as Siren } from "@kumi/icons"

import { Avatar, AvatarFallback, AvatarGroup } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { incidentCardVariants, type IncidentCardVariantProps } from "./incident-card.variants"
import type { IncidentCardProps, IncidentSeverity, IncidentStatus } from "./incident-card.types"

const SEVERITY_WORD: Record<IncidentSeverity, string> = {
  sev1: "SEV-1",
  sev2: "SEV-2",
  sev3: "SEV-3",
  sev4: "SEV-4",
}

const SEVERITY_BADGE_CLASS: Record<IncidentSeverity, string> = {
  sev1: "bg-rx-rose/10 text-rx-rose",
  sev2: "bg-rx-amber/10 text-rx-amber",
  sev3: "bg-rx-sky/10 text-rx-sky",
  sev4: "",
}

const STATUS_WORD: Record<IncidentStatus, string> = {
  investigating: "Investigating",
  identified: "Identified",
  monitoring: "Monitoring",
  resolved: "Resolved",
}

const STATUS_BADGE_CLASS: Record<IncidentStatus, string> = {
  investigating: "bg-rx-amber/10 text-rx-amber",
  identified: "bg-rx-sky/10 text-rx-sky",
  monitoring: "bg-rx-emerald/10 text-rx-emerald",
  resolved: "bg-rx-emerald/10 text-rx-emerald",
}

function IncidentCard({
  className,
  variant = "default",
  size = "md",
  title,
  severity,
  status,
  startedAt,
  duration,
  summary,
  responders = [],
  children,
  ...props
}: IncidentCardProps & IncidentCardVariantProps) {
  const meta = [startedAt, duration].filter((value): value is string => Boolean(value))

  return (
    <div
      data-slot="incident-card"
      data-severity={severity}
      data-status={status}
      className={cn(incidentCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            <Siren
              size={16}
              weight="light"
              aria-hidden="true"
              className={cn(
                severity === "sev1" && status !== "resolved" && "text-rx-rose s02-breathe",
              )}
            />
          </span>
          <span className="min-w-0 flex-col">
            <span className="block truncate text-sm text-foreground">{title}</span>
            {meta.length > 0 ? (
              <span aria-live="polite" className="mt-0.5 flex flex-wrap items-center gap-x-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {meta.map((value, index) => (
                  <span key={`${value}-${index}`} className="flex items-center gap-1.5">
                    {index > 0 ? <span aria-hidden>·</span> : null}
                    <span className="inline-block s02-pop-in motion-reduce:animate-none">
                      {value}
                    </span>
                  </span>
                ))}
              </span>
            ) : null}
          </span>
        </div>
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          <Badge
            variant="outline"
            className={cn(
              "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              SEVERITY_BADGE_CLASS[severity],
            )}
          >
            {SEVERITY_WORD[severity]}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              "font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_BADGE_CLASS[status],
            )}
          >
            <span key={status} className="s02-pop-in motion-reduce:animate-none">
              {STATUS_WORD[status]}
            </span>
          </Badge>
        </span>
      </div>

      {summary ? (
        <p className="s02-reveal text-sm text-muted-foreground motion-reduce:animate-none">{summary}</p>
      ) : null}

      {responders.length > 0 ? (
        <div className="s02-reveal flex min-w-0 items-center gap-2.5 border-t border-border/35 pt-3 motion-reduce:animate-none">
          <AvatarGroup aria-label={`Responders: ${responders.map((responder) => responder.name).join(", ")}`}>
            {responders.map((responder) => (
              <Avatar key={responder.id} size="sm">
                <AvatarFallback aria-label={responder.name} title={responder.name}>
                  {responder.initials}
                </AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <span className="min-w-0">
            <span className="block truncate text-sm text-foreground">
              {responders.map((responder) => responder.name).join(", ")}
            </span>
            <span className="block font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {`${responders.length} RESPONDER${responders.length === 1 ? "" : "S"}`}
              {responders[0]?.role ? ` · ${responders[0].role.toUpperCase()}` : ""}
            </span>
          </span>
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { IncidentCard }
