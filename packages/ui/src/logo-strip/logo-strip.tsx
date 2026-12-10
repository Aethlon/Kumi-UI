import { cn } from "@kumi/utils"

import {
  logoStripItemVariants,
  logoStripVariants,
  type LogoStripItemVariantProps,
  type LogoStripVariantProps,
} from "./logo-strip.variants"
import type { LogoStripItemProps, LogoStripProps } from "./logo-strip.types"

function initialsFor(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("")
}

function LogoStripTile({
  name,
  mark,
  active = false,
  tileVariant,
  className,
}: {
  name: string
  mark?: React.ReactNode
  active?: boolean
  tileVariant?: LogoStripItemVariantProps["variant"]
  className?: string
}) {
  return (
    <span
      className={cn(
        logoStripItemVariants({ variant: tileVariant }),
        active && "border-brand/60 bg-accent text-foreground",
        className,
      )}
    >
      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border/35 bg-muted/60 font-dotmatrix text-xs text-muted-foreground">
        {mark ?? initialsFor(name)}
      </span>
      <span className="truncate">{name}</span>
    </span>
  )
}

function LogoStrip({
  label,
  logos,
  selectedId = null,
  onSelect,
  variant,
  size,
  className,
  children,
  ...props
}: LogoStripProps & LogoStripVariantProps) {
  const interactive = Boolean(onSelect)
  const tileVariant = variant === "quiet" ? "quiet" : variant === "framed" ? "framed" : "default"

  return (
    <section
      data-slot="logo-strip"
      data-variant={variant ?? "default"}
      aria-label={label}
      className={cn(logoStripVariants({ variant, size }), className)}
      {...props}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col items-center gap-4">
        {label ? (
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">{label}</span>
        ) : null}
        {children ?? (
          <div className="s02-list-in flex w-full min-w-0 flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {logos?.map((logo) => {
              const active = interactive && selectedId === logo.id
              return interactive ? (
                <button
                  key={logo.id}
                  type="button"
                  data-slot="logo-strip-item"
                  data-active={active || undefined}
                  aria-pressed={active}
                  aria-label={logo.name}
                  onClick={() => onSelect?.(logo.id)}
                  className="min-w-0 rounded-lg outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:active:scale-[0.98]"
                >
                  <LogoStripTile name={logo.name} mark={logo.mark} active={active} tileVariant={tileVariant} />
                </button>
              ) : (
                <LogoStripTile
                  key={logo.id}
                  name={logo.name}
                  mark={logo.mark}
                  tileVariant={tileVariant}
                  className="[&>[data-slot]]:contents"
                />
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

function LogoStripItem({
  name,
  mark,
  active = false,
  variant,
  className,
  children,
  ...props
}: LogoStripItemProps & LogoStripItemVariantProps) {
  return (
    <button
      type="button"
      data-slot="logo-strip-item"
      data-active={active || undefined}
      aria-pressed={active}
      className="min-w-0 rounded-lg outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:active:scale-[0.98]"
      {...props}
    >
      <LogoStripTile
        name={name}
        mark={mark ?? children}
        active={active}
        tileVariant={variant}
        className={className}
      />
    </button>
  )
}

export { LogoStrip, LogoStripItem }
