import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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

  React.useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  return (
    <div
      data-slot="message-editor"
      className={cn("grid w-full max-w-md gap-2 rounded-2xl bg-card p-3 shadow-[var(--shadow-card)]", className)}
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            onSave(value.trim())
          }
          if (event.key === "Escape") onCancel?.()
        }}
        placeholder={placeholder}
        aria-label="Edit message"
        rows={3}
        className="w-full resize-none rounded-lg bg-muted/40 px-3 py-2 text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
      />
      <div className="flex items-center justify-between">
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          ⌘↵ SAVE · ESC CANCEL
        </span>
        <div className="flex gap-1.5">
          {onCancel ? (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
          <Button size="sm" onClick={() => onSave(value.trim())} disabled={value.trim().length === 0}>
            Save
          </Button>
        </div>
      </div>
    </div>
  )
}

export { MessageEditor }
