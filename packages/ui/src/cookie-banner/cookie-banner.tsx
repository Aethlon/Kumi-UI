import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"

import { CookieIcon as Cookie } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"

import { cookieBannerVariants, type CookieBannerVariantProps } from "./cookie-banner.variants"
import type { CookieBannerProps, CookiePreferences } from "./cookie-banner.types"

const CATEGORIES: Array<{
  key: keyof CookiePreferences
  title: string
  description: string
  locked?: boolean
}> = [
  {
    key: "essential",
    title: "Essential",
    description: "Required for sign-in, security and core features.",
    locked: true,
  },
  {
    key: "analytics",
    title: "Analytics",
    description: "Helps us understand aggregate usage. No cross-site tracking.",
  },
  {
    key: "functional",
    title: "Functional",
    description: "Remembers preferences like theme and language.",
  },
  {
    key: "marketing",
    title: "Marketing",
    description: "Used for campaigns and measuring ad performance.",
  },
]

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

function CookieBanner({
  title = "We value your privacy",
  icon,
  badgeLabel,
  defaultPreferences,
  defaultPreferencesOpen = false,
  acceptLabel = "Accept all",
  declineLabel = "Decline",
  preferencesLabel = "Preferences",
  saveLabel = "Save preferences",
  onAccept,
  onDecline,
  onSavePreferences,
  open,
  defaultOpen = true,
  onOpenChange,
  variant,
  size,
  className,
  children,
  onAnimationEnd,
  ...props
}: CookieBannerProps & CookieBannerVariantProps) {
  const uid = React.useId().replace(/:/g, "")
  const titleId = `${uid}-title`
  const descriptionId = `${uid}-description`
  const panelId = `${uid}-preferences`

  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [preferencesOpen, setPreferencesOpen] = React.useState(defaultPreferencesOpen)
  const [preferences, setPreferences] = React.useState<CookiePreferences>({
    essential: true,
    analytics: defaultPreferences?.analytics ?? false,
    functional: defaultPreferences?.functional ?? false,
    marketing: defaultPreferences?.marketing ?? false,
  })

  const visible = open ?? internalOpen
  const { mounted, exiting, onAnimationEnd: onExitEnd } = useBannerPresence(visible)

  if (!mounted) return null

  const glyph =
    icon === undefined ? (
      <Cookie size={16} weight="light" aria-hidden />
    ) : (
      icon
    )

  function hide(next: CookiePreferences) {
    setPreferences(next)
    setInternalOpen(false)
    onOpenChange?.(false)
  }

  function acceptAll() {
    const next: CookiePreferences = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
    }
    hide(next)
    onAccept?.(next)
  }

  function declineAll() {
    const next: CookiePreferences = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
    }
    hide(next)
    onDecline?.(next)
  }

  function savePreferences() {
    const next: CookiePreferences = { ...preferences, essential: true }
    hide(next)
    onSavePreferences?.(next)
  }

  return (
    <div
      data-slot="cookie-banner"
      data-open={exiting ? undefined : true}
      data-closed={exiting ? true : undefined}
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cn(cookieBannerVariants({ variant, size }), className)}
      onAnimationEnd={(event) => {
        onAnimationEnd?.(event)
        if (event.target === event.currentTarget) onExitEnd()
      }}
      {...props}
    >
      <CollapsiblePrimitive.Root open={preferencesOpen} onOpenChange={setPreferencesOpen}>
        <div className="flex min-w-0 items-start gap-2.5">
          {glyph ? (
            <span
              data-slot="cookie-banner-icon"
              aria-hidden
              className="mt-px shrink-0 text-rx-amber [&>svg]:size-4"
            >
              {glyph}
            </span>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p id={titleId} data-slot="cookie-banner-title" className="text-balance text-foreground">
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
            <p id={descriptionId} data-slot="cookie-banner-description" className="text-balance text-muted-foreground">
              {children ??
                "We use cookies to run the workspace, remember your settings and — only with your permission — measure usage. Choose accept all, decline, or fine-tune below."}
            </p>
          </div>
        </div>

        <CollapsiblePrimitive.Panel
          id={panelId}
          data-slot="cookie-banner-preferences"
          className="mt-4 overflow-hidden border-t border-border/35 pt-1 data-open:s02-menu-in data-closed:s02-menu-out data-open:[animation-timing-function:var(--ease-snappy)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none"
        >
          {CATEGORIES.map((category) => {
            const checked = preferences[category.key]
            const labelId = `${uid}-${category.key}-label`
            return (
              <div
                key={category.key}
                className="flex items-center justify-between gap-3 py-2.5"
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
                  <p className="text-xs text-balance text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                {category.locked ? (
                  <Switch checked disabled aria-labelledby={labelId} />
                ) : (
                  <Switch
                    checked={checked}
                    aria-labelledby={labelId}
                    onCheckedChange={(next) =>
                      setPreferences((current) => ({
                        ...current,
                        [category.key]: next,
                      }))
                    }
                  />
                )}
              </div>
            )
          })}
          <div className="flex justify-end pt-2">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="min-h-11"
              onClick={savePreferences}
            >
              {saveLabel}
            </Button>
          </div>
        </CollapsiblePrimitive.Panel>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" className="min-h-11" onClick={acceptAll}>
            {acceptLabel}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="min-h-11"
            onClick={declineAll}
          >
            {declineLabel}
          </Button>
          <CollapsiblePrimitive.Trigger
            render={<Button type="button" size="sm" variant="ghost" className="min-h-11" />}
          >
            {preferencesLabel}
          </CollapsiblePrimitive.Trigger>
        </div>
      </CollapsiblePrimitive.Root>
    </div>
  )
}

export { CookieBanner }
