import * as React from "react"
import { Plus, Trash } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { keyValueEditorVariants, type KeyValueEditorVariantProps } from "./key-value-editor.variants"
import type { KeyValueEditorProps, KeyValueEntry } from "./key-value-editor.types"

/*
 * KeyValueEditor - editable key/value rows (headers, metadata, env pairs).
 * Each row keeps a stable id so React keys survive edits; removing a row
 * drops it from the emitted entries.
 */
let nextId = 0

function withId(entry: KeyValueEntry): KeyValueEntry {
  if (entry.id) return entry
  nextId += 1
  return { ...entry, id: `kv-${nextId}` }
}

function KeyValueEditor({
  label = "Pairs",
  value,
  defaultValue = [{ key: "", value: "" }],
  onValueChange,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  addLabel = "Add pair",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: KeyValueEditorProps & KeyValueEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `kv-${generatedId}`
  const [internal, setInternal] = React.useState<KeyValueEntry[]>(() => defaultValue.map(withId))
  const entries = (value ?? internal).map((entry, index) => ({ ...entry, id: entry.id ?? `${groupId}-${index}` }))

  function commit(next: KeyValueEntry[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function update(index: number, field: "key" | "value", nextValue: string) {
    commit(entries.map((entry, i) => (i === index ? { ...entry, [field]: nextValue } : entry)))
  }

  function remove(index: number) {
    commit(entries.filter((_, i) => i !== index))
  }

  function add() {
    nextId += 1
    commit([...entries, { id: `kv-${nextId}`, key: "", value: "" }])
  }

  const filled = entries.filter((entry) => entry.key.trim() !== "").length

  return (
    <div data-slot="key-value-editor" className={cn(keyValueEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {filled} {filled === 1 ? "pair" : "pairs"}
        </span>
      </div>

      <div className="grid gap-1.5 text-xs font-normal text-muted-foreground" aria-hidden>
        <span className="grid grid-cols-[1fr_1fr_auto] gap-1.5 px-0.5">
          <span>Key</span>
          <span>Value</span>
          <span className="w-7" />
        </span>
      </div>

      {entries.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No pairs yet. Add the first one below.</p>
      ) : (
        <div className="grid gap-2" role="group" aria-labelledby={`${groupId}-label`}>
          {entries.map((entry, index) => (
            <div key={entry.id} className="grid grid-cols-[1fr_1fr_auto] items-center gap-1.5">
              <Input
                aria-label={`${label} key ${index + 1}`}
                value={entry.key}
                disabled={disabled}
                placeholder={keyPlaceholder}
                className="font-dotmatrix"
                onChange={(event) => update(index, "key", event.target.value)}
              />
              <Input
                aria-label={`${label} value ${index + 1}`}
                value={entry.value}
                disabled={disabled}
                placeholder={valuePlaceholder}
                onChange={(event) => update(index, "value", event.target.value)}
              />
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${label} pair ${index + 1}`} disabled={disabled} onClick={() => remove(index)}>
                <Trash aria-hidden />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div>
        <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={add}>
          <Plus data-icon="inline-start" aria-hidden />
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

export { KeyValueEditor }
