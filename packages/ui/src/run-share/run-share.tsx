import * as React from "react"
import { CheckIcon as Check, CopyIcon as Copy, LinkSimpleIcon as LinkSimple } from "@kumi/icons"

import { AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"
import { runShareVariants, type RunShareVariantProps } from "./run-share.variants"
import type { RunShareProps } from "./run-share.types"

function RunShare({
  url = "https://kumi.example/runs/RUN-0420",
  title = "Share run",
  subtitle,
  label = "Copy link",
  copiedLabel = "Copied",
  onCopy,
  className,
  variant,
  size,
  ...props
}: RunShareProps & RunShareVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  function handleCopy() {
    try {
      const pending = typeof navigator !== "undefined" ? navigator.clipboard?.writeText(url) : undefined
      pending?.catch(() => undefined)
    } catch {
      /* Clipboard unavailable — feedback still shows so the state is never silent. */
    }
    onCopy?.(url)
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      data-slot="run-share"
      data-copied={copied}
      aria-label={title}
      className={cn(
        runShareVariants({ variant, size }),
        "transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-[copied=true]:border-rx-emerald/35",
        className,
      )}
      {...props}
    >
      <AgentSurfaceHeader
        icon={
          <LinkSimple
            size={16}
            weight="light"
            className="text-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            aria-hidden
          />
        }
        title={title}
        subtitle={subtitle}
        right={
          <Badge variant="outline" className="font-dotmatrix text-[0.62rem]">
            LINK
          </Badge>
        }
      />

      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          readOnly
          value={url}
          aria-label="Shareable run link"
          onFocus={(event) => event.currentTarget.select()}
          className="min-w-0 flex-1 font-dotmatrix text-[0.72rem] transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none max-sm:h-11"
        />
        <Button
          type="button"
          size="sm"
          variant={copied ? "secondary" : "default"}
          aria-label={copied ? copiedLabel : label}
          onClick={handleCopy}
          className="min-h-9 shrink-0 gap-1.5 transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none max-sm:min-h-11 sm:min-h-7"
        >
          {copied ? (
            <Check
              size={14}
              weight="light"
              aria-hidden
              className="text-rx-emerald motion-safe:animate-[s02-check-pop_280ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            />
          ) : (
            <Copy size={14} weight="light" aria-hidden />
          )}
          <span aria-live="polite">{copied ? copiedLabel : label}</span>
        </Button>
      </div>

      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
        <span
          key={copied ? "copied" : "idle"}
          className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {copied ? "LINK COPIED TO CLIPBOARD" : "ANYONE WITH THE LINK CAN VIEW THIS RUN"}
        </span>
      </p>
    </section>
  )
}

export { RunShare }
