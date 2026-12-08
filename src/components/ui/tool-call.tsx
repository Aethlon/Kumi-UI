import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Spinner } from "@/components/ui/spinner"
import { CheckIcon, ChevronDownIcon, OctagonXIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type ToolCallStatus = "running" | "complete" | "error" | "pending"

function StatusGlyph({ status }: { status: ToolCallStatus }) {
  if (status === "running") return <Spinner className="size-3.5" />
  if (status === "complete")
    return (
      <span className="s02-check-pop flex size-4 items-center justify-center rounded-full bg-brand/10 text-brand [&_svg]:size-3">
        <CheckIcon />
      </span>
    )
  if (status === "error")
    return <OctagonXIcon className="size-4 text-rx-rose" />
  return <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/50" />
}

function ToolCall({
  name,
  status = "complete",
  duration,
  args,
  result,
  defaultOpen = false,
  className,
}: {
  name: string
  status?: ToolCallStatus
  duration?: string
  args?: string
  result?: string
  defaultOpen?: boolean
  className?: string
}) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      data-slot="tool-call"
      className={cn("w-full max-w-md rounded-xl bg-muted/40", className)}
    >
      <CollapsibleTrigger className="group flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50">
        <StatusGlyph status={status} />
        <span className="font-dotmatrix text-sm text-foreground">{name}</span>
        {duration ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {duration}
          </span>
        ) : null}
        <span className="ml-auto font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {status}
        </span>
        <ChevronDownIcon className="size-4 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] group-data-open:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]">
        <div className="grid gap-3 px-3 pb-3">
          {args ? (
            <div>
              <p className="text-micro pb-1.5">Arguments</p>
              <pre className="overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs leading-relaxed text-muted-foreground">
                {args}
              </pre>
            </div>
          ) : null}
          {result ? (
            <div>
              <p className="text-micro pb-1.5">Result</p>
              <pre
                className={cn(
                  "overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs leading-relaxed",
                  status === "error" ? "text-rx-rose" : "text-muted-foreground",
                )}
              >
                {result}
              </pre>
            </div>
          ) : null}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export { ToolCall }
export type { ToolCallStatus }
