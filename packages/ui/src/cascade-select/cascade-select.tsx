import * as React from "react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { cascadeSelectControlVariants, type CascadeSelectVariantProps } from "./cascade-select.variants"
import type { CascadeSelectProps } from "./cascade-select.types"

function CascadeSelect({
  id, parentLabel = "Category", childLabel = "Subcategory", parents, childrenByParent,
  parentValue, defaultParentValue = "", onParentChange,
  childValue, defaultChildValue = "", onChildChange,
  parentPlaceholder = "Select a category", childPlaceholder = "Select a subcategory",
  disabled, className, variant, size,
}: CascadeSelectProps & CascadeSelectVariantProps) {
  const reactId = React.useId()
  const baseId = id ?? reactId
  const parentId = `${baseId}-parent`
  const childId = `${baseId}-child`
  const [internalParent, setInternalParent] = React.useState(defaultParentValue)
  const [internalChild, setInternalChild] = React.useState(defaultChildValue)
  const currentParent = parentValue ?? internalParent
  const currentChild = childValue ?? internalChild
  const children = currentParent ? (childrenByParent[currentParent] ?? []) : []
  const parentLabelText = parents.find((p) => p.value === currentParent)?.label ?? ""
  const childLabelText = children.find((c) => c.value === currentChild)?.label ?? ""

  function handleParent(next: string) {
    if (next === currentParent) return
    if (parentValue === undefined) setInternalParent(next)
    onParentChange?.(next)
    if (childValue === undefined) setInternalChild("")
    onChildChange?.("")
  }

  function handleChild(next: string) {
    if (childValue === undefined) setInternalChild(next)
    onChildChange?.(next)
  }

  const controlClass = cascadeSelectControlVariants({ variant, size })

  return (
    <div data-slot="cascade-select" className={cn("grid w-full max-w-lg gap-3 sm:grid-cols-2", className)}>
      <div className="grid gap-1.5">
        <label htmlFor={parentId} className="text-sm font-normal text-foreground">
          {parentLabel}
        </label>
        <div className="relative">
          <select
            id={parentId}
            data-slot="cascade-select-parent"
            value={currentParent}
            disabled={disabled}
            onChange={(e) => handleParent(e.target.value)}
            className={controlClass}
          >
            <option value="">{parentPlaceholder}</option>
            {parents.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>
      <div className="grid gap-1.5">
        <label htmlFor={childId} className="text-sm font-normal text-foreground">
          {childLabel}
        </label>
        <div className="relative">
          <select
            id={childId}
            data-slot="cascade-select-child"
            value={currentChild}
            disabled={disabled || !currentParent}
            onChange={(e) => handleChild(e.target.value)}
            className={controlClass}
          >
            <option value="">{currentParent ? childPlaceholder : "Choose a category first"}</option>
            {children.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>
      {parentLabelText ? (
        <p key={`${currentParent}/${currentChild}`} role="status" className="s02-pop-in font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none sm:col-span-2">
          {parentLabelText.toUpperCase()}
          {childLabelText ? ` / ${childLabelText.toUpperCase()}` : ""}
        </p>
      ) : null}
    </div>
  )
}

export { CascadeSelect }
