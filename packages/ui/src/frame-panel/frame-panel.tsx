import * as React from "react"

import { cn } from "@kumi/utils"

import { FrameFooter } from "../frame-footer/frame-footer"
import { FrameHeader } from "../frame-header/frame-header"
import type { FramePanelProps } from "./frame-panel.types"
import {
  framePanelBodyVariants,
  framePanelVariants,
  type FramePanelBodyVariantProps,
  type FramePanelVariantProps,
} from "./frame-panel.variants"

/* Inline reveal for the panel strips: grid-template-rows 0fr → 1fr plus
   opacity. The last open content stays mounted while collapsed (inert +
   aria-hidden), so closing has a real exit and re-toggling reverses cleanly. */
function RevealStrip({
  slot,
  open,
  children,
}: {
  slot: "header" | "footer"
  open: boolean
  children: React.ReactNode
}) {
  const last = React.useRef<React.ReactNode>(children)
  const ever = React.useRef(false)
  if (open) {
    last.current = children
    ever.current = true
  }
  if (!ever.current) return null

  return (
    <div
      data-slot={`frame-panel-${slot}-reveal`}
      data-state={open ? "open" : "closed"}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] motion-reduce:transition-none",
        open
          ? "grid-rows-[1fr] opacity-100 duration-[var(--duration-menu)] ease-[var(--ease-smooth)]"
          : "grid-rows-[0fr] opacity-0 duration-[var(--duration-menu-exit)] ease-[var(--ease-exit)]",
      )}
    >
      <div className="min-h-0 overflow-hidden">{open ? children : last.current}</div>
    </div>
  )
}

function FramePanel({
  title,
  description,
  meta,
  actions,
  footer,
  footerMeta,
  variant,
  size,
  className,
  children,
  ...props
}: FramePanelProps & FramePanelVariantProps & FramePanelBodyVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)
  const hasFooter = Boolean(footer || footerMeta)

  return (
    <section
      data-slot="frame-panel"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(framePanelVariants({ variant }), className)}
      {...props}
    >
      <RevealStrip slot="header" open={hasHeader}>
        <FrameHeader
          title={title}
          description={description}
          meta={meta}
          actions={actions}
          size={size === "lg" ? "lg" : size === "sm" ? "sm" : "default"}
        />
      </RevealStrip>
      <div data-slot="frame-panel-body" className={framePanelBodyVariants({ size })}>
        {children}
      </div>
      <RevealStrip slot="footer" open={hasFooter}>
        <FrameFooter
          meta={footerMeta}
          size={size === "lg" ? "lg" : size === "sm" ? "sm" : "default"}
        >
          {footer}
        </FrameFooter>
      </RevealStrip>
    </section>
  )
}

export { FramePanel }
