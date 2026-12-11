import * as React from "react"
import { Code } from "@phosphor-icons/react"

import { CheckIcon, CopyIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { snippetBarVariants, type SnippetBarVariantProps } from "./snippet-bar.variants"
import type { SnippetBarProps } from "./snippet-bar.types"

function SnippetBar({
  title,
  code,
  language,
  onInsert,
  insertLabel = "Insert",
  onCopy,
  dismissible = true,
  dismissed,
  defaultDismissed = false,
  onDismiss,
  variant,
  density,
  className,
  ...props
}: SnippetBarProps & SnippetBarVariantProps) {
  const [internalDismissed, setInternalDismissed] = React.useState(defaultDismissed)
  const [leaving, setLeaving] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const exitTimer = React.useRef<number | undefined>(undefined)
  const isDismissed = dismissed !== undefined ? dismissed : internalDismissed

  React.useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      window.clearTimeout(exitTimer.current)
    },
    [],
  )

  if (isDismissed) return null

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

  function dismiss() {
    onDismiss?.()
    if (dismissed !== undefined) return
    // Staged exit: play s02-pop-out, then unmount. Under reduced motion the
    // component unmounts instantly (the end state is identical).
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
    if (reduced) {
      setInternalDismissed(true)
      return
    }
    setLeaving(true)
    window.clearTimeout(exitTimer.current)
    exitTimer.current = window.setTimeout(() => setInternalDismissed(true), 200)
  }

  const preview = code.split("\n").find((line) => line.trim().length > 0) ?? ""

  return (
    <div
      data-slot="snippet-bar"
      data-state={leaving ? "closed" : "open"}
      data-copied={copied || undefined}
      aria-hidden={leaving || undefined}
      inert={leaving || undefined}
      className={cn(snippetBarVariants({ variant, density }), leaving ? "s02-pop-out pointer-events-none" : "s02-pop-in", className)}
      {...props}
    >
      <Code size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
      <code aria-hidden className="hidden min-w-0 max-w-52 flex-1 truncate font-dotmatrix text-xs text-muted-foreground md:block">
        {preview}
      </code>
      {language ? (
        <Badge variant="outline" className="hidden shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase sm:inline-flex">
          {language}
        </Badge>
      ) : null}
      <span className="flex shrink-0 items-center gap-1">
        <Button type="button" variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : "Copy snippet"} onClick={copy}>
          {copied ? <CheckIcon size={14} className="s02-check-pop text-rx-emerald" /> : <CopyIcon size={14} />}
        </Button>
        {onInsert ? (
          <Button type="button" variant="secondary" size="sm" onClick={() => onInsert(code)}>
            {insertLabel}
          </Button>
        ) : null}
        {dismissible ? (
          <Button type="button" variant="ghost" size="icon-sm" aria-label={`Dismiss ${title}`} onClick={dismiss}>
            <XIcon size={14} />
          </Button>
        ) : null}
      </span>
    </div>
  )
}

export { SnippetBar }
