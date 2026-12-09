import * as React from "react"
import { Copy, TerminalWindow, Warning } from "@phosphor-icons/react"

import { AgentStatusPill, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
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
      className={cn("max-w-md gap-2.5", className)}
    >
      <AgentSurfaceHeader
        icon={
          status === "error" ? (
            <Warning size={15} weight="light" className="text-foreground" aria-hidden />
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
            />
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={copy}
              aria-label={copied ? "Copied" : "Copy result"}
            >
              {copied ? (
                <CheckIcon className="text-foreground" />
              ) : (
                <Copy size={14} weight="light" />
              )}
            </Button>
          </div>
        }
      />
      <pre
        className={cn(
          "max-h-48 overflow-auto rounded-lg bg-muted/45 p-3 font-dotmatrix text-xs leading-relaxed",
          status === "error"
            ? "text-foreground shadow-[inset_2px_0_0_var(--foreground)]"
            : "text-muted-foreground",
        )}
      >
        {output}
      </pre>
    </AgentSurface>
  )
}

export { ToolResultCard }
