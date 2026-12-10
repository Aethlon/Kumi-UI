import * as React from "react"

import { cn } from "@kumi/utils"

import { FrameFooter } from "../frame-footer/frame-footer"
import { FrameHeader } from "../frame-header/frame-header"
import type { FrameLayoutProps } from "./frame-layout.types"
import { frameLayoutVariants, type FrameLayoutVariantProps } from "./frame-layout.variants"

/* Inline reveal for the header/footer strips: grid-template-rows 0fr → 1fr
   plus opacity, driven by the open state so both directions animate. The last
   open content is kept while collapsed (inert + aria-hidden) so the exit has
   something to collapse instead of vanishing. Re-toggling mid-tween simply
   reverses from the current computed row. */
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
      data-slot={`frame-layout-${slot}-reveal`}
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

function FrameLayout({
  title,
  description,
  meta,
  actions,
  footer,
  footerMeta,
  variant,
  className,
  children,
  ...props
}: FrameLayoutProps & FrameLayoutVariantProps) {
  const hasHeader = Boolean(title || description || meta || actions)
  const hasFooter = Boolean(footer || footerMeta)

  return (
    <section
      data-slot="frame-layout"
      data-variant={variant ?? "default"}
      className={cn(frameLayoutVariants({ variant }), className)}
      {...props}
    >
      <RevealStrip slot="header" open={hasHeader}>
        <FrameHeader title={title} description={description} meta={meta} actions={actions} />
      </RevealStrip>
      <div data-slot="frame-layout-body" className="flex min-h-0 min-w-0 flex-1 flex-col">
        {children}
      </div>
      <RevealStrip slot="footer" open={hasFooter}>
        <FrameFooter meta={footerMeta}>{footer}</FrameFooter>
      </RevealStrip>
    </section>
  )
}

export { FrameLayout }
