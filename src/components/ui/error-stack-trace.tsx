import * as React from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface StackFrame {
  fn: string
  file: string
  line: number
}

function ErrorStackTrace({
  error,
  frames,
  className,
}: {
  error: string
  frames: StackFrame[]
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    const text = [error, ...frames.map((f) => `  at ${f.fn} (${f.file}:${f.line})`)].join("\n")
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div
      data-slot="error-stack-trace"
      role="alert"
      className={cn("flex w-full max-w-xl flex-col gap-2.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-start gap-2">
        <p className="min-w-0 flex-1 font-dotmatrix text-xs leading-relaxed text-rx-rose">{error}</p>
        <Button variant="ghost" size="icon-xs" onClick={copy} aria-label={copied ? "Copied" : "Copy stack trace"}>
          {copied ? (
            <CheckIcon className="text-brand" />
          ) : (
            <Copy size={14} weight="light" />
          )}
        </Button>
      </div>
      <ol className="grid gap-1 font-dotmatrix text-xs">
        {frames.map((frame, index) => (
          <li key={index} className="flex items-baseline gap-2">
            <span aria-hidden className="text-muted-foreground/50">at</span>
            <span className="text-foreground">{frame.fn}</span>
            <span className="min-w-0 flex-1 truncate text-right text-muted-foreground">
              {frame.file}:{frame.line}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export { ErrorStackTrace }
export type { StackFrame }
