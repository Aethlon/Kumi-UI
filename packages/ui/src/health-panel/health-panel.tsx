import {
  CircleCheckIcon as CheckCircle,
  StethoscopeIcon as Stethoscope,
  TriangleAlertIcon as Warning,
  WrenchIcon as Wrench,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { healthPanelVariants, type HealthPanelVariantProps } from "./health-panel.variants"
import type { HealthPanelProps, ServiceHealthStatus } from "./health-panel.types"

const STATUS_ICON: Record<ServiceHealthStatus, typeof CheckCircle> = {
  healthy: CheckCircle,
  degraded: Warning,
  down: XCircle,
  maintenance: Wrench,
}

const STATUS_CLASS: Record<ServiceHealthStatus, string> = {
  healthy: "text-rx-emerald",
  degraded: "text-rx-amber",
  down: "text-rx-rose",
  maintenance: "text-muted-foreground",
}

const STATUS_BADGE_CLASS: Record<ServiceHealthStatus, string> = {
  healthy: "bg-rx-emerald/10 text-rx-emerald",
  degraded: "bg-rx-amber/10 text-rx-amber",
  down: "bg-rx-rose/10 text-rx-rose",
  maintenance: "",
}

const STATUS_WORD: Record<ServiceHealthStatus, string> = {
  healthy: "Healthy",
  degraded: "Degraded",
  down: "Down",
  maintenance: "Maintenance",
}

function HealthPanel({
  className,
  variant = "default",
  size = "md",
  title = "Service health",
  services = [],
  children,
  ...props
}: HealthPanelProps & HealthPanelVariantProps) {
  const healthy = services.filter((service) => service.status === "healthy").length
  const attention = services.length - healthy

  return (
    <div
      data-slot="health-panel"
      className={cn(healthPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Stethoscope size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-col">
            <span className="block truncate text-sm text-foreground">{title}</span>
            <span aria-live="polite" className="mt-0.5 block font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {services.length === 0 ? (
                "0 SERVICES"
              ) : (
                <span
                  key={`${healthy}-${services.length}`}
                  data-slot="health-summary"
                  className="inline-block s02-pop-in motion-reduce:animate-none"
                >
                  {`${healthy}/${services.length} HEALTHY`}
                </span>
              )}
            </span>
          </span>
        </div>
        {services.length > 0 ? (
          attention > 0 ? (
            <Badge
              key={`attention-${attention}`}
              variant="outline"
              className="s02-pop-in shrink-0 bg-rx-amber/10 font-dotmatrix text-[0.65rem] text-rx-amber transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none"
            >
              {`${attention} NEEDS ATTENTION`}
            </Badge>
          ) : (
            <Badge
              key="all-healthy"
              variant="outline"
              className="s02-pop-in shrink-0 bg-rx-emerald/10 font-dotmatrix text-[0.65rem] text-rx-emerald transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none"
            >
              ALL HEALTHY
            </Badge>
          )
        ) : null}
      </div>

      {services.length === 0 ? (
        <p className="s02-pop-in rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-sm text-muted-foreground motion-reduce:animate-none">
          No services reported yet.
        </p>
      ) : (
        <ul className="s02-list-in grid grid-cols-2 gap-2 motion-reduce:animate-none">
          {services.map((service) => {
            const Icon = STATUS_ICON[service.status]
            return (
              <li
                key={service.id}
                data-service={service.id}
                data-status={service.status}
                className="flex min-w-0 flex-col gap-1.5 rounded-lg border border-border/35 bg-muted/30 p-2.5 transition-[background-color,border-color] duration-150 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-muted/45 motion-reduce:transition-none"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <Icon
                    size={16}
                    weight="light"
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      STATUS_CLASS[service.status],
                    )}
                  />
                  <span className="min-w-0 truncate text-sm text-foreground">{service.name}</span>
                </span>
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <Badge
                    variant="outline"
                    className={cn(
                      "font-dotmatrix text-[0.6rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      STATUS_BADGE_CLASS[service.status],
                    )}
                  >
                    {STATUS_WORD[service.status]}
                  </Badge>
                  {service.latencyMs !== undefined ? (
                    <span
                      key={`${service.id}-${service.latencyMs}`}
                      className="inline-block font-dotmatrix text-xs text-muted-foreground tabular-nums motion-safe:s02-pop-in"
                    >
                      {`${Math.round(service.latencyMs)} ms`}
                    </span>
                  ) : null}
                  {service.uptime ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{service.uptime}</span>
                  ) : null}
                </span>
              </li>
            )
          })}
        </ul>
      )}

      {children}
    </div>
  )
}

export { HealthPanel }
