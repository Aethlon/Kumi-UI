import * as React from "react"
import { Wrench } from "@phosphor-icons/react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Bubble, BubbleContent } from "../bubble/bubble"
import { toolMessageVariants, type ToolMessageVariantProps } from "./tool-message.variants"
import type { ToolMessageProps, ToolMessageStatus } from "./tool-message.types"

const statusBadge: Record<ToolMessageStatus, { variant: "outline" | "secondary" | "destructive"; label: string }> = {
  running: { variant: "outline", label: "Running" },
  done: { variant: "secondary", label: "Done" },
  error: { variant: "destructive", label: "Error" },
}

function ToolMessage({
  toolName = "tool",
  status = "done",
  time,
  defaultOpen = true,
  variant,
  size,
  className,
  children,
  ...props
}: ToolMessageProps & ToolMessageVariantProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const regionId = React.useId()
  const badge = statusBadge[status]

  return (
    <div
      data-slot="tool-message"
      data-status={status}
      className={cn(toolMessageVariants({ variant, size }), className)}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span
          aria-hidden
          className="inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
        >
          <Wrench size={14} weight="light" />
        </span>
        <span className="min-w-0 truncate font-dotmatrix text-[0.8rem] text-foreground/80">
          {toolName}
        </span>
        {time ? (
          <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{time}</span>
        ) : null}
        <Badge variant={badge.variant} className="ml-auto shrink-0 font-dotmatrix text-[0.65rem] uppercase">
          {badge.label}
        </Badge>
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <div id={regionId} className="px-3 pb-3">
          <Bubble variant="outline" className="w-full max-w-full">
            <BubbleContent className="whitespace-pre-wrap">{children}</BubbleContent>
          </Bubble>
        </div>
      ) : null}
    </div>
  )
}

export { ToolMessage }
