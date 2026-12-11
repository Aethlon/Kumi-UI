import * as React from "react"
import { CopyIcon } from "@kumi/icons"
import { DotsSixVertical, Trash } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import { blockCardVariants, type BlockCardVariantProps } from "./block-card.variants"
import type { BlockCardProps } from "./block-card.types"

function BlockCard({
  className,
  variant,
  size,
  state,
  title,
  blockType,
  blockId,
  description,
  visible,
  defaultVisible = true,
  onVisibleChange,
  onDuplicate,
  onDelete,
  dragHandleLabel = "Drag to reorder block",
  disabled,
  children,
  ...props
}: BlockCardProps & BlockCardVariantProps) {
  const [internalVisible, setInternalVisible] = React.useState(defaultVisible)
  const isVisible = visible ?? internalVisible
  const effectiveState = state ?? (isVisible ? "visible" : "hidden")

  function handleVisibleChange(next: boolean) {
    if (visible === undefined) {
      setInternalVisible(next)
    }
    onVisibleChange?.(next)
  }

  return (
    <article
      data-slot="block-card"
      data-visible={isVisible}
      data-state={effectiveState}
      aria-label={title}
      className={cn(blockCardVariants({ variant, size, state: effectiveState }), className)}
      {...props}
    >
      <div data-slot="block-card-header" className="flex min-w-0 items-start gap-2">
        <span
          role="img"
          aria-label={dragHandleLabel}
          title={dragHandleLabel}
          className="mt-0.5 inline-flex shrink-0 cursor-grab items-center justify-center text-muted-foreground/70 transition-[color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground active:cursor-grabbing focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11 pointer-coarse:min-w-11 active:scale-[0.98]"
        >
          <DotsSixVertical size={16} weight="light" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {title ? (
              <span className="truncate text-sm font-normal text-foreground">{title}</span>
            ) : null}
            {blockType ? (
              <Badge variant="outline" className="font-dotmatrix">
                {blockType}
              </Badge>
            ) : null}
          </div>
          {description ? (
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">
              {description}
            </p>
          ) : null}
          {blockId ? (
            <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground">{blockId}</p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onDuplicate ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled}
              onClick={onDuplicate}
              aria-label={title ? `Duplicate ${title} block` : "Duplicate block"}
              className="text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <CopyIcon aria-hidden="true" />
            </Button>
          ) : null}
          {onDelete ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled}
              onClick={onDelete}
              aria-label={title ? `Delete ${title} block` : "Delete block"}
              className="text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-destructive focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <Trash size={16} weight="light" aria-hidden="true" />
            </Button>
          ) : null}
          <div className="flex items-center gap-2 pl-1">
            <span className="hidden items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground sm:inline-flex">
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isVisible ? "bg-rx-emerald" : "bg-rx-amber",
                )}
              />
              {isVisible ? "Visible" : "Hidden"}
            </span>
            <Switch
              size="sm"
              checked={isVisible}
              disabled={disabled}
              onCheckedChange={handleVisibleChange}
              aria-label={title ? `Show ${title} block` : "Block visibility"}
            />
          </div>
        </div>
      </div>

      {children ? (
        <div
          data-slot="block-card-preview"
          data-visible={isVisible}
          className={cn(
            "mt-3 min-h-16 rounded-lg border border-border/35 bg-muted/30 p-3 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            !isVisible && "opacity-50",
          )}
        >
          {children}
        </div>
      ) : null}
    </article>
  )
}

export { BlockCard }
