import * as React from "react"
import { TrashIcon as Trash } from "@kumi/icons"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { outputPaneVariants, type OutputPaneVariantProps } from "./output-pane.variants"
import type { OutputPaneProps, OutputPaneTone } from "./output-pane.types"

const TONE_CLASS: Record<OutputPaneTone, string> = {
  default: "text-foreground/90",
  success: "text-rx-emerald",
  error: "text-rx-rose",
  muted: "text-muted-foreground",
}

/*
 * OutputPane — a plain stdout/stderr area: title, line count, clear
 * action and internally scrolling mono output. It is the dumb display
 * surface under a command runner; TerminalPane adds prompts and input.
 */
function OutputPane({
  lines = [],
  title,
  onClear,
  clearLabel = "Clear",
  emptyText = "No output yet.",
  variant,
  size,
  className,
  ...props
}: OutputPaneProps & OutputPaneVariantProps) {
  const bodyRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  const normalized = lines.map((line, index) =>
    typeof line === "string"
      ? { id: String(index), text: line, tone: "default" as OutputPaneTone }
      : { id: line.id ?? String(index), text: line.text, tone: line.tone ?? ("default" as OutputPaneTone) },
  )

  return (
    <div data-slot="output-pane" className={cn(outputPaneVariants({ variant, size }), className)} {...props}>
      {title || onClear ? (
        <div className="flex items-center gap-2 border-b border-border/35 px-3.5 py-2">
          {title ? <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p> : <span className="flex-1" />}
          <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{normalized.length} LINES</span>
          {onClear ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onClear}
              disabled={normalized.length === 0}
              className="min-h-11 shrink-0 sm:min-h-7"
            >
              <Trash aria-hidden size={14} weight="light" data-icon="inline-start" />
              {clearLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
      <div
        ref={bodyRef}
        data-slot="output-pane-body"
        className="max-h-56 overflow-y-auto overscroll-contain px-3.5 py-3 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div role="log" aria-label={title ?? "Output"} aria-live="polite" className="flex flex-col gap-1 font-dotmatrix text-xs leading-relaxed">
          {normalized.map((line) => (
            /* New lines mount with a short pop-in; existing lines keep their
               key, so the entrance only plays for the line that just arrived. */
            <p key={line.id} className={cn("s02-pop-in whitespace-pre-wrap transition-colors duration-150 ease-[var(--ease-snappy)] [overflow-wrap:anywhere] motion-reduce:animate-none motion-reduce:transition-none", TONE_CLASS[line.tone])}>
              {line.text}
            </p>
          ))}
          {normalized.length === 0 ? <p className="s02-pop-in text-muted-foreground motion-reduce:animate-none">{emptyText}</p> : null}
        </div>
      </div>
    </div>
  )
}

export { OutputPane }
