import * as React from "react"

import {
  Collapsible,
  CollapsibleTrigger,
} from "../collapsible/collapsible"
import { Spinner } from "../spinner/spinner"
import { CheckIcon, ChevronDownIcon, OctagonXIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

type ToolCallStatus = "running" | "complete" | "error" | "pending"

/* Status changes tween: the glyph crossfades/scales in, the dot breathes only
   while live, and the status word rolls on change. */
function StatusGlyph({ status }: { status: ToolCallStatus }) {
  if (status === "running")
    return (
      <span data-status="running" className="flex size-4 shrink-0 items-center justify-center text-rx-sky">
        <Spinner className="size-3.5" />
      </span>
    )
  if (status === "complete")
    return (
      <span
        data-status="complete"
        className="s02-check-pop flex size-4 shrink-0 items-center justify-center rounded-full bg-rx-emerald/14 text-rx-emerald ring-1 ring-rx-emerald/25 [&_svg]:size-3"
      >
        <CheckIcon />
      </span>
    )
  if (status === "error")
    return (
      <OctagonXIcon
        data-status="error"
        className="size-4 shrink-0 animate-[s02-item-in_0.24s_var(--ease-snappy)_both] text-rx-rose motion-reduce:animate-none"
      />
    )
  return (
    <span
      aria-hidden
      data-status="pending"
      className="size-1.5 shrink-0 rounded-full bg-muted-foreground/50 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
    />
  )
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
  const [open, setOpen] = React.useState(defaultOpen)
  const contentId = React.useId()
  const triggerId = React.useId()

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      data-slot="tool-call"
      data-state={open ? "open" : "closed"}
      data-status={status}
      className={cn("w-full min-w-0 max-w-md rounded-xl bg-muted/40", className)}
    >
      {/* One-line row by default: the name is the only flexible cell and
          truncates with an ellipsis; duration/status/chevron never shrink
          or wrap. Below 420px the status drops onto its own line under
          the name (basis-full, indented past the glyph) instead of
          squeezing three mono columns into mid-word breaks. */}
      <CollapsibleTrigger
        id={triggerId}
        aria-controls={contentId}
        className="group flex min-h-11 w-full flex-nowrap items-center gap-2.5 rounded-xl px-3 py-2.5 text-left outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted/85 motion-reduce:transition-none max-[420px]:flex-wrap max-[420px]:gap-y-1.5"
      >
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
            className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums"
          >
            {duration}
          </span>
        ) : null}
        <span
          data-slot="tool-call-status"
          className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase max-[420px]:order-5 max-[420px]:basis-full max-[420px]:pl-[1.625rem]"
        >
          <span
            key={status}
            data-motion="roll"
            className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {status}
          </span>
        </span>
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none max-[420px]:order-4",
            open && "rotate-180",
          )}
        />
      </CollapsibleTrigger>
      <div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        inert={!open}
        data-slot="tool-call-content"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              "grid min-w-0 gap-3 px-3 pt-1 pb-3",
              open && "s02-list-in",
            )}
          >
            {args ? (
              <div>
                <p className="text-micro pb-1.5">Arguments</p>
                <pre className="overscroll-contain overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs leading-relaxed text-muted-foreground">
                  {args}
                </pre>
              </div>
            ) : null}
            {result ? (
              <div>
                <p className="text-micro pb-1.5">Result</p>
                <pre
                  className={cn(
                    "overscroll-contain overflow-x-auto rounded-lg bg-card p-3 font-dotmatrix text-xs leading-relaxed transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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
        </div>
      </div>
    </Collapsible>
  )
}

export { ToolCall }
export type { ToolCallStatus }
