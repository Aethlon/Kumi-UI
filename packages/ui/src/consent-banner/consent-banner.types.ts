import type * as React from "react"

/** One consent purpose row. Locked categories are always saved as `true`. */
export interface ConsentCategory {
  /** Stable key used in the preferences record passed to the save callbacks. */
  id: string
  /** Row title, also the Switch's accessible name. */
  title: React.ReactNode
  /** Optional supporting copy under the title. */
  description?: React.ReactNode
  /** Initial toggle state. Defaults to `false`. */
  defaultChecked?: boolean
  /** When `true`, the toggle renders checked and disabled ("Always on"). */
  locked?: boolean
}

/** Preferences record keyed by `ConsentCategory.id`. */
export type ConsentPreferences = Record<string, boolean>

export interface ConsentBannerProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Heading above the consent copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to a shield-check icon; pass `null` to
   * suppress it, or any node to replace it.
   */
  icon?: React.ReactNode | null
  /** Small dotmatrix meta label (e.g. "GDPR", "PRIVACY") rendered as a Badge. */
  badgeLabel?: string
  /**
   * Consent purposes with their toggles. Defaults to Essential (locked),
   * Analytics, Functional and Marketing.
   */
  categories?: ConsentCategory[]
  acceptAllLabel?: string
  saveLabel?: string
  /** Called with the granular choices when "Save preferences" is pressed. */
  onSavePreferences?: (preferences: ConsentPreferences) => void
  /** Called with every category `true` when "Accept all" is pressed. */
  onAcceptAll?: (preferences: ConsentPreferences) => void
  /** Controlled visibility. When provided, it owns whether the banner renders. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called with the next visibility whenever a choice hides the banner. */
  onOpenChange?: (open: boolean) => void
  /** Consent copy. Falls back to a short privacy notice. */
  children?: React.ReactNode
}
