import * as React from "react"
import {
  ArrowsInSimpleIcon as ArrowsInSimple,
  ArrowsOutSimpleIcon as ArrowsOutSimple,
} from "@kumi/icons"

import { Button } from "../button/button"
import { Kbd } from "../kbd/kbd"
import { Label } from "../label/label"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

function TextArea({
  label,
  hint,
  maxLength,
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onChange,
  className,
  ...props
}: React.ComponentProps<"textarea"> & {
  label?: string
  hint?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string) => void
}) {
  const id = React.useId()
  const [internal, setInternal] = React.useState(String(defaultValue))
  const [expanded, setExpanded] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const submittedTimer = React.useRef<number | null>(null)
  const current = value !== undefined ? String(value) : internal
  const nearLimit = maxLength !== undefined && current.length >= Math.ceil(maxLength * 0.9)

  React.useEffect(
    () => () => {
      if (submittedTimer.current !== null) window.clearTimeout(submittedTimer.current)
    },
    [],
  )

  function markSubmitted() {
    setSubmitted(true)
    if (submittedTimer.current !== null) window.clearTimeout(submittedTimer.current)
    submittedTimer.current = window.setTimeout(() => setSubmitted(false), 1600)
  }

  return (
    <div data-slot="text-area" data-expanded={expanded || undefined} data-near-limit={nearLimit || undefined} className={cn("grid w-full max-w-md gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        {label ? <Label htmlFor={id}>{label}</Label> : <span />}
        <div className="flex items-center gap-2">
          {maxLength ? (
            <span
              data-slot="text-area-count"
              data-count={current.length}
              data-near-limit={nearLimit || undefined}
              className={cn(
                "font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                nearLimit && "text-rx-amber",
              )}
            >
              {current.length}/{maxLength}
            </span>
          ) : null}
          <Button
            size="icon-xs"
            variant="ghost"
            aria-expanded={expanded}
            aria-label={expanded ? "Compact editor height" : "Expand editor height"}
            className="min-h-11 min-w-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9 sm:min-w-9"
            onClick={() => setExpanded((e) => !e)}
          >
            <span key={expanded ? "expanded" : "collapsed"} className="s02-pop-in flex" style={{ animationDuration: "150ms" }}>
              {expanded ? <ArrowsInSimple size={12} weight="light" /> : <ArrowsOutSimple size={12} weight="light" />}
            </span>
          </Button>
        </div>
      </div>

      <Textarea
        id={id}
        value={current}
        maxLength={maxLength}
        rows={expanded ? 7 : 3}
        onChange={(e) => {
          if (value === undefined) setInternal(e.target.value)
          onValueChange?.(e.target.value)
          onChange?.(e)
        }}
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            e.preventDefault()
            markSubmitted()
            onSubmit?.(current)
          }
        }}
        {...props}
      />

      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1.5">
          <span>{hint ?? "Auto-sizes cleanly to input length."}</span>
          {onSubmit && submitted ? (
            <span
              role="status"
              data-slot="text-area-submitted"
              className="s02-pop-in inline-flex items-center gap-1 font-dotmatrix text-[0.65rem] text-rx-emerald"
              style={{ animationDuration: "200ms" }}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
              Sent
            </span>
          ) : null}
        </span>
        {onSubmit ? (
          <span className="hidden items-center gap-1 font-dotmatrix text-[0.65rem] sm:inline-flex">
            <Kbd>⌘↵</Kbd> send
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { TextArea }
