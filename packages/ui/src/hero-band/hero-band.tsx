import * as React from "react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"

import { heroBandVariants, type HeroBandVariantProps } from "./hero-band.variants"
import type { HeroBandProps } from "./hero-band.types"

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
            <Badge variant="outline" className="font-dotmatrix uppercase">
              {eyebrow}
            </Badge>
          ) : null}
          {title || accent ? (
            <Heading className="text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
              {title}
              {accent ? (
                <>
                  {" "}
                  <span className="font-emphasis text-brand italic">{accent}</span>
                </>
              ) : null}
            </Heading>
          ) : null}
          {description ? (
            <p className="max-w-xl text-base font-normal text-muted-foreground text-pretty">
              {description}
            </p>
          ) : null}
          {children}
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          {meta ? (
            <span className="font-dotmatrix text-xs text-muted-foreground">{meta}</span>
          ) : null}
        </div>
        {media ? (
          <div data-slot="hero-band-media" className={cn("min-w-0 shrink-0", !centered && "md:w-72")}>
            {media}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { HeroBand }
