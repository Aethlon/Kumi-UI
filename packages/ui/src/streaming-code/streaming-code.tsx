import * as React from "react"
import { CheckIcon as Check, CopySimpleIcon as CopySimple } from "@kumi/icons"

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

  /* Reserve the final height up front (one relaxed line box per code line plus
     the well padding) so revealed lines never push surrounding layout down. */
  const lineCount = code ? code.split("\n").length : 1
  const reservedHeight = `calc(${lineCount * 1.625}em + 1.5rem)`
  const languageLabel = language ?? "code"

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
      data-code-lines={lineCount}
      data-complete={complete || undefined}
      className={cn(streamingCodeVariants({ variant, size }), className)}
      {...props}
    >
      {showHeader ? (
        <div className="flex items-center justify-between gap-2 border-b border-border/35 bg-muted/40 px-3 py-1.5">
          <span className="flex min-w-0 items-center gap-1.5">
            <span
              aria-hidden
              data-slot="streaming-code-dot"
              className={cn(
                "size-1.5 shrink-0 rounded-full bg-brand",
                !complete && "s02-breathe motion-reduce:animate-none"
              )}
            />
            <span
              key={languageLabel}
              data-language-label
              className="min-w-0 truncate font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase s02-overlay-in motion-reduce:animate-none"
            >
              {languageLabel}
            </span>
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
              <span
                aria-hidden
                data-copied={copied || undefined}
                className="relative inline-flex size-[13px] shrink-0 items-center justify-center"
              >
                <span
                  className={cn(
                    "absolute inset-0 inline-flex items-center justify-center transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    copied ? "opacity-0" : "opacity-100"
                  )}
                >
                  <CopySimple size={13} weight="light" />
                </span>
                <span
                  className={cn(
                    "absolute inset-0 inline-flex items-center justify-center transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    copied ? "opacity-100 s02-check-pop motion-reduce:animate-none" : "opacity-0"
                  )}
                >
                  <Check size={13} weight="light" className="text-brand" />
                </span>
              </span>
              <span className="hidden text-left tabular-nums sm:inline-block sm:min-w-[3.25rem]">
                {copied ? "Copied" : "Copy"}
              </span>
            </Button>
          ) : null}
        </div>
      ) : null}
      <pre
        data-slot="streaming-code-body"
        data-lines={lineCount}
        data-complete={complete || undefined}
        tabIndex={0}
        aria-busy={!complete}
        aria-label={`${languageLabel} output, scrolling code block`}
        style={{ minHeight: reservedHeight }}
        className="max-h-96 overflow-auto overscroll-contain p-3 font-dotmatrix leading-relaxed font-normal tabular-nums text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
      >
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
      <span
        role="status"
        aria-live="polite"
        data-slot="streaming-code-status"
        className="sr-only"
      >
        {complete ? `${languageLabel} code complete` : `Streaming ${languageLabel} code`}
      </span>
    </div>
  )
}

export { StreamingCode }
