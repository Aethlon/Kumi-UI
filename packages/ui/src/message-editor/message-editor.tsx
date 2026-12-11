import * as React from "react"

import { Button } from "../button/button"
import { cn } from "@kumi/utils"

function MessageEditor({
  initialValue,
  onSave,
  onCancel,
  placeholder = "Edit message…",
  className,
}: {
  initialValue: string
  onSave: (value: string) => void
  onCancel?: () => void
  placeholder?: string
  className?: string
}) {
  const [value, setValue] = React.useState(initialValue)
  /* Last saved draft (raw, untrimmed): the dirty check compares against it
     so a parent that does not echo the trimmed value back through
     initialValue still sees the editor settle to Saved after a save. */
  const [savedValue, setSavedValue] = React.useState(initialValue)
  const dirty = value !== savedValue
  const empty = value.trim().length === 0

  React.useEffect(() => {
    setValue(initialValue)
    setSavedValue(initialValue)
  }, [initialValue])

  function save() {
    if (empty) return
    setSavedValue(value)
    onSave(value.trim())
  }

  return (
    <div
      data-slot="message-editor"
      className={cn(
        "grid w-full max-w-md gap-2 rounded-2xl border border-border/35 bg-card p-3 shadow-[var(--shadow-card)] s02-overlay-in",
        className,
      )}
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            save()
          }
          if (event.key === "Escape") onCancel?.()
        }}
        placeholder={placeholder}
        aria-label="Edit message"
        rows={3}
        data-dirty={dirty || undefined}
        className="w-full resize-none rounded-lg bg-muted/40 px-3 py-2 text-sm font-normal text-foreground transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none placeholder:text-muted-foreground/60 focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        {/* Hue on the indicator only; the printed word carries the state. */}
        <span
          data-slot="message-editor-status"
          data-dirty={dirty || undefined}
          aria-live="polite"
          className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground"
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              dirty ? "bg-rx-amber" : "bg-rx-emerald",
            )}
          />
          {dirty ? "UNSAVED CHANGES" : "SAVED"}
        </span>
        <span aria-hidden className="font-dotmatrix text-[0.65rem] text-muted-foreground max-sm:hidden">
          ⌘↵ SAVE · ESC CANCEL
        </span>
        <div className="flex gap-1.5">
          {onCancel ? (
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11 sm:min-h-9"
              onClick={onCancel}
            >
              Cancel
            </Button>
          ) : null}
          <Button
            size="sm"
            className="min-h-11 sm:min-h-9"
            onClick={save}
            disabled={empty}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  )
}

export { MessageEditor }
