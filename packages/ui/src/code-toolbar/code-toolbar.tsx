import * as React from "react"

import {
  CheckIcon,
  CopyIcon,
  CornersInIcon as CornersIn,
  CornersOutIcon as CornersOut,
  TextAlignJustifyIcon as TextAlignJustify,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { codeToolbarVariants, type CodeToolbarVariantProps } from "./code-toolbar.variants"
import type { CodeToolbarProps } from "./code-toolbar.types"

function CodeToolbar({
  code = "",
  wrap,
  defaultWrap = false,
  onWrapChange,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  onCopy,
  showCopy = true,
  showWrap = true,
  showExpand = true,
  variant,
  density,
  className,
  children,
  ...props
}: CodeToolbarProps & CodeToolbarVariantProps) {
  const [internalWrap, setInternalWrap] = React.useState(defaultWrap)
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  const isWrap = wrap !== undefined ? wrap : internalWrap
  const isExpanded = expanded !== undefined ? expanded : internalExpanded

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

  function toggleWrap() {
    const next = !isWrap
    if (wrap === undefined) setInternalWrap(next)
    onWrapChange?.(next)
  }

  function toggleExpanded() {
    const next = !isExpanded
    if (expanded === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  return (
    <div
      data-slot="code-toolbar"
      data-wrap={isWrap || undefined}
      data-expanded={isExpanded || undefined}
      data-copied={copied || undefined}
      role="toolbar"
      aria-label="Code actions"
      aria-orientation="horizontal"
      className={cn(codeToolbarVariants({ variant, density }), className)}
      {...props}
    >
      {children}
      <span className="ml-auto flex items-center gap-1.5">
        {showWrap ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={isWrap}
            aria-label="Wrap lines"
            onClick={toggleWrap}
            className={cn("min-h-11 px-3", isWrap && "bg-accent text-foreground")}
          >
            <TextAlignJustify size={14} weight="light" aria-hidden />
            Wrap
          </Button>
        ) : null}
        {showExpand ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-pressed={isExpanded}
            className="min-h-11 min-w-11"
            aria-label={isExpanded ? "Collapse code" : "Expand code"}
            onClick={toggleExpanded}
          >
            {isExpanded ? (
              <CornersIn size={14} weight="light" aria-hidden />
            ) : (
              <CornersOut size={14} weight="light" aria-hidden />
            )}
          </Button>
        ) : null}
        {showCopy ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="min-h-11 px-3"
            aria-label={copied ? "Copied" : "Copy code"}
            onClick={copy}
          >
            {copied ? <CheckIcon size={14} className="s02-check-pop text-rx-emerald" /> : <CopyIcon size={14} />}
            {copied ? "Copied" : "Copy"}
          </Button>
        ) : null}
      </span>
    </div>
  )
}

export { CodeToolbar }
