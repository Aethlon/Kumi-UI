import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  instrumentFrameBodyVariants,
  instrumentFrameReadoutValueVariants,
  instrumentFrameVariants,
  type InstrumentFrameBodyVariantProps,
  type InstrumentFrameVariantProps,
} from "./instrument-frame.variants"
import type { InstrumentFrameProps } from "./instrument-frame.types"

function InstrumentFrame({
  title,
  meta,
  statusLabel,
  live = true,
  readouts,
  actions,
  footer,
  variant,
  size,
  className,
  children,
  ...props
}: InstrumentFrameProps &
  InstrumentFrameVariantProps &
  InstrumentFrameBodyVariantProps) {
  const hasHeader = Boolean(title || meta || statusLabel || actions)
  const hasReadouts = Boolean(readouts && readouts.length > 0)

  return (
    <section
      data-slot="instrument-frame"
      className={cn(instrumentFrameVariants({ variant }), className)}
      {...props}
    >
      {hasHeader ? (
        <header
          data-slot="instrument-frame-header"
          className="flex min-w-0 items-center gap-3 border-b border-border/35 bg-muted/40 px-4 py-2.5"
        >
          {live && !statusLabel ? (
            <span
              aria-hidden
              data-slot="instrument-frame-live-dot"
              className="s02-breathe size-1.5 shrink-0 rounded-full bg-rx-emerald"
            />
          ) : null}
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            {title ? (
              <span
                data-slot="instrument-frame-title"
                className="truncate text-sm font-normal text-foreground"
              >
                {title}
              </span>
            ) : null}
            {meta ? (
              <span
                data-slot="instrument-frame-meta"
                className="shrink-0 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase"
              >
                {meta}
              </span>
            ) : null}
          </div>
          {statusLabel ? (
            <Badge
              variant="outline"
              data-slot="instrument-frame-status"
              className="shrink-0 font-dotmatrix text-xs tracking-wider uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {statusLabel}
            </Badge>
          ) : null}
          {actions ? (
            <div
              data-slot="instrument-frame-actions"
              className="flex shrink-0 items-center gap-2 [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-0"
            >
              {actions}
            </div>
          ) : null}
        </header>
      ) : null}
      {hasReadouts ? (
        <div
          data-slot="instrument-frame-readouts"
          className="s02-list-in flex flex-wrap border-b border-border/25 bg-muted/30"
        >
          {readouts!.map((readout) => (
            <div
              key={readout.label}
              data-slot="instrument-frame-readout"
              className="flex min-w-28 flex-1 flex-col gap-0.5 px-3 py-2"
            >
              <span className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
                {readout.label}
              </span>
              <span
                data-slot="instrument-frame-readout-value"
                className={cn(
                  instrumentFrameReadoutValueVariants({ tone: readout.tone }),
                )}
              >
                {readout.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
      <div
        data-slot="instrument-frame-body"
        className={instrumentFrameBodyVariants({ size })}
      >
        {children}
      </div>
      {footer ? (
        <footer
          data-slot="instrument-frame-footer"
          className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-border/35 px-4 py-2.5 text-sm font-normal text-muted-foreground"
        >
          {footer}
        </footer>
      ) : null}
    </section>
  )
}

export { InstrumentFrame }
