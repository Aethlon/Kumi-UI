import * as React from "react"
import { FileCode } from "@phosphor-icons/react"

import { CheckIcon, CopyIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { codeHeaderVariants, type CodeHeaderVariantProps } from "./code-header.variants"
import type { CodeHeaderProps } from "./code-header.types"

function CodeHeader({
  filename,
  path,
  language,
  code = "",
  onCopy,
  showCopy,
  actions,
  badge,
  variant,
  density,
  className,
  children,
  ...props
}: CodeHeaderProps & CodeHeaderVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const showCopyButton = showCopy ?? (Boolean(code) || Boolean(onCopy))

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard?.writeText(code)
    } catch {
      /* clipboard unavailable — the callback still fires */
    }
    onCopy?.(code)
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div data-slot="code-header" data-copied={copied || undefined} className={cn(codeHeaderVariants({ variant, density }), className)} {...props}>
      <FileCode size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
      <span className="flex min-w-0 items-baseline gap-1.5">
        {filename ? (
          <span title={filename} className="max-w-44 truncate font-dotmatrix text-xs text-foreground sm:max-w-64">{filename}</span>
        ) : null}
        {path ? <span className="hidden max-w-40 truncate font-dotmatrix text-xs text-muted-foreground sm:block">{path}</span> : null}
      </span>
      {language ? (
        <Badge variant="outline" className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase">
          {language}
        </Badge>
      ) : null}
      {badge}
      {children}
      <span className="ml-auto flex shrink-0 items-center gap-1.5">
        {actions}
        {showCopyButton ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="min-h-11 min-w-11 transition-[transform,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            aria-label={copied ? "Copied" : "Copy code"}
            onClick={copy}
          >
            {copied ? <CheckIcon size={14} className="s02-check-pop text-rx-emerald" /> : <CopyIcon size={14} />}
          </Button>
        ) : null}
      </span>
    </div>
  )
}

export { CodeHeader }
