import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { agentConfigVariants, type AgentConfigVariantProps } from "./agent-config.variants"
import type { AgentConfigProps, AgentConfigRow } from "./agent-config.types"

function onOff(value: boolean) {
  return (
    <span key={value ? "on" : "off"} className="s02-pop-in inline-flex items-center gap-1.5">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
          value ? "bg-rx-emerald" : "bg-muted-foreground/50",
        )}
      />
      {value ? "ON" : "OFF"}
    </span>
  )
}

function AgentConfig({
  title = "Configuration",
  model = "auto",
  temperature = 0.4,
  maxSteps = 12,
  tools = [],
  autoApproveTools = false,
  streaming = true,
  budget,
  rows,
  className,
  variant,
  size,
  ...props
}: AgentConfigProps & AgentConfigVariantProps) {
  const builtRows: AgentConfigRow[] = [
    { label: "Model", value: model },
    { label: "Temperature", value: temperature.toFixed(1) },
    { label: "Max steps", value: String(maxSteps) },
    { label: "Auto-approve", value: onOff(autoApproveTools), detail: autoApproveTools ? "Trusted tools only" : undefined },
    { label: "Streaming", value: onOff(streaming) },
    ...(budget ? [{ label: "Budget", value: budget } satisfies AgentConfigRow] : []),
  ]
  const displayRows = rows ?? builtRows

  return (
    <section
      data-slot="agent-config"
      aria-label={title}
      className={cn(agentConfigVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span key={displayRows.length} className="s02-pop-in inline-block">
            {displayRows.length} FIELDS
          </span>
        </span>
      </div>

      <dl className="s02-list-in flex flex-col divide-y divide-border/25">
        {displayRows.map((row, index) => (
          <div key={`${row.label}-${index}`} className="flex items-baseline justify-between gap-3 py-2">
            <dt className="min-w-0">
              <span className="block truncate text-xs font-normal text-muted-foreground">{row.label}</span>
              {row.detail ? <span className="block truncate text-[0.7rem] text-muted-foreground">{row.detail}</span> : null}
            </dt>
            <dd className="shrink-0 text-right font-dotmatrix text-sm text-foreground tabular-nums">
              <span
                key={typeof row.value === "string" || typeof row.value === "number" ? String(row.value) : `row-${index}`}
                className="s02-pop-in inline-block"
              >
                {row.value}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      {tools.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/25 pt-3">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Tools</span>
          {tools.map((tool) => (
            <span key={tool} className="s02-pop-in inline-flex">
              <Badge variant="outline">
                {tool}
              </Badge>
            </span>
          ))}
        </div>
      ) : null}
    </section>
  )
}

export { AgentConfig }
