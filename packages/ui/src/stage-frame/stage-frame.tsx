import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"
import { Button } from "../button/button"

import { stageFrameVariants, type StageFrameVariantProps } from "./stage-frame.variants"
import type { StageFrameProps } from "./stage-frame.types"

function StageFrame({
  label,
  meta,
  actions,
  footer,
  collapsible = false,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  variant,
  size,
  className,
  style,
  children,
  ...props
}: StageFrameProps & StageFrameVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const pack = useIconPack()
  const FrameGlyph = resolveIcon("frame", pack)
  const MinusGlyph = resolveIcon("minus", pack)
  const PlusGlyph = resolveIcon("plus", pack)
  const open = openProp !== undefined ? openProp : internalOpen
  const bodyId = React.useId()

  function toggle() {
    const next = !open
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const showHeader = Boolean(label || meta || actions || collapsible)

  return (
    <div
      data-slot="stage-frame"
      data-state={open ? "open" : "closed"}
      className={cn(stageFrameVariants({ variant, size }), className)}
      style={{
        backgroundImage:
          "radial-gradient(color-mix(in srgb, var(--foreground) 13%, transparent) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        ...style,
      }}
      {...props}
    >
      {showHeader ? (
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 pb-3">
          <span className="flex min-w-0 items-center gap-2">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
              <FrameGlyph size={16} aria-hidden />
            </span>
            {label ? (
              <span className="truncate font-dotmatrix text-xs text-muted-foreground uppercase">
                {label}
              </span>
            ) : null}
          </span>
          <span className="flex min-w-0 items-center gap-2">
            {meta ? (
              <span className="truncate font-dotmatrix text-xs text-muted-foreground">
                {meta}
              </span>
            ) : null}
            {actions}
            {collapsible ? (
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-expanded={open}
                aria-controls={bodyId}
                aria-label="Toggle stage content"
                onClick={toggle}
                className="pointer-coarse:min-h-11 pointer-coarse:min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                {open ? (
                  <MinusGlyph key="minus" className="s02-check-pop" size={16} aria-hidden />
                ) : (
                  <PlusGlyph key="plus" className="s02-check-pop" size={16} aria-hidden />
                )}
              </Button>
            ) : null}
          </span>
        </div>
      ) : null}
      <div
        id={bodyId}
        data-slot="stage-frame-body-wrapper"
        data-state={open ? "open" : "closed"}
        aria-hidden={open ? undefined : true}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            data-slot="stage-frame-body"
            className="flex min-h-0 flex-1 flex-col items-center justify-center"
          >
            {children}
          </div>
        </div>
      </div>
      {footer ? (
        <div
          data-slot="stage-frame-footer"
          className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-border/35 pt-3"
        >
          {footer}
        </div>
      ) : null}
    </div>
  )
}

export { StageFrame }
