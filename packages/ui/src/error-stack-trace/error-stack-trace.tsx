import * as React from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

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
      className={cn("flex w-full max-w-xl flex-col gap-2.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in", className)}
    >
      <div className="flex items-start gap-2">
        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-rx-rose transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none" />
        <p className="min-w-0 flex-1 font-dotmatrix text-xs leading-relaxed break-words text-foreground"><span className="sr-only">Error: </span>{error}</p>
        <Button variant="ghost" size="icon-xs" className="min-h-11 min-w-11 sm:min-h-9 sm:min-w-9" onClick={copy} aria-label={copied ? "Copied" : "Copy stack trace"}>
          {copied ? (
            <CheckIcon className="text-brand" />
          ) : (
            <Copy size={14} weight="light" />
          )}
        </Button>
      </div>
      <ol key={error} className="s02-list-in grid min-w-0 gap-1 font-dotmatrix text-xs">
        {frames.map((frame, index) => (
          <li key={index} className="flex min-w-0 items-baseline gap-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
            <span aria-hidden className="shrink-0 text-muted-foreground/50">at</span>
            <span className="min-w-0 truncate text-foreground">{frame.fn}</span>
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
