import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  ChevronUpIcon as CaretUp,
  ListIcon as ListBullets,
  ListNumbersIcon as ListNumbers,
  PlusIcon as Plus,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { listComposerVariants, type ListComposerVariantProps } from "./list-composer.variants"
import type { ListComposerKind, ListComposerProps } from "./list-composer.types"

/*
 * ListComposer — edit bullet or numbered items, reorder/remove them, then
 * insert the formatted list into the controlled draft. Enter adds an item.
 */
function ListComposer({
  label = "List",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, inserted lists appear here…",
  defaultKind = "bullet",
  defaultItems = ["First point", "Second point"],
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: ListComposerProps & ListComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `list-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const [internal, setInternal] = React.useState(defaultValue)
  const [kind, setKind] = React.useState<ListComposerKind>(defaultKind)
  const [items, setItems] = React.useState<string[]>(defaultItems.length > 0 ? defaultItems : [""])
  const itemRefs = React.useRef<Array<HTMLInputElement | null>>([])
  const current = value ?? internal

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function addItem(afterIndex?: number) {
    setItems((prev) => {
      const next = [...prev]
      next.splice(afterIndex === undefined ? next.length : afterIndex + 1, 0, "")
      return next
    })
    const target = afterIndex === undefined ? items.length : afterIndex + 1
    requestAnimationFrame(() => itemRefs.current[target]?.focus())
  }

  function moveItem(index: number, direction: -1 | 1) {
    setItems((prev) => {
      const next = [...prev]
      const target = index + direction
      if (target < 0 || target >= next.length) return prev
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return next
    })
    requestAnimationFrame(() => itemRefs.current[index + direction]?.focus())
  }

  function insertList() {
    const lines = items
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item, i) => (kind === "numbered" ? `${i + 1}. ${item}` : `- ${item}`))
    if (lines.length === 0) return
    const list = lines.join("\n")
    const separator = current.trim() === "" ? "" : current.endsWith("\n\n") ? "" : current.endsWith("\n") ? "\n" : "\n\n"
    setText(`${current}${separator}${list}\n`)
  }

  return (
    <div data-slot="list-composer" data-item-count={items.length} className={cn(listComposerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={textId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Press Enter in an item to add the next one.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix tabular-nums" aria-live="polite">
          <span key={items.length} className="s02-pop-in inline-block">
            {items.filter((item) => item.trim()).length} items
          </span>
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="List kind">
        <Button
          type="button"
          size="sm"
          variant={kind === "bullet" ? "default" : "outline"}
          disabled={disabled}
          aria-pressed={kind === "bullet"}
          onClick={() => setKind("bullet")}
        >
          <ListBullets weight="light" data-icon="inline-start" />
          Bullet
        </Button>
        <Button
          type="button"
          size="sm"
          variant={kind === "numbered" ? "default" : "outline"}
          disabled={disabled}
          aria-pressed={kind === "numbered"}
          onClick={() => setKind("numbered")}
        >
          <ListNumbers weight="light" data-icon="inline-start" />
          Numbered
        </Button>
      </div>

      <ul className="flex flex-col gap-1.5">
        {items.map((item, index) => (
          <li
            key={index}
            className="s02-pop-in flex items-center gap-2"
            style={{ animationDelay: `${Math.min(index, 9) * 30}ms` }}
          >
            <span className="w-6 shrink-0 text-center font-dotmatrix text-sm text-muted-foreground" aria-hidden="true">
              {kind === "numbered" ? `${index + 1}.` : "•"}
            </span>
            <Input
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              value={item}
              disabled={disabled}
              aria-label={`Item ${index + 1}`}
              placeholder={`Item ${index + 1}`}
              onChange={(event) =>
                setItems((prev) => prev.map((v, i) => (i === index ? event.target.value : v)))
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  addItem(index)
                }
              }}
            />
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              disabled={disabled || index === 0}
              aria-label={`Move item ${index + 1} up`}
              onClick={() => moveItem(index, -1)}
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <CaretUp weight="light" data-icon="inline-start" />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              disabled={disabled || index === items.length - 1}
              aria-label={`Move item ${index + 1} down`}
              onClick={() => moveItem(index, 1)}
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <CaretDown weight="light" data-icon="inline-start" />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              disabled={disabled || items.length <= 1}
              aria-label={`Remove item ${index + 1}`}
              onClick={() => setItems((prev) => prev.filter((_, i) => i !== index))}
              className="max-sm:min-h-11 max-sm:min-w-11"
            >
              <X weight="light" data-icon="inline-start" />
            </Button>
          </li>
        ))}
      </ul>

      <div>
        <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={() => addItem()} className="max-sm:min-h-11">
          <Plus weight="light" data-icon="inline-start" />
          Add item
        </Button>
      </div>

      <label htmlFor={textId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={textId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {kind === "numbered" ? "1." : "-"} format
        </p>
        <Button type="button" size="sm" disabled={disabled} onClick={insertList} className="max-sm:min-h-11">
          Insert list
        </Button>
      </div>
    </div>
  )
}

export { ListComposer }
