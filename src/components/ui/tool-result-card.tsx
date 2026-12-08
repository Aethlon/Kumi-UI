import * as React from "react"
import { Copy } from "@phosphor-icons/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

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
    <div
      data-slot="tool-result-card"
      className={cn("flex w-full max-w-md flex-col gap-2.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-foreground">{title}</span>
        <Badge
          variant="secondary"
          className={cn(
            "font-dotmatrix text-[0.6rem]",
            status === "success" ? "bg-brand/10 text-brand" : "bg-rx-rose/10 text-rx-rose",
          )}
        >
          {status.toUpperCase()}
        </Badge>
        {duration ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">{duration}</span>
        ) : null}
        <Button variant="ghost" size="icon-xs" className="ml-auto" onClick={copy} aria-label={copied ? "Copied" : "Copy result"}>
          {copied ? (
            <CheckIcon className="text-brand" />
          ) : (
            <Copy size={14} weight="light" />
          )}
        </Button>
      </div>
      <pre
        className={cn(
          "max-h-48 overflow-auto rounded-lg bg-muted/50 p-3 font-dotmatrix text-xs leading-relaxed",
          status === "error" ? "text-rx-rose" : "text-muted-foreground",
        )}
      >
        {output}
      </pre>
    </div>
  )
}

export { ToolResultCard }
