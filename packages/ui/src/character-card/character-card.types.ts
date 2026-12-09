import type * as React from "react"

/** Mood shown by the status dot on the portrait band. */
export type CharacterCardMood = "cheerful" | "calm" | "focused" | "weary" | "mischievous"

/** Card density: `default` shows the full portrait band, `compact` shrinks it. */
export type CharacterCardLayout = "default" | "compact"

export interface CharacterCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Character display name. First letters of the first two words form the initials sigil. */
  name: string
  /** Role label rendered as a badge beside the name, e.g. "Wayfarer". */
  role?: string
  /** Machine-readable line in the dotmatrix face, e.g. "LVL 12 · CHAPTER 03". */
  meta?: string
  /** One or two lines of character description under the name. */
  description?: string
  /** Optional portrait image. Falls back to the initials sigil when omitted. */
  portraitSrc?: string
  /** Alt text for the portrait image. Defaults to the character name. */
  portraitAlt?: string
  /** Trait labels rendered as toggleable chips. */
  traits?: string[]
  /**
   * Controlled set of active traits. When omitted the card keeps its own
   * toggle state, seeded from `traits` (all active).
   */
  activeTraits?: string[]
  /** Current mood. Drives the status dot color and its label. Defaults to `calm`. */
  mood?: CharacterCardMood
  /** Overrides the default mood label text. */
  moodLabel?: string
  /** Density of the portrait band. Defaults to `default`. */
  layout?: CharacterCardLayout
  /** Shows the Edit button and enables inline name editing. Defaults to `true`. */
  editable?: boolean
  /** Label for the edit trigger. Defaults to "Edit". */
  editLabel?: string
  /** Called with the saved name after an inline edit is confirmed. */
  onNameChange?: (name: string) => void
  /** Called after an inline edit is confirmed. Alias hook for analytics or persistence. */
  onEdit?: (name: string) => void
  /** Called when a trait chip is toggled, with the trait and its next active state. */
  onTraitToggle?: (trait: string, active: boolean) => void
  /**
   * Called when the mood control is activated, with the current mood.
   * When provided the mood dot renders as a button; otherwise it is static text.
   */
  onMoodChange?: (mood: CharacterCardMood) => void
  /** Extra content rendered below the traits, inside the card body. */
  children?: React.ReactNode
}
