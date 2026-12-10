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
      className={cn(framePanelVariants({ variant }), className)}
      {...props}
    >
      {hasHeader ? (
        <FrameHeader
          title={title}
          description={description}
          meta={meta}
          actions={actions}
          size={size === "lg" ? "lg" : size === "sm" ? "sm" : "default"}
        />
      ) : null}
      <div
        data-slot="frame-panel-body"
        className={framePanelBodyVariants({ size })}
      >
        {children}
      </div>
      {hasFooter ? (
        <FrameFooter meta={footerMeta} size={size === "lg" ? "lg" : size === "sm" ? "sm" : "default"}>
          {footer}
        </FrameFooter>
      ) : null}
    </section>
  )
}

export { FramePanel }
