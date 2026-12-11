import * as React from "react"

import { ShieldCheckIcon as ShieldCheck } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"

import { consentBannerVariants, type ConsentBannerVariantProps } from "./consent-banner.variants"
import type {
  ConsentBannerProps,
  ConsentCategory,
  ConsentPreferences,
} from "./consent-banner.types"

const DEFAULT_CATEGORIES: ConsentCategory[] = [
  {
    id: "essential",
    title: "Essential",
    description: "Required for sign-in, security and core features.",
    defaultChecked: true,
    locked: true,
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Aggregate usage measurement. No cross-site tracking.",
  },
  {
    id: "functional",
    title: "Functional",
    description: "Remembers preferences like theme and language.",
  },
  {
    id: "marketing",
    title: "Marketing",
    description: "Campaigns and measuring ad performance.",
  },
]

function initialPreferences(categories: ConsentCategory[]): ConsentPreferences {
  const next: ConsentPreferences = {}
  for (const category of categories) {
    next[category.id] = category.locked ? true : (category.defaultChecked ?? false)
  }
  return next
}

/** Reduced motion collapses the exit animation, so the card unmounts at once. */
function prefersReducedMotion() {
  return (
    typeof window === "undefined" ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  )
}

/**
 * Keeps the card mounted through its exit animation. `data-open` while
 * entering, `data-closed` while leaving, unmount only after the tween ends.
 */
function useBannerPresence(open: boolean) {
  const [present, setPresent] = React.useState(open)
  const [exiting, setExiting] = React.useState(false)

  React.useEffect(() => {
    if (open) {
      setPresent(true)
      setExiting(false)
      return
    }
    if (!present) return
    if (prefersReducedMotion()) {
      setPresent(false)
      setExiting(false)
      return
    }
    setExiting(true)
  }, [open, present])

  const onAnimationEnd = React.useCallback(() => {
    if (!exiting) return
    setPresent(false)
    setExiting(false)
  }, [exiting])

  // Fallback: if the exit animation never fires (interrupted, display none),
  // still unmount after the longest exit tween.
  React.useEffect(() => {
    if (!exiting) return
    const timer = window.setTimeout(() => {
      setPresent(false)
      setExiting(false)
    }, 400)
    return () => window.clearTimeout(timer)
  }, [exiting])

  return { mounted: present || open, exiting, onAnimationEnd }
}

function ConsentBanner({
  title = "Your privacy choices",
  icon,
  badgeLabel,
  categories = DEFAULT_CATEGORIES,
  acceptAllLabel = "Accept all",
  saveLabel = "Save preferences",
  onSavePreferences,
  onAcceptAll,
  open,
  defaultOpen = true,
  onOpenChange,
  variant,
  size,
  className,
  children,
  onAnimationEnd,
  ...props
}: ConsentBannerProps & ConsentBannerVariantProps) {
  const uid = React.useId().replace(/:/g, "")
  const titleId = `${uid}-title`
  const descriptionId = `${uid}-description`

  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [preferences, setPreferences] = React.useState<ConsentPreferences>(() =>
    initialPreferences(categories),
  )

  const visible = open ?? internalOpen
  const { mounted, exiting, onAnimationEnd: onExitEnd } = useBannerPresence(visible)

  if (!mounted) return null

  const glyph =
    icon === undefined ? (
      <ShieldCheck size={16} weight="light" aria-hidden />
    ) : (
      icon
    )

  function resolvedPreferences(source: ConsentPreferences): ConsentPreferences {
    const next: ConsentPreferences = {}
    for (const category of categories) {
      next[category.id] = category.locked ? true : (source[category.id] ?? false)
    }
    return next
  }

  function hide(next: ConsentPreferences) {
    setPreferences(next)
    setInternalOpen(false)
    onOpenChange?.(false)
  }

  function savePreferences() {
    const next = resolvedPreferences(preferences)
    hide(next)
    onSavePreferences?.(next)
  }

  function acceptAll() {
    const next: ConsentPreferences = {}
    for (const category of categories) {
      next[category.id] = true
    }
    hide(next)
    onAcceptAll?.(next)
  }

  return (
    <div
      data-slot="consent-banner"
      data-open={exiting ? undefined : true}
      data-closed={exiting ? true : undefined}
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cn(consentBannerVariants({ variant, size }), className)}
      onAnimationEnd={(event) => {
        onAnimationEnd?.(event)
        if (event.target === event.currentTarget) onExitEnd()
      }}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        {glyph ? (
          <span
            data-slot="consent-banner-icon"
            aria-hidden
            className="mt-px shrink-0 text-rx-emerald [&>svg]:size-4"
          >
            {glyph}
          </span>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p id={titleId} data-slot="consent-banner-title" className="text-balance text-foreground">
            {title}
            {badgeLabel ? (
              <Badge
                variant="secondary"
                className="font-dotmatrix ml-2 align-middle tracking-wide uppercase"
              >
                {badgeLabel}
              </Badge>
            ) : null}
          </p>
          <p id={descriptionId} data-slot="consent-banner-description" className="text-balance text-muted-foreground">
            {children ??
              "Choose what Kumi may use. Essential keeps the workspace running; everything else is optional and can be changed any time."}
          </p>
        </div>
      </div>

      <div
        data-slot="consent-banner-categories"
        className="mt-3 max-h-72 overflow-y-auto overscroll-contain border-t border-border/35"
      >
        {categories.map((category) => {
          const labelId = `${uid}-${category.id}-label`
          const checked = category.locked
            ? true
            : (preferences[category.id] ?? false)
          return (
            <div
              key={category.id}
              className="flex items-center justify-between gap-3 border-b border-border/35 py-2.5 last:border-b-0"
            >
              <div className="min-w-0">
                <p id={labelId} className="text-foreground">
                  {category.title}
                  {category.locked ? (
                    <span className="font-dotmatrix ml-2 text-xs tracking-wide text-muted-foreground uppercase">
                      Always on
                    </span>
                  ) : null}
                </p>
                {category.description ? (
                  <p className="text-xs text-balance text-muted-foreground">
                    {category.description}
                  </p>
                ) : null}
              </div>
              {category.locked ? (
                <Switch checked disabled aria-labelledby={labelId} />
              ) : (
                <Switch
                  checked={checked}
                  aria-labelledby={labelId}
                  onCheckedChange={(next) =>
                    setPreferences((current) => ({ ...current, [category.id]: next }))
                  }
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="min-h-11"
          onClick={acceptAll}
        >
          {acceptAllLabel}
        </Button>
        <Button type="button" size="sm" className="min-h-11" onClick={savePreferences}>
          {saveLabel}
        </Button>
      </div>
    </div>
  )
}

export { ConsentBanner }
