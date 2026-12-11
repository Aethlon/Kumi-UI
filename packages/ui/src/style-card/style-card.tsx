import * as React from "react"

import { CheckIcon, CopyIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type {
  StyleCardProps,
  StyleSwatch,
  StyleSwatchToken,
} from "./style-card.types"
import { styleCardVariants, type StyleCardVariantProps } from "./style-card.variants"

/* Static token map — every value is a semantic/`--rx-*` utility, so the
   strip survives light mode and never reaches for raw hex. */
const SWATCH_CLASS: Record<StyleSwatchToken, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  primary: "bg-primary",
  muted: "bg-muted",
}

const DEFAULT_SWATCHES: StyleSwatch[] = [
  { token: "brand" },
  { token: "violet" },
  { token: "cyan" },
  { token: "emerald" },
  { token: "amber" },
]

function normaliseSwatch(swatch: StyleSwatch["token"] | StyleSwatch): StyleSwatch {
  if (typeof swatch === "string") return { token: swatch }
  return swatch
}

function swatchLabel(swatch: StyleSwatch): string {
  if (swatch.label) return swatch.label
  return swatch.token.charAt(0).toUpperCase() + swatch.token.slice(1)
}

/** Clipboard write with a textarea fallback for non-secure contexts. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
    throw new Error("Clipboard API unavailable")
  } catch {
    try {
      const textarea = document.createElement("textarea")
      textarea.value = text
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand("copy")
      textarea.remove()
      return copied
    } catch {
      return false
    }
  }
}

function StyleCard({
  name,
  descriptor,
  badge,
  swatches = DEFAULT_SWATCHES,
  prompt,
  selected,
  defaultSelected = false,
  onSelectedChange,
  onCopyPrompt,
  applyLabel = "Apply",
  selectedLabel = "Applied",
  disabled = false,
  meta,
  children,
  variant,
  size,
  className,
  ...props
}: StyleCardProps & Omit<StyleCardVariantProps, "selected">) {
  const isControlled = selected !== undefined
  const [internalSelected, setInternalSelected] = React.useState(defaultSelected)
  const isSelected = isControlled ? selected : internalSelected

  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  const palette = swatches.map(normaliseSwatch)
  const paletteLabel =
    palette.length > 0
      ? `${name} palette: ${palette.map(swatchLabel).join(", ")}`
      : `${name} palette`

  function toggleSelected() {
    const next = !isSelected
    if (!isControlled) setInternalSelected(next)
    onSelectedChange?.(next)
  }

  async function handleCopyPrompt() {
    if (!prompt) return
    await copyText(prompt)
    setCopied(true)
    onCopyPrompt?.(prompt)
  }

  return (
    <article
      data-slot="style-card"
      data-selected={isSelected || undefined}
      data-state={isSelected ? "selected" : "idle"}
      aria-disabled={disabled || undefined}
      className={cn(styleCardVariants({ variant, size, selected: isSelected }), className)}
      {...props}
    >
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div data-slot="style-card-name" className="truncate text-sm font-normal text-foreground">
            {name}
          </div>
          {descriptor ? (
            <p
              data-slot="style-card-descriptor"
              className="mt-0.5 line-clamp-2 text-xs font-normal text-muted-foreground"
            >
              {descriptor}
            </p>
          ) : null}
        </div>
        {badge ? (
          <Badge
            variant="secondary"
            data-slot="style-card-badge"
            className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wider uppercase"
          >
            {badge}
          </Badge>
        ) : null}
      </div>

      {palette.length > 0 ? (
        <div
          data-slot="style-card-swatches"
          role="img"
          aria-label={paletteLabel}
          className="flex h-10 overflow-hidden rounded-lg border border-border/35"
        >
          {palette.map((swatch, index) => {
            const label = swatchLabel(swatch)
            return (
              <span
                key={`${swatch.token}-${index}`}
                data-slot="style-card-swatch"
                data-swatch={swatch.token}
                title={label}
                aria-hidden="true"
                className={cn("h-full min-w-0 flex-1", SWATCH_CLASS[swatch.token])}
              />
            )
          })}
        </div>
      ) : null}

      {prompt ? (
        <div
          data-slot="style-card-prompt-row"
          className="flex items-center gap-2 rounded-lg border border-border/35 bg-muted/45 px-2.5 py-1.5"
        >
          <code
            data-slot="style-card-prompt"
            title={prompt}
            className="min-w-0 flex-1 truncate font-dotmatrix text-xs font-normal text-muted-foreground"
          >
            {prompt}
          </code>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            onClick={handleCopyPrompt}
            aria-label={copied ? "Copied" : `Copy prompt for ${name}`}
            data-slot="style-card-copy"
            className="shrink-0 gap-1 text-muted-foreground hover:text-foreground"
          >
            {copied ? (
              <CheckIcon data-icon="inline-start" className="s02-check-pop text-brand" aria-hidden />
            ) : (
              <CopyIcon data-icon="inline-start" aria-hidden />
            )}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </Button>
        </div>
      ) : null}

      {children}

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant={isSelected ? "default" : "secondary"}
          size="sm"
          disabled={disabled}
          onClick={toggleSelected}
          aria-pressed={isSelected}
          data-slot="style-card-apply"
          className="flex-1"
        >
          {isSelected ? (
            <CheckIcon data-icon="inline-start" className="s02-check-pop" aria-hidden />
          ) : null}
          {isSelected ? selectedLabel : applyLabel}
        </Button>
        {meta ? (
          <span
            data-slot="style-card-meta"
            className="shrink-0 font-dotmatrix text-xs font-normal text-muted-foreground"
          >
            {meta}
          </span>
        ) : null}
      </div>
    </article>
  )
}

export { StyleCard }
