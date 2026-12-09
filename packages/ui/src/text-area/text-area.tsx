import * as React from "react"
import { ArrowsInSimple, ArrowsOutSimple } from "@phosphor-icons/react"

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
  const current = value !== undefined ? String(value) : internal

  return (
    <div data-slot="text-area" className={cn("grid w-full max-w-md gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        {label ? <Label htmlFor={id}>{label}</Label> : <span />}
        <div className="flex items-center gap-2">
          {maxLength ? (
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {current.length}/{maxLength}
            </span>
          ) : null}
          <Button
            size="icon-xs"
            variant="ghost"
            aria-label={expanded ? "Compact editor height" : "Expand editor height"}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? <ArrowsInSimple size={12} weight="light" /> : <ArrowsOutSimple size={12} weight="light" />}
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
            onSubmit?.(current)
          }
        }}
        {...props}
      />

      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>{hint ?? "Auto-sizes cleanly to input length."}</span>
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
