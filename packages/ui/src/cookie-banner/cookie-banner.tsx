import * as React from "react"

import { Cookie } from "@phosphor-icons/react"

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
  if (!visible) return null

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
      role="region"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={cn(cookieBannerVariants({ variant, size }), className)}
      {...props}
    >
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

      {preferencesOpen ? (
        <div
          id={panelId}
          data-slot="cookie-banner-preferences"
          className="mt-4 border-t border-border/35 pt-1"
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
            <Button type="button" size="sm" variant="secondary" onClick={savePreferences}>
              {saveLabel}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={acceptAll}>
          {acceptLabel}
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={declineAll}>
          {declineLabel}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-expanded={preferencesOpen}
          aria-controls={panelId}
          onClick={() => setPreferencesOpen((value) => !value)}
        >
          {preferencesLabel}
        </Button>
      </div>
    </div>
  )
}

export { CookieBanner }
