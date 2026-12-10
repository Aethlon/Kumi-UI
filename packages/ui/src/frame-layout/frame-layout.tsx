import { cn } from "@kumi/utils"

import { FrameFooter } from "../frame-footer/frame-footer"
import { FrameHeader } from "../frame-header/frame-header"
import type { FrameLayoutProps } from "./frame-layout.types"
import { frameLayoutVariants, type FrameLayoutVariantProps } from "./frame-layout.variants"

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
      className={cn(frameLayoutVariants({ variant }), className)}
      {...props}
    >
      {hasHeader ? (
        <FrameHeader title={title} description={description} meta={meta} actions={actions} />
      ) : null}
      <div data-slot="frame-layout-body" className="flex min-h-0 min-w-0 flex-1 flex-col">
        {children}
      </div>
      {hasFooter ? <FrameFooter meta={footerMeta}>{footer}</FrameFooter> : null}
    </section>
  )
}

export { FrameLayout }
