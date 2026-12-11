import { useEffect, useState } from "react"
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ToolOutputView } from "../tool-output-view/tool-output-view"

export const toolResultDetailVariants = cva(
  "flex w-full flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "text-xs", default: "", lg: "gap-3" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolResultDetailVariantProps = VariantProps<typeof toolResultDetailVariants>

export type ToolResultStatus = "complete" | "error" | "running" | "pending"

const STATUS_TONE: Record<ToolResultStatus, string> = {
  complete: "border-rx-emerald/30 bg-rx-emerald/10 text-rx-emerald",
  error: "border-rx-rose/30 bg-rx-rose/10 text-rx-rose",
  running: "border-rx-sky/30 bg-rx-sky/10 text-rx-sky",
  pending: "text-muted-foreground",
}

export interface ToolResultDetailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** Raw result text. */
  output: string
  /** Panel heading. Defaults to "Result". */
  title?: string
  /** Drives the status badge and the output tone. */
  status?: ToolResultStatus
  /** Elapsed time label, e.g. "0.4s". */
  duration?: string
  /** Show the copy button. Defaults to true. */
  copyable?: boolean
  /** Fired after a copy attempt with the copied text. */
  onCopy?: (text: string) => void
}

function ToolResultDetail({
  output,
  title = "Result",
  status = "complete",
  duration,
  copyable = true,
  onCopy,
  variant,
  size,
  className,
  ...props
}: ToolResultDetailProps & ToolResultDetailVariantProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  function handleCopy() {
    try {
      void navigator.clipboard?.writeText(output)?.catch(() => undefined)
    } catch {
      // Clipboard unavailable (permissions or insecure context); the copied
      // state still confirms the attempt to the operator.
    }
    setCopied(true)
    onCopy?.(output)
  }

  return (
    <div data-slot="tool-result-detail" data-status={status} className={cn(toolResultDetailVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <Badge
            variant="outline"
            className={cn(
              "shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              STATUS_TONE[status],
            )}
          >
            <span
              key={status}
              data-motion="roll"
              className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {status}
            </span>
          </Badge>
          {duration ? (
            <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              <span
                key={duration}
                data-motion="roll"
                className="inline-block animate-[s02-item-in_0.24s_var(--ease-snappy)_both] motion-reduce:animate-none"
              >
                {duration}
              </span>
            </span>
          ) : null}
        </p>
        {copyable ? (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={handleCopy}
            aria-label={copied ? "Copied" : "Copy result"}
            className="max-sm:min-h-11"
          >
            <span key={copied ? "check" : "copy"} className="s02-check-pop inline-flex" aria-hidden>
              {copied ? <Check size={14} weight="light" /> : <Copy size={14} weight="light" />}
            </span>
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </Button>
        ) : null}
      </div>
      <ToolOutputView output={output} tone={status === "error" ? "error" : "default"} hideHeader variant="plain" />
    </div>
  )
}
export { ToolResultDetail }
