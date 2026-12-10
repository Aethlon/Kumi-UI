import { cn } from "@kumi/utils"

import { ctaBandVariants, type CtaBandVariantProps } from "./cta-band.variants"
import type { CtaBandProps } from "./cta-band.types"

function CtaBand({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  meta,
  headingLevel = 2,
  variant,
  size,
  className,
  children,
  ...props
}: CtaBandProps & CtaBandVariantProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2"
  const brand = variant === "brand"

  return (
    <section
      data-slot="cta-band"
      data-variant={variant ?? "default"}
      className={cn(ctaBandVariants({ variant, size }), className)}
      {...props}
    >
      <div className="s02-list-in mx-auto flex w-full min-w-0 max-w-5xl flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {eyebrow ? (
            <span
              className={cn(
                "font-dotmatrix text-xs uppercase",
                brand ? "text-brand-foreground/80" : "text-muted-foreground",
              )}
            >
              {eyebrow}
            </span>
          ) : null}
          {title ? (
            <Heading
              className={cn(
                "text-xl font-semibold tracking-tight text-balance",
                brand ? "text-brand-foreground" : "text-foreground",
              )}
            >
              {title}
            </Heading>
          ) : null}
          {description ? (
            <p
              className={cn(
                "max-w-xl text-sm font-normal text-pretty",
                brand ? "text-brand-foreground/80" : "text-muted-foreground",
              )}
            >
              {description}
            </p>
          ) : null}
          {children}
          {meta ? (
            <span
              className={cn(
                "font-dotmatrix text-xs tabular-nums",
                brand ? "text-brand-foreground/70" : "text-muted-foreground",
              )}
            >
              {meta}
            </span>
          ) : null}
        </div>
        {primaryAction || secondaryAction ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2 [&_a]:max-sm:min-h-11 [&_button]:max-sm:min-h-11">
            {primaryAction}
            {secondaryAction}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { CtaBand }
