import * as React from "react"
import { PaperPlaneTilt, Plus, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import type { QueueMessageProps } from "./queue-message.types"
import { queueMessageVariants, type QueueMessageVariantProps } from "./queue-message.variants"

function QueueMessage({
  queue,
  defaultQueue = [],
  onQueueChange,
  onSendAll,
  placeholder = "Type a message, then queue it…",
  label = "Queued messages",
  maxItems,
  disabled,
  className,
  variant,
  size,
}: QueueMessageProps & QueueMessageVariantProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultQueue)
  const [draft, setDraft] = React.useState("")
  const inputId = React.useId().replace(/:/g, "")
  const items = queue ?? internal
  const atMax = maxItems !== undefined && items.length >= maxItems

  function commit(next: string[]) {
    if (queue === undefined) setInternal(next)
    onQueueChange?.(next)
  }

  function addDraft() {
    const clean = draft.trim()
    if (!clean || atMax) return
    commit([...items, clean])
    setDraft("")
  }

  function removeAt(index: number) {
    commit(items.filter((_, i) => i !== index))
  }

  function sendAll() {
    if (items.length === 0) return
    onSendAll?.([...items])
    commit([])
  }

  return (
    <div data-slot="queue-message" className={cn(queueMessageVariants({ variant, size }), className)}>
      <p className="font-normal text-muted-foreground" aria-live="polite">
        <span>{label}</span>{" "}
        <span className="font-dotmatrix text-xs" data-slot="queue-message-count">
          {items.length} queued
        </span>
      </p>

      {items.length > 0 ? (
        <ol className="flex flex-col gap-1" aria-label={label}>
          {items.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex min-w-0 items-center gap-2 rounded-lg bg-muted/45 px-2 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted"
            >
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 truncate font-normal text-foreground">{item}</span>
              <button
                type="button"
                disabled={disabled}
                aria-label={`Remove queued message ${index + 1}: ${item}`}
                onClick={() => removeAt(index)}
                className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
              >
                <X size={14} weight="light" aria-hidden />
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <p className="rounded-lg border border-dashed border-border/35 px-3 py-2 font-normal text-muted-foreground">
          Nothing queued yet. Add a message below.
        </p>
      )}

      <div className="flex min-w-0 items-center gap-1.5">
        <label htmlFor={`queue-draft-${inputId}`} className="sr-only">
          Message to queue
        </label>
        <Input
          id={`queue-draft-${inputId}`}
          value={draft}
          disabled={disabled || atMax}
          placeholder={placeholder}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) {
              event.preventDefault()
              addDraft()
            }
          }}
        />
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled || atMax || !draft.trim()}
          onClick={addDraft}
          className="shrink-0"
        >
          <Plus size={14} weight="light" aria-hidden data-icon="inline-start" />
          Queue
        </Button>
      </div>

      <div className="flex items-center justify-between gap-2">
        {maxItems !== undefined ? (
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {items.length} / {maxItems}
          </span>
        ) : (
          <span />
        )}
        <Button type="button" size="sm" disabled={disabled || items.length === 0} onClick={sendAll}>
          <PaperPlaneTilt size={14} weight="light" aria-hidden data-icon="inline-start" />
          Send all
        </Button>
      </div>
    </div>
  )
}

export { QueueMessage }
