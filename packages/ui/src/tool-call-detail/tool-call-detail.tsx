import { useEffect, useState } from "react"
import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon as Check, CopyIcon as Copy } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { ToolCall, type ToolCallStatus } from "../tool-call/tool-call"
import { ToolArgumentsView } from "../tool-arguments-view/tool-arguments-view"

export const toolCallDetailVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "text-xs", default: "", lg: "gap-4 p-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type ToolCallDetailVariantProps = VariantProps<typeof toolCallDetailVariants>

export interface ToolCallDetailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** Tool name, e.g. "fetch_telemetry". */
  name: string
  /** Invocation status, forwarded to the composed ToolCall row. */
  status?: ToolCallStatus
  /** Elapsed label such as "0.4s". */
  duration?: string
  /** Raw arguments payload shown inside the expanded ToolCall. */
  args?: string
  /** Raw result payload shown inside the expanded ToolCall. */
  result?: string
  /** Structured arguments rendered as rows below the ToolCall. */
  argsEntries?: Record<string, unknown>
  /** Invocation id shown in the meta strip, e.g. "call_9F2". */
  toolCallId?: string
  /** Token usage for the call, shown compactly (e.g. 1.2K). */
  tokens?: number
  /** Pre-formatted cost label, e.g. "$0.004". */
  costLabel?: string
  /** Start the composed ToolCall expanded. Defaults to true. */
  defaultOpen?: boolean
  /** Fired after the summary copy attempt. */
  onCopy?: (text: string) => void
}

export type { ToolCallStatus }

function formatTokens(value: number) {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function ToolCallDetail({
  name,
  status = "complete",
  duration,
  args,
  result,
  argsEntries,
  toolCallId,
  tokens,
  costLabel,
  defaultOpen = true,
  onCopy,
  variant,
  size,
  className,
  ...props
}: ToolCallDetailProps & ToolCallDetailVariantProps) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const meta = [
    toolCallId ? { label: "ID", value: toolCallId } : null,
    tokens !== undefined ? { label: "TOKENS", value: formatTokens(tokens) } : null,
    costLabel ? { label: "COST", value: costLabel } : null,
  ].filter((item): item is { label: string; value: string } => item !== null)

  function handleCopy() {
    const summary = JSON.stringify({ name, status, duration, args, result }, null, 2)
    try {
      void navigator.clipboard?.writeText(summary)?.catch(() => undefined)
    } catch {
      // Clipboard unavailable; still confirm the attempt below.
    }
    setCopied(true)
    onCopy?.(summary)
  }

  return (
    <div data-slot="tool-call-detail" data-status={status} className={cn(toolCallDetailVariants({ variant, size }), className)} {...props}>
      <ToolCall
        name={name}
        status={status}
        duration={duration}
        args={args}
        result={result}
        defaultOpen={defaultOpen}
        className="w-full max-w-none"
      />
      {argsEntries ? <ToolArgumentsView args={argsEntries} title="Argument rows" variant="plain" /> : null}
      <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="s02-list-in flex min-w-0 flex-wrap gap-1.5">
            {meta.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5 rounded-lg border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
                {item.label} <span className="text-foreground normal-case tabular-nums">{item.value}</span>
              </span>
            ))}
          </div>
          <Button type="button" size="xs" variant="ghost" onClick={handleCopy} aria-label={copied ? "Copied" : "Copy call summary"} className="max-sm:min-h-11">
            <span key={copied ? "check" : "copy"} className="s02-check-pop inline-flex" aria-hidden>
              {copied ? <Check size={14} weight="light" /> : <Copy size={14} weight="light" />}
            </span>
            <span aria-live="polite">{copied ? "Copied" : "Copy summary"}</span>
          </Button>
      </div>
    </div>
  )
}
export { ToolCallDetail }
