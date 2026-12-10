import * as React from "react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

import { heroBandVariants, type HeroBandVariantProps } from "./hero-band.variants"
import type { HeroBandProps } from "./hero-band.types"

/* One-shot mount reveal: copy settles in reading order, capped at 240ms of
   stagger so the whole band is still in under a third of a second. The global
   reduced-motion guard collapses the animation and its delay to the end state. */
const reveal = "motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
const at = (ms: number): React.CSSProperties => ({ animationDelay: `${ms}ms` })

function HeroBand({
  eyebrow,
  title,
  accent,
  description,
  actions,
  meta,
  media,
  headingLevel = 1,
  align = "left",
  variant,
  size,
  className,
  children,
  ...props
}: HeroBandProps & HeroBandVariantProps) {
  const Heading = headingLevel === 2 ? "h2" : "h1"
  const centered = align === "center"

  return (
    <section
      data-slot="hero-band"
      data-align={align}
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={cn(heroBandVariants({ variant, size, align }), className)}
      {...props}
    >
      <div
        className={cn(
          "mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-6",
          media && !centered && "md:flex-row md:items-center",
          centered && "items-center text-center",
        )}
      >
        <div
          className={cn(
            "flex min-w-0 flex-col gap-4",
            centered ? "items-center" : "items-start",
            media && !centered && "flex-1",
          )}
        >
          {eyebrow ? (
            <Badge variant="outline" className={cn("font-dotmatrix uppercase", reveal)}>
              {eyebrow}
            </Badge>
          ) : null}
          {title || accent ? (
            <Heading
              className={cn(
                "text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl",
                reveal,
              )}
              style={at(60)}
            >
              {title}
              {accent ? (
                <>
                  {" "}
                  <span className="font-emphasis text-brand italic transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none">
                    {accent}
                  </span>
                </>
              ) : null}
            </Heading>
          ) : null}
          {description ? (
            <p
              className={cn(
                "max-w-xl text-base font-normal text-muted-foreground text-pretty",
                reveal,
              )}
              style={at(120)}
            >
              {description}
            </p>
          ) : null}
          {children ? (
            <div className={cn("min-w-0 w-full", reveal)} style={at(150)}>
              {children}
            </div>
          ) : null}
          {actions ? (
            <div
              className={cn("flex flex-wrap items-center gap-2", reveal)}
              style={at(180)}
            >
              {actions}
            </div>
          ) : null}
          {meta ? (
            <span
              className={cn("font-dotmatrix text-xs text-muted-foreground", reveal)}
              style={at(220)}
            >
              {meta}
            </span>
          ) : null}
        </div>
        {media ? (
          <div
            data-slot="hero-band-media"
            className={cn(
              "min-w-0 shrink-0",
              !centered && "md:w-72",
              "motion-safe:[animation:s02-fade-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none",
            )}
            style={at(180)}
          >
            {media}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { HeroBand }
