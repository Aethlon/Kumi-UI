import * as React from "react"

import { AgentStatusPill, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import {
  CheckIcon,
  CopyIcon as Copy,
  TerminalWindowIcon as TerminalWindow,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

function ToolResultCard({
  title = "Result",
  status = "success",
  output,
  duration,
  className,
}: {
  title?: string
  status?: "success" | "error"
  output: string
  duration?: string
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(output)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <AgentSurface
      data-slot="tool-result-card"
      data-status={status}
      className={cn("s02-list-in max-w-md gap-2.5", className)}
    >
      <AgentSurfaceHeader
        icon={
          status === "error" ? (
            <Warning size={15} weight="light" className="animate-[s02-item-in_0.24s_var(--ease-snappy)_both] text-rx-rose motion-reduce:animate-none" aria-hidden />
          ) : (
            <TerminalWindow size={15} weight="light" className="text-foreground" aria-hidden />
          )
        }
        title={title}
        subtitle={duration ? `Duration · ${duration}` : undefined}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={status === "success" ? "done" : "failed"}
              label={status}
              className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            />
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={copy}
              aria-label={copied ? "Copied" : "Copy result"}
              className="max-sm:size-11"
            >
              <span key={copied ? "check" : "copy"} className="s02-check-pop inline-flex">
                {copied ? (
                  <CheckIcon className="text-foreground" />
                ) : (
                  <Copy size={14} weight="light" />
                )}
              </span>
            </Button>
          </div>
        }
      />
      <pre
        className={cn(
          "max-h-48 overscroll-contain overflow-auto rounded-lg bg-muted/45 p-3 font-dotmatrix text-xs leading-relaxed break-words transition-[color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          status === "error"
            ? "text-foreground shadow-[inset_2px_0_0_var(--rx-rose)]"
            : "text-muted-foreground",
        )}
      >
        {output}
      </pre>
    </AgentSurface>
  )
}

export { ToolResultCard }
