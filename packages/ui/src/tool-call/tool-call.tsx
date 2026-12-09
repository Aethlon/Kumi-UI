import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible/collapsible"
import { Spinner } from "../spinner/spinner"
import { CheckIcon, ChevronDownIcon, OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type ToolCallStatus = "running" | "complete" | "error" | "pending"

function StatusGlyph({ status }: { status: ToolCallStatus }) {
  if (status === "running") return <Spinner className="size-3.5 shrink-0" />
  if (status === "complete")
    return (
      <span className="s02-check-pop flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground/12 text-foreground [&_svg]:size-3">
        <CheckIcon />
      </span>
    )
  if (status === "error")
    return <OctagonXIcon className="size-4 shrink-0 text-foreground" />
  return <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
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
      className={cn("w-full min-w-0 max-w-md rounded-xl bg-muted/40", className)}
    >
      {/* One-line row by default: the name is the only flexible cell and
          truncates with an ellipsis; duration/status/chevron never shrink
          or wrap. Below 420px the status drops onto its own line under
          the name (basis-full, indented past the glyph) instead of
          squeezing three mono columns into mid-word breaks. */}
      <CollapsibleTrigger className="group flex w-full flex-nowrap items-center gap-2.5 rounded-xl px-3 py-2.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 max-[420px]:flex-wrap max-[420px]:gap-y-1.5">
        <StatusGlyph status={status} />
        <span
          data-slot="tool-call-name"
          title={name}
          className="min-w-0 flex-1 truncate font-dotmatrix text-sm text-foreground"
        >
          {name}
        </span>
        {duration ? (
          <span
            data-slot="tool-call-duration"
            className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground"
          >
            {duration}
          </span>
        ) : null}
        <span
          data-slot="tool-call-status"
          className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase max-[420px]:order-5 max-[420px]:basis-full max-[420px]:pl-[1.625rem]"
        >
          {status}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] group-data-open:rotate-180 max-[420px]:order-4" />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]">
        <div className="grid min-w-0 gap-3 px-3 pb-3">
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
                  status === "error"
                    ? "text-foreground ring-1 ring-foreground/20"
                    : "text-muted-foreground",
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
