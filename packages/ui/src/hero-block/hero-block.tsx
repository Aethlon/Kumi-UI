import type * as React from "react"
import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { HeroBlockAction, HeroBlockProps } from "./hero-block.types"
import {
  heroBlockActionsVariants,
  heroBlockHeadingVariants,
  heroBlockMetaVariants,
  heroBlockSubcopyVariants,
  heroBlockVariants,
  type HeroBlockVariantProps,
} from "./hero-block.variants"

const DEFAULT_HEADING = "Interfaces engineered for autonomous systems."
const DEFAULT_DESCRIPTION =
  "A flat matte landing hero with an eyebrow, one emphasized headline word, dual calls to action, and a mono meta line — composed from semantic tokens only."

function emphasizeHeading(
  heading: React.ReactNode,
  accentWord: string | undefined,
  emphasizeAccent: boolean,
): React.ReactNode {
  if (!emphasizeAccent || !accentWord || typeof heading !== "string") {
    return heading
  }
  const index = heading.indexOf(accentWord)
  if (index === -1) return heading
  return (
    <>
      {heading.slice(0, index)}
      <span data-slot="hero-block-accent" className="font-emphasis">
        {accentWord}
      </span>
      {heading.slice(index + accentWord.length)}
    </>
  )
}

function renderAction(
  action: HeroBlockAction | null | undefined,
  variant: "default" | "secondary",
  isPrimary: boolean,
) {
  if (!action) return null

  const icon =
    action.icon !== undefined ? (
      action.icon
    ) : isPrimary ? (
      <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
    ) : null

  const content = (
    <>
      {action.label}
      {icon}
    </>
  )
  const className =
    "min-h-11 w-full shrink-0 gap-2 px-5 focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"

  if (action.href) {
    return (
      <Button
        variant={variant}
        size="lg"
        nativeButton={false}
        render={<a href={action.href} />}
        onClick={action.onClick}
        disabled={action.disabled}
        aria-label={action.ariaLabel}
        className={className}
      >
        {content}
      </Button>
    )
  }

  return (
    <Button
      type="button"
      variant={variant}
      size="lg"
      onClick={action.onClick}
      disabled={action.disabled}
      aria-label={action.ariaLabel}
      className={className}
    >
      {content}
    </Button>
  )
}

function HeroBlock({
  align = "center",
  eyebrow,
  heading = DEFAULT_HEADING,
  accentWord = "autonomous",
  emphasizeAccent = true,
  description = DEFAULT_DESCRIPTION,
  primaryAction = { label: "Get started" },
  secondaryAction = { label: "Read the docs" },
  meta,
  children,
  className,
  ...props
}: HeroBlockProps & HeroBlockVariantProps) {
  const hasActions = Boolean(primaryAction ?? secondaryAction)

  return (
    <section
      data-slot="hero-block"
      data-align={align}
      className={cn(heroBlockVariants({ align }), className)}
      {...props}
    >
      {eyebrow ? (
        <div data-slot="hero-block-eyebrow" className="flex max-w-full">
          <Badge variant="outline" className="max-w-full gap-1.5 border-border/35">
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-brand"
            />
            <span className="truncate font-dotmatrix text-[0.65rem] tracking-[0.14em] uppercase">
              {eyebrow}
            </span>
          </Badge>
        </div>
      ) : null}

      {heading != null ? (
        <h1
          data-slot="hero-block-heading"
          className={heroBlockHeadingVariants({ align })}
        >
          {emphasizeHeading(heading, accentWord, emphasizeAccent)}
        </h1>
      ) : null}

      {description ? (
        <p
          data-slot="hero-block-subcopy"
          className={heroBlockSubcopyVariants({ align })}
        >
          {description}
        </p>
      ) : null}

      {hasActions ? (
        <div
          data-slot="hero-block-actions"
          className={heroBlockActionsVariants({ align })}
        >
          {renderAction(primaryAction, "default", true)}
          {renderAction(secondaryAction, "secondary", false)}
        </div>
      ) : null}

      {children ? (
        <div data-slot="hero-block-extra" className="w-full">
          {children}
        </div>
      ) : null}

      {meta ? (
        <p data-slot="hero-block-meta" className={heroBlockMetaVariants({ align })}>
          {meta}
        </p>
      ) : null}
    </section>
  )
}

export { HeroBlock }
