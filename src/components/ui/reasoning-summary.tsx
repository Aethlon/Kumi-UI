import { Brain } from "@phosphor-icons/react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDownIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface ReasoningStep {
  label: string
  duration?: string
}

function ReasoningSummary({
  steps,
  totalDuration,
  defaultOpen = false,
  className,
}: {
  steps: ReasoningStep[]
  totalDuration?: string
  defaultOpen?: boolean
  className?: string
}) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      data-slot="reasoning-summary"
      className={cn("w-full max-w-md", className)}
    >
      <CollapsibleTrigger className="group flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50">
        <Brain size={16} weight="light" className="shrink-0 text-muted-foreground" />
        <span className="text-sm font-normal text-muted-foreground">
          Reasoning
        </span>
        {totalDuration ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {totalDuration}
          </span>
        ) : null}
        <ChevronDownIcon className="ml-auto size-4 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] group-data-open:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]">
        <ol className="mt-1 grid gap-1 pl-2 shadow-[inset_2px_0_0_var(--brand)]">
          {steps.map((step) => (
            <li
              key={step.label}
              className="flex items-baseline gap-2.5 rounded-md px-2 py-1 text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 hover:text-foreground"
            >
              <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-brand/70" />
              <span className="min-w-0 flex-1">{step.label}</span>
              {step.duration ? (
                <span className="font-dotmatrix text-xs">{step.duration}</span>
              ) : null}
            </li>
          ))}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  )
}

export { ReasoningSummary }
export type { ReasoningStep }
