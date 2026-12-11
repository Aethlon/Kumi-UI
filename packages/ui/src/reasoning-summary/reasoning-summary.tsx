import { Brain } from "@phosphor-icons/react"

import { ChevronDownIcon, Loader2Icon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible/collapsible"

interface ReasoningStep {
  label: string
  duration?: string
  status?: "active" | "done" | "pending"
}

function ReasoningSummary({
  steps,
  totalDuration,
  status = "complete",
  label = "Reasoning",
  defaultOpen = false,
  open,
  onOpenChange,
  className,
}: {
  steps: ReasoningStep[]
  totalDuration?: string
  /** `thinking` keeps the panel live with a spinner and breathing header. */
  status?: "thinking" | "complete"
  label?: string
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}) {
  const thinking = status === "thinking"

  return (
    <Collapsible
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      data-slot="reasoning-summary"
      data-status={status}
      className={cn("w-full min-w-0 max-w-md", className)}
    >
      <CollapsibleTrigger className="group flex min-h-11 w-full min-w-0 touch-manipulation items-center gap-2 rounded-lg px-2 py-1.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted motion-reduce:transition-none sm:min-h-7">
        <span className="flex size-4 shrink-0 items-center justify-center text-muted-foreground">
          {thinking ? (
            <Loader2Icon className="size-4 animate-spin" aria-hidden />
          ) : (
            <Brain size={16} weight="light" aria-hidden />
          )}
        </span>
        <span
          className={cn(
            "truncate text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground",
            thinking && "s02-breathe"
          )}
        >
          {thinking ? `${label}…` : label}
        </span>
        {steps.length > 0 ? (
          <Badge variant="outline" className="font-dotmatrix tracking-wide">
            {steps.length}
          </Badge>
        ) : null}
        {totalDuration ? (
          <span className="ml-auto shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums group-hover:text-foreground/80">
            {totalDuration}
          </span>
        ) : (
          <span className="ml-auto" />
        )}
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-data-open:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] data-[ending-style]:h-0 data-[starting-style]:h-0">
        <ol className="relative mt-1.5 ml-3 flex min-w-0 flex-col gap-0.5 border-l border-border/40 pl-3.5">
          {steps.map((step, index) => {
            const active = step.status === "active"
            const pending = step.status === "pending"
            return (
              <li
                key={`${step.label}-${index}`}
                data-status={step.status}
                className="s02-reveal group/step flex min-w-0 items-baseline gap-2.5 rounded-md px-2 py-1 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 shrink-0 translate-y-[-2px] rounded-full",
                    active && "s02-breathe bg-brand",
                    pending
                      ? "bg-transparent shadow-[inset_0_0_0_1px_var(--muted-foreground)]"
                      : !active && "bg-muted-foreground/50"
                  )}
                />
                <span
                  className={cn(
                    "min-w-0 flex-1 wrap-break-word text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover/step:text-foreground",
                    active && "text-foreground"
                  )}
                >
                  {step.label}
                </span>
                {step.duration ? (
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {step.duration}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  )
}

export { ReasoningSummary }
export type { ReasoningStep }
