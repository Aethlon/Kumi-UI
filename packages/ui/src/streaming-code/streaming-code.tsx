import * as React from "react"
import { Check, CopySimple } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { StreamingText } from "../streaming-text/streaming-text"
import { streamingCodeVariants, type StreamingCodeVariantProps } from "./streaming-code.variants"
import type { StreamingCodeProps } from "./streaming-code.types"

function StreamingCode({
  code,
  language,
  speed = 18,
  chunk = 3,
  showHeader = true,
  showCopy = true,
  onCopy,
  onComplete,
  className,
  variant,
  size,
  ...props
}: StreamingCodeProps & StreamingCodeVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const [complete, setComplete] = React.useState(false)
  const [previousCode, setPreviousCode] = React.useState(code)

  if (previousCode !== code) {
    setPreviousCode(code)
    setComplete(false)
  }

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      /* clipboard unavailable */
    }
    onCopy?.()
    setCopied(true)
  }

  return (
    <div
      data-slot="streaming-code"
      data-language={language}
      data-complete={complete || undefined}
      className={cn(streamingCodeVariants({ variant, size }), className)}
      {...props}
    >
      {showHeader ? (
        <div className="flex items-center justify-between gap-2 border-b border-border/35 bg-muted/40 px-3 py-1.5">
          <span className="min-w-0 truncate font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
            {language ?? "code"}
          </span>
          {showCopy ? (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-label={copied ? "Copied" : "Copy code"}
              onClick={copy}
              className="shrink-0 text-muted-foreground hover:text-foreground"
            >
              {copied ? (
                <Check size={13} weight="light" className="text-brand" aria-hidden />
              ) : (
                <CopySimple size={13} weight="light" aria-hidden />
              )}
              <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
            </Button>
          ) : null}
        </div>
      ) : null}
      <pre className="overflow-x-auto p-3 font-dotmatrix leading-relaxed font-normal text-foreground">
        {code ? (
          <StreamingText
            text={code}
            speed={speed}
            chunk={chunk}
            cursor="bar"
            onComplete={() => {
              setComplete(true)
              onComplete?.()
            }}
          />
        ) : (
          <span className="text-muted-foreground">No code yet</span>
        )}
      </pre>
    </div>
  )
}

export { StreamingCode }
