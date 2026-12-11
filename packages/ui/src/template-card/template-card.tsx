import * as React from "react"
import { CheckIcon as Check, PlayIcon as Play } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  templateCardTokenVariants,
  templateCardVariants,
  type TemplateCardVariantProps,
} from "./template-card.variants"
import type { TemplateCardProps, TemplateCardUseDetail } from "./template-card.types"

function sanitizeCount(count: number | undefined): number {
  if (count === undefined || !Number.isFinite(count)) return 0
  return Math.max(0, Math.round(count))
}

function formatUseCount(count: number): string {
  return sanitizeCount(count).toLocaleString("en-US")
}

/** Unique `{token}` names in first-appearance order. */
function tokenNames(template: string): string[] {
  const names = template
    .split(/\{([^{}]+)\}/g)
    .filter((_, index) => index % 2 === 1)
    .map((name) => name.trim())
    .filter(Boolean)
  return [...new Set(names)]
}

function renderTemplate(
  template: string,
  values: TemplateCardProps["values"],
): React.ReactNode[] {
  return template.split(/\{([^{}]+)\}/g).map((part, index) => {
    if (index % 2 === 0) {
      return part ? <React.Fragment key={index}>{part}</React.Fragment> : null
    }
    const name = part.trim()
    const value = values?.[name]
    const filled = value !== undefined && value !== ""
    return (
      <span
        key={index}
        data-slot="template-card-token"
        data-token={name}
        data-filled={filled || undefined}
        title={filled ? `${name}: ${value}` : `Missing value for ${name}`}
        className={templateCardTokenVariants({ filled })}
      >
        {filled ? value : `{${name}}`}
      </span>
    )
  })
}

/*
 * TemplateCard — one reusable prompt. The preview keeps `{placeholder}`
 * tokens legible in brand, the dotmatrix count tracks adoptions, and the
 * Use button toggles an applied state (incrementing the count and firing
 * `onUse` only on the transition into applied).
 */
function TemplateCard({
  title,
  template,
  category,
  icon,
  values,
  useCount,
  applied,
  defaultApplied = false,
  disabled = false,
  onUse,
  onAppliedChange,
  children,
  className,
  variant,
  size,
  "aria-label": ariaLabel,
  ...props
}: TemplateCardProps & TemplateCardVariantProps) {
  const [internalApplied, setInternalApplied] = React.useState(defaultApplied)
  const [count, setCount] = React.useState(() => sanitizeCount(useCount))

  const isApplied = applied ?? internalApplied
  const isEmpty = template.trim() === ""
  const names = tokenNames(template)

  function handleUse() {
    const nextApplied = !isApplied
    if (applied === undefined) setInternalApplied(nextApplied)
    if (nextApplied) {
      const nextCount = count + 1
      setCount(nextCount)
      const detail: TemplateCardUseDetail = { title, template, useCount: nextCount, values }
      onUse?.(detail)
    }
    onAppliedChange?.(nextApplied)
  }

  return (
    <article
      data-slot="template-card"
      data-applied={isApplied}
      aria-label={ariaLabel ?? title}
      className={cn(templateCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          {icon ? (
            <span
              aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <h3 className="min-w-0 text-sm font-normal break-words text-foreground">{title}</h3>
        </div>
        {category ? (
          <Badge
            variant="outline"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest uppercase"
          >
            {category}
          </Badge>
        ) : null}
      </div>

      <div
        data-slot="template-card-preview"
        className="rounded-lg border border-border/35 bg-muted/50 px-3 py-2.5"
      >
        {isEmpty ? (
          <p className="text-sm font-normal text-muted-foreground">No template text yet.</p>
        ) : (
          <p className="text-sm font-normal leading-relaxed break-words text-foreground">
            {renderTemplate(template, values)}
          </p>
        )}
      </div>

      {names.length > 0 ? (
        <ul
          data-slot="template-card-variables"
          aria-label="Template variables"
          className="flex flex-wrap gap-1.5"
        >
          {names.map((name) => {
            const filled = Boolean(values?.[name])
            return (
              <li
                key={name}
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  filled ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground",
                )}
              >
                {`{${name}}`}
              </li>
            )
          })}
        </ul>
      ) : null}

      {children}

      <div className="flex items-center justify-between gap-3">
        <span
          data-slot="template-card-use-count"
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
        >
          {formatUseCount(count)} {count === 1 ? "USE" : "USES"}
        </span>
        <Button
          type="button"
          size="sm"
          variant={isApplied ? "secondary" : "default"}
          aria-pressed={isApplied}
          aria-label={isApplied ? `Applied: ${title}` : `Use template: ${title}`}
          disabled={disabled || isEmpty}
          onClick={handleUse}
        >
          {isApplied ? (
            <Check weight="light" aria-hidden data-icon="inline-start" className="s02-check-pop" />
          ) : (
            <Play weight="light" aria-hidden data-icon="inline-start" />
          )}
          {isApplied ? "Applied" : "Use template"}
        </Button>
      </div>
    </article>
  )
}

export { TemplateCard }
