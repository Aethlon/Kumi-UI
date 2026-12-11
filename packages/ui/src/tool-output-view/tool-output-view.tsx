import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { FileTextIcon as FileText } from "@kumi/icons"

import { cn } from "@kumi/utils"

export const toolOutputViewVariants = cva(
  "flex w-full flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "text-xs", default: "", lg: "gap-3" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolOutputViewVariantProps = VariantProps<typeof toolOutputViewVariants>

export type ToolOutputTone = "default" | "success" | "error" | "muted"

export interface ToolOutputViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Raw output text from the tool. */
  output: string
  /** Header title. Defaults to "Output". */
  title?: string
  /** Tints the output body: errors read rose, success stays foreground. */
  tone?: ToolOutputTone
  /** Hide the title row (e.g. when a parent panel already labels the output). */
  hideHeader?: boolean
  /** Max height of the scrolling body in rem. Defaults to 16 (256px). */
  maxHeightRem?: number
  /** Message shown when `output` is empty. */
  emptyLabel?: string
}

const TONE_CLASS: Record<ToolOutputTone, string> = {
  default: "text-foreground",
  success: "text-foreground",
  error: "text-foreground ring-1 ring-rx-rose/35",
  muted: "text-muted-foreground",
}

function ToolOutputView({
  output,
  title = "Output",
  tone = "default",
  hideHeader = false,
  maxHeightRem = 16,
  emptyLabel = "No output recorded.",
  variant,
  size,
  className,
  ...props
}: ToolOutputViewProps & ToolOutputViewVariantProps) {
  return (
    <div data-slot="tool-output-view" data-tone={tone} className={cn(toolOutputViewVariants({ variant, size }), className)} {...props}>
      {hideHeader ? null : (
        <div className="flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
            <FileText size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <span className="truncate">{title}</span>
          </p>
          <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            <span
              key={output.length}
              data-motion="roll"
              className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {output.length}
            </span>{" "}
            CHARS
          </span>
        </div>
      )}
      {output ? (
        <pre
          key={output}
          data-motion="output-swap"
          style={{ maxHeight: `${maxHeightRem}rem` }}
          className={cn(
            "animate-[s02-item-in_0.24s_var(--ease-snappy)_both] overscroll-contain overflow-auto rounded-lg bg-muted/40 p-3 font-dotmatrix text-xs leading-relaxed whitespace-pre-wrap break-words transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none",
            TONE_CLASS[tone],
          )}
        >
          {output}
        </pre>
      ) : (
        <p
          data-motion="empty"
          className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] rounded-lg bg-muted/40 px-3 py-2 text-sm font-normal text-muted-foreground motion-reduce:animate-none"
        >
          {emptyLabel}
        </p>
      )}
    </div>
  )
}
export { ToolOutputView }
