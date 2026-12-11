import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"

import { CheckIcon, ChevronDownIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Spinner } from "../spinner/spinner"

export interface ComboboxItemOption {
  /** String id returned via `onValueChange` — also the controlled `value`. */
  value: string
  /** Text shown in the list and in the input after selection. Defaults to `value` at runtime. */
  label: string
  /** When set on any item, items render in labelled `Group` blocks. */
  group?: string
}

export interface ComboboxProps {
  items: ReadonlyArray<string | ComboboxItemOption>
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
  /** Controlled popup open state. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Controlled input text. */
  inputValue?: string
  defaultInputValue?: string
  onInputValueChange?: (inputValue: string) => void
  /** Shows a spinner row at the top of the popup and sets `aria-busy` on the trigger group. */
  loading?: boolean
  loadingText?: string
}

type NormalizedItem = ComboboxItemOption

interface NormalizedGroup {
  label?: string
  items: NormalizedItem[]
}

function normalizeItems(
  items: ReadonlyArray<string | ComboboxItemOption>,
): NormalizedItem[] {
  return items.map((item) =>
    typeof item === "string"
      ? { value: item, label: item }
      : {
          value: item.value,
          label: item.label ?? item.value,
          ...(item.group ? { group: item.group } : {}),
        },
  )
}

function Combobox({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Search…",
  emptyText = "No results found.",
  disabled,
  className,
  open,
  defaultOpen,
  onOpenChange,
  inputValue,
  defaultInputValue,
  onInputValueChange,
  loading = false,
  loadingText = "Loading…",
}: ComboboxProps) {
  const normalizedItems = React.useMemo(() => normalizeItems(items), [items])
  const hasGroups = normalizedItems.some((item) => Boolean(item.group))

  const groups = React.useMemo<NormalizedGroup[]>(() => {
    if (!hasGroups) return []
    const ordered: NormalizedGroup[] = []
    const byLabel = new Map<string | undefined, NormalizedGroup>()
    for (const item of normalizedItems) {
      const label = item.group || undefined
      let group = byLabel.get(label)
      if (!group) {
        group = { label, items: [] }
        byLabel.set(label, group)
        ordered.push(group)
      }
      group.items.push(item)
    }
    return ordered
  }, [normalizedItems, hasGroups])

  const labelByValue = React.useMemo(
    () => new Map(normalizedItems.map((item) => [item.value, item.label])),
    [normalizedItems],
  )

  // The primitive value is the string id; labels are resolved through these
  // helpers for both item objects (filtering) and bare ids (selected value),
  // so the input shows `label` after selection while `onValueChange` gets `value`.
  const itemToStringLabel = React.useCallback(
    (item: unknown): string => {
      if (typeof item === "string") return labelByValue.get(item) ?? item
      if (item && typeof item === "object") {
        if ("label" in item && item.label != null) return String(item.label)
        if ("value" in item) {
          const id = String(item.value)
          return labelByValue.get(id) ?? id
        }
      }
      return item == null ? "" : String(item)
    },
    [labelByValue],
  )

  const itemToStringValue = React.useCallback((item: unknown): string => {
    if (typeof item === "string") return item
    if (item && typeof item === "object" && "value" in item) {
      return String(item.value)
    }
    return item == null ? "" : String(item)
  }, [])

  const primitiveItems = React.useMemo(() => {
    if (!hasGroups) return normalizedItems
    return groups.map((group) => ({
      value: group.label ?? "",
      label: group.label,
      items: group.items,
    }))
  }, [normalizedItems, groups, hasGroups])

  // Normalize whatever the primitive hands back to the public string-id contract.
  const handleValueChange = onValueChange
    ? (next: unknown) => {
        if (next == null) {
          onValueChange(null)
        } else if (typeof next === "string") {
          onValueChange(next)
        } else if (typeof next === "object" && "value" in next) {
          onValueChange(String(next.value ?? ""))
        } else {
          onValueChange(String(next))
        }
      }
    : undefined

  const renderItem = (item: NormalizedItem) => (
    <ComboboxPrimitive.Item
      key={item.value}
      value={item.value}
      className="flex min-h-11 cursor-default touch-manipulation items-center gap-2 rounded-md px-2 py-1.5 text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none select-none hover:bg-accent/80 hover:text-foreground active:scale-[0.98] data-highlighted:translate-x-0.5 data-highlighted:bg-muted data-highlighted:text-foreground sm:min-h-9 [&_svg]:size-4"
    >
      <ComboboxPrimitive.ItemIndicator
        className="s02-check-pop inline-flex size-4 shrink-0 items-center justify-center text-foreground"
        style={{ animationDuration: "250ms" }}
      >
        <CheckIcon />
      </ComboboxPrimitive.ItemIndicator>
      <span>{item.label}</span>
    </ComboboxPrimitive.Item>
  )

  return (
    <ComboboxPrimitive.Root
      items={primitiveItems}
      value={value}
      defaultValue={defaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      inputValue={inputValue}
      defaultInputValue={defaultInputValue}
      onInputValueChange={onInputValueChange}
      itemToStringLabel={itemToStringLabel}
      itemToStringValue={itemToStringValue}
    >
      <ComboboxPrimitive.Group
        aria-busy={loading || undefined}
        data-loading={loading || undefined}
        className={cn(
          "inline-flex min-h-11 w-full max-w-xs items-center gap-1 rounded-lg bg-muted/40 pr-1 pl-3 transition-[background-color,box-shadow] duration-[120ms] ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none hover:bg-muted/60 focus-within:bg-muted focus-within:ring-3 focus-within:ring-ring/50 data-disabled:opacity-50 sm:min-h-9",
          className,
        )}
      >
        <ComboboxPrimitive.Input
          placeholder={placeholder}
          className="h-full min-w-0 flex-1 bg-transparent text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground/70"
        />
        <ComboboxPrimitive.Clear
          aria-label="Clear"
          className="inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-6 [&_svg]:size-3.5"
        >
          <XIcon />
        </ComboboxPrimitive.Clear>
        <ComboboxPrimitive.Trigger
          aria-label="Open list"
          className="inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-6 [&_svg]:size-4"
        >
          <ChevronDownIcon />
        </ComboboxPrimitive.Trigger>
      </ComboboxPrimitive.Group>
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner sideOffset={6} className="z-50 outline-none">
          <ComboboxPrimitive.Popup className="max-h-64 w-(--anchor-width) min-w-40 max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-lg bg-popover p-1 shadow-[var(--shadow-surface)] outline-none data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none">
            {loading ? (
              <div className="flex items-center gap-2 px-2 py-1.5 text-sm font-normal text-muted-foreground">
                <Spinner />
                <span>{loadingText}</span>
              </div>
            ) : null}
            {!loading ? (
              <ComboboxPrimitive.Empty className="px-2 py-3 text-center text-sm font-normal text-muted-foreground">
                {emptyText}
              </ComboboxPrimitive.Empty>
            ) : null}
            <ComboboxPrimitive.List>
              {hasGroups
                ? (group: { label?: string; value?: string; items: NormalizedItem[] }) => (
                    <ComboboxPrimitive.Group
                      key={group.label ?? group.value ?? "ungrouped"}
                      items={group.items}
                    >
                      {group.label ? (
                        <ComboboxPrimitive.GroupLabel className="px-2 py-1.5 text-micro">
                          {group.label}
                        </ComboboxPrimitive.GroupLabel>
                      ) : null}
                      <ComboboxPrimitive.Collection>
                        {(item: NormalizedItem) => renderItem(item)}
                      </ComboboxPrimitive.Collection>
                    </ComboboxPrimitive.Group>
                  )
                : (item: NormalizedItem) => renderItem(item)}
            </ComboboxPrimitive.List>
          </ComboboxPrimitive.Popup>
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    </ComboboxPrimitive.Root>
  )
}

export { Combobox }
