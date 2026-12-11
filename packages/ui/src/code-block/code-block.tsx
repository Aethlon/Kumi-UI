import * as React from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

function CodeBlock({
  code,
  filename,
  language,
  showLineNumbers = true,
  highlightLines = [],
  className,
}: {
  code: string
  filename?: string
  language?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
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
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  const lines = code.replace(/\n$/, "").split("\n")

  return (
    <div
      data-slot="code-block"
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      {(filename || language) && (
        <div className="flex items-center gap-3 px-4 pt-3">
          {filename ? (
            <span className="truncate text-sm font-normal text-foreground">
              {filename}
            </span>
          ) : null}
          {language ? (
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {language}
            </span>
          ) : null}
          <Button
            variant="ghost"
            size="icon-xs"
            className="ml-auto"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy code"}
          >
            {copied ? (
              <CheckIcon className="text-brand" />
            ) : (
              <Copy size={14} weight="light" />
            )}
            {copied ? <span className="font-dotmatrix text-xs text-brand">Copied</span> : null}
          </Button>
        </div>
      )}
      <pre className="overflow-x-auto overscroll-contain px-4 py-3 font-dotmatrix text-xs leading-relaxed">
        {lines.map((line, index) => (
          <div
            key={index}
            className={cn(
              "flex gap-4 rounded px-1 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              highlightLines.includes(index + 1) && "bg-brand/10",
            )}
          >
            {showLineNumbers ? (
              <span aria-hidden className="w-6 shrink-0 text-right text-muted-foreground/60 select-none">
                {index + 1}
              </span>
            ) : null}
            <code className="text-foreground/90">{line || " "}</code>
          </div>
        ))}
      </pre>
    </div>
  )
}

export { CodeBlock }
