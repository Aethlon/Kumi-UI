import type * as React from "react"

/** Granular cookie choices. `essential` is always on. */
export interface CookiePreferences {
  essential: true
  analytics: boolean
  functional: boolean
  marketing: boolean
}

export interface CookieBannerProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Heading above the consent copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to a cookie icon; pass `null` to suppress
   * it, or any node to replace it.
   */
  icon?: React.ReactNode | null
  /** Small dotmatrix meta label (e.g. "COOKIES", "GDPR") rendered as a Badge. */
  badgeLabel?: string
  /** Initial granular choices before the visitor acts. */
  defaultPreferences?: Partial<Omit<CookiePreferences, "essential">>
  /** Start with the preferences panel expanded. Defaults to `false`. */
  defaultPreferencesOpen?: boolean
  acceptLabel?: string
  declineLabel?: string
  preferencesLabel?: string
  saveLabel?: string
  /** Called with every category on when "Accept all" is pressed. */
  onAccept?: (preferences: CookiePreferences) => void
  /** Called with essential-only preferences when "Decline" is pressed. */
  onDecline?: (preferences: CookiePreferences) => void
  /** Called with the chosen granular preferences on "Save preferences". */
  onSavePreferences?: (preferences: CookiePreferences) => void
  /** Controlled visibility. When provided, it owns whether the banner renders. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called with the next visibility whenever a choice hides the banner. */
  onOpenChange?: (open: boolean) => void
  /** Consent copy. Falls back to a short privacy notice. */
  children?: React.ReactNode
}
