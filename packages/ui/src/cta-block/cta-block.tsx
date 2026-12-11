import * as React from "react"
import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button, buttonVariants } from "../button/button"
import { ctaBlockVariants, type CtaBlockVariantProps } from "./cta-block.variants"
import type { CtaBlockProps } from "./cta-block.types"

function CtaBlock({
  className,
  surface = "tonal",
  eyebrow,
  title,
  description,
  meta,
  primaryLabel,
  primaryHref,
  onPrimaryClick,
  secondaryLabel,
  secondaryHref,
  onSecondaryClick,
  disabled = false,
  children,
  ...props
}: CtaBlockProps & CtaBlockVariantProps) {
  const headingId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const hasActions = Boolean(primaryLabel || secondaryLabel)

  return (
    <section
      data-slot="cta-block"
      data-surface={surface}
      aria-labelledby={headingId}
      className={cn(ctaBlockVariants({ surface }), className)}
      {...props}
    >
      <div className="flex w-full max-w-2xl flex-col items-center gap-4">
        {eyebrow ? (
          <p
            data-slot="cta-block-eyebrow"
            className="font-dotmatrix text-xs text-muted-foreground"
          >
            {eyebrow}
          </p>
        ) : null}

        <div className="grid gap-2.5">
          <h2
            id={headingId}
            data-slot="cta-block-title"
            className="text-xl font-semibold tracking-tight text-balance text-foreground sm:text-2xl"
          >
            {title}
          </h2>
          {description ? (
            <p
              data-slot="cta-block-description"
              className="mx-auto max-w-xl text-sm leading-relaxed font-normal text-pretty text-muted-foreground sm:text-base"
            >
              {description}
            </p>
          ) : null}
        </div>

        {children}

        {hasActions ? (
          <div
            data-slot="cta-block-actions"
            className="flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row"
          >
            {primaryLabel ? (
              primaryHref ? (
                <a
                  href={disabled ? undefined : primaryHref}
                  aria-disabled={disabled || undefined}
                  tabIndex={disabled ? -1 : undefined}
                  data-slot="button"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "w-full active:scale-[0.98] pointer-coarse:min-h-11 sm:w-auto",
                    disabled && "pointer-events-none opacity-50",
                  )}
                >
                  {primaryLabel}
                  <ArrowRight
                    data-icon="inline-end"
                    size={16}
                    weight="light"
                    aria-hidden
                  />
                </a>
              ) : (
                <Button
                  size="lg"
                  disabled={disabled}
                  onClick={onPrimaryClick}
                  className="w-full active:scale-[0.98] pointer-coarse:min-h-11 sm:w-auto"
                >
                  {primaryLabel}
                  <ArrowRight
                    data-icon="inline-end"
                    size={16}
                    weight="light"
                    aria-hidden
                  />
                </Button>
              )
            ) : null}

            {secondaryLabel ? (
              secondaryHref ? (
                <a
                  href={disabled ? undefined : secondaryHref}
                  aria-disabled={disabled || undefined}
                  tabIndex={disabled ? -1 : undefined}
                  data-slot="button"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "w-full active:scale-[0.98] pointer-coarse:min-h-11 sm:w-auto",
                    disabled && "pointer-events-none opacity-50",
                  )}
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Button
                  variant="ghost"
                  size="lg"
                  disabled={disabled}
                  onClick={onSecondaryClick}
                  className="w-full active:scale-[0.98] pointer-coarse:min-h-11 sm:w-auto"
                >
                  {secondaryLabel}
                </Button>
              )
            ) : null}
          </div>
        ) : null}

        {meta ? (
          <p
            data-slot="cta-block-meta"
            className="font-dotmatrix text-xs text-muted-foreground"
          >
            <span
              key={typeof meta === "string" || typeof meta === "number" ? String(meta) : "meta"}
              className="s02-pop-in inline-block"
              style={{ animationDuration: "200ms" }}
            >
              {meta}
            </span>
          </p>
        ) : null}
      </div>
    </section>
  )
}

export { CtaBlock }
