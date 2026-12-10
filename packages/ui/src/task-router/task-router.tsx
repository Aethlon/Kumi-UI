import * as React from "react"
import { ArrowRight, ArrowsLeftRight } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import type { TaskRouterProps, TaskRoutingRule } from "./task-router.types"
import { taskRouterVariants, type TaskRouterVariantProps } from "./task-router.variants"

function isEnabled(
  rule: TaskRoutingRule,
  internal: Readonly<Record<string, boolean>>,
  controlled: boolean,
) {
  if (controlled) return rule.enabled ?? true
  return internal[rule.id] ?? rule.enabled ?? true
}

function TaskRouter({
  title = "Task router",
  subtitle = "Routing rules · first match wins",
  rules,
  onToggleRule,
  variant,
  className,
  children,
  ...props
}: TaskRouterProps & TaskRouterVariantProps) {
  const [internal, setInternal] = React.useState<Readonly<Record<string, boolean>>>({})
  const controlled = onToggleRule !== undefined
  const enabledCount = rules.filter((rule) => isEnabled(rule, internal, controlled)).length

  function toggle(rule: TaskRoutingRule) {
    const next = !isEnabled(rule, internal, controlled)
    if (!controlled) {
      setInternal((current) => ({ ...current, [rule.id]: next }))
    }
    onToggleRule?.(rule.id, next, rule)
  }

  return (
    <section
      data-slot="task-router"
      aria-label={title}
      className={cn(taskRouterVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/25 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/45 text-rx-violet"
          >
            <ArrowsLeftRight size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <Badge variant="secondary" aria-label={`${enabledCount} of ${rules.length} rules enabled`}>
          <span className="font-dotmatrix tabular-nums">
            {enabledCount}/{rules.length} enabled
          </span>
        </Badge>
      </div>

      {rules.length > 0 ? (
        <ul className="flex flex-col gap-1.5">
          {rules.map((rule, index) => {
            const enabled = isEnabled(rule, internal, controlled)
            return (
              <li
                key={rule.id}
                data-enabled={enabled || undefined}
                className={cn(
                  "flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl border border-border/25 bg-muted/25 px-3 py-2 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  !enabled && "opacity-60",
                )}
              >
                <span className="w-5 shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                  {String(rule.priority ?? index + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-normal text-foreground">{rule.name}</span>
                  <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
                    {rule.condition}
                    {rule.matched ? ` · ${rule.matched}` : ""}
                  </span>
                </span>
                <ArrowRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="hidden shrink-0 text-muted-foreground min-[420px]:block"
                />
                <Badge
                  variant="outline"
                  className={cn("max-w-28 shrink-0", !enabled && "text-muted-foreground")}
                >
                  <span className="truncate">{rule.destination}</span>
                </Badge>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={`Toggle ${rule.name} routing rule`}
                  onClick={() => toggle(rule)}
                  className={cn(
                    "relative h-5 w-9 shrink-0 rounded-full p-0.5 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    enabled ? "bg-brand" : "border border-border/60 bg-muted",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "block size-3.5 rounded-full bg-background shadow-[var(--shadow-surface)] transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      enabled && "translate-x-4",
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="rounded-xl border border-border/25 bg-muted/25 px-3 py-3 text-sm font-normal text-muted-foreground">
          No routing rules — tasks go to the default worker.
        </p>
      )}

      {children}
    </section>
  )
}

export { TaskRouter }
