import * as React from "react"
import {
  ArrowDownIcon as ArrowDown,
  ArrowUpIcon as ArrowUp,
  PlusIcon as Plus,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { listEditorVariants, type ListEditorVariantProps } from "./list-editor.variants"
import type { ListEditorProps } from "./list-editor.types"

/*
 * ListEditor - an ordered, editable string list. Each row can be edited,
 * moved up/down, or removed; the add button appends a blank row and
 * focuses it so keyboard users can keep typing.
 */
function ListEditor({
  label = "Items",
  value,
  defaultValue = [""],
  onValueChange,
  itemPlaceholder = "Item",
  addLabel = "Add item",
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: ListEditorProps & ListEditorVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const groupId = id ?? `list-${generatedId}`
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const items = value ?? internal
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([])

  function commit(next: string[]) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
    return next
  }

  function update(index: number, next: string) {
    commit(items.map((item, i) => (i === index ? next : item)))
  }

  function move(index: number, delta: number) {
    const target = index + delta
    if (target < 0 || target >= items.length) return
    const next = [...items]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    commit(next)
    requestAnimationFrame(() => inputRefs.current[target]?.focus())
  }

  function remove(index: number) {
    commit(items.filter((_, i) => i !== index))
  }

  function add() {
    const next = commit([...items, ""])
    requestAnimationFrame(() => inputRefs.current[next.length - 1]?.focus())
  }

  return (
    <div data-slot="list-editor" className={cn(listEditorVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">
          {label}
        </span>
        <span aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", items.some(Boolean) ? "bg-rx-emerald" : "bg-muted-foreground")} />
          <span key={items.length} className="animate-[s02-fade-in_150ms_var(--ease-snappy)] motion-reduce:animate-none">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </span>
      </div>

      {items.length === 0 ? (
        <div
          data-slot="list-editor-empty"
          data-open={true}
          className="animate-[s02-fade-in_150ms_var(--ease-snappy)] rounded-lg border border-dashed border-border/35 px-3 py-3 motion-reduce:animate-none"
        >
          <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-amber" />
            No items yet — add the first one below.
          </p>
        </div>
      ) : (
        <ol className="s02-list-in grid gap-2" aria-labelledby={`${groupId}-label`}>
          {items.map((item, index) => {
            const rowLabel = `${label} item ${index + 1}`
            return (
              <li key={`${groupId}-${index}`} className="flex items-center gap-1.5">
                <span aria-hidden className="w-6 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground">
                  {index + 1}
                </span>
                <Input
                  ref={(node) => {
                    inputRefs.current[index] = node
                  }}
                  aria-label={rowLabel}
                  value={item}
                  disabled={disabled}
                  placeholder={itemPlaceholder}
                  className="min-w-0 flex-1 transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none pointer-coarse:min-h-11"
                  onChange={(event) => update(index, event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault()
                      add()
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] sm:min-h-7 sm:min-w-7"
                  aria-label={`Move ${rowLabel} up`}
                  disabled={disabled || index === 0}
                  onClick={() => move(index, -1)}
                >
                  <ArrowUp aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] sm:min-h-7 sm:min-w-7"
                  aria-label={`Move ${rowLabel} down`}
                  disabled={disabled || index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <ArrowDown aria-hidden />
                </Button>
                <Button type="button" variant="ghost" size="icon-sm" className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] sm:min-h-7 sm:min-w-7" aria-label={`Remove ${rowLabel}`} disabled={disabled} onClick={() => remove(index)}>
                  <Trash aria-hidden />
                </Button>
              </li>
            )
          })}
        </ol>
      )}

      <div>
        <Button type="button" variant="secondary" size="sm" className="pointer-coarse:min-h-11 active:scale-[0.98]" disabled={disabled} onClick={add}>
          <Plus data-icon="inline-start" aria-hidden />
          {addLabel}
        </Button>
      </div>
    </div>
  )
}

export { ListEditor }
