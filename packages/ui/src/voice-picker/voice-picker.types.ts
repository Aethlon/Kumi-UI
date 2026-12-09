export interface VoicePickerVoice {
  /** Stable voice identifier, used as the radio value. */
  id: string
  /** Display name, e.g. "Aria". */
  name: string
  /** BCP-47 language code shown in dotmatrix, e.g. "en-US". */
  language: string
  /** Human-readable language label, e.g. "English (US)". Used as a tooltip. */
  languageLabel?: string
  /** Gender/character tag rendered as a Badge, e.g. "Female". */
  gender?: string
  /** Style tag rendered as a Badge, e.g. "Warm". */
  style?: string
  /** Additional tags rendered as Badges. */
  tags?: readonly string[]
}

export interface VoicePickerProps {
  /** Voices available for selection. */
  voices: readonly VoicePickerVoice[]
  /** Controlled selected voice id. */
  value?: string
  /**
   * Initial selected voice id for uncontrolled use.
   * Defaults to the first voice in `voices`.
   */
  defaultValue?: string
  /** Called with the voice id when a different voice is selected. */
  onValueChange?: (voiceId: string) => void
  /** Controlled search query. */
  query?: string
  /** Initial search query for uncontrolled use. */
  defaultQuery?: string
  /** Called with the new query whenever the search field changes. */
  onQueryChange?: (query: string) => void
  /** Placeholder shown in the search field. */
  searchPlaceholder?: string
  /** Show the search filter field. Defaults to `true`. */
  showSearch?: boolean
  /**
   * Called when a voice preview starts or stops. Receives the previewing
   * voice id, or `null` when no preview is playing.
   */
  onPreviewChange?: (voiceId: string | null) => void
  /** Disables selection, search and preview. */
  disabled?: boolean
  /** Radio group name forwarded to the underlying RadioGroup. */
  name?: string
  /** Accessible label for the voice radio group. */
  ariaLabel?: string
  /** Message shown when the filter matches no voices (or the list is empty). */
  emptyMessage?: string
  /** Id applied to the root element. */
  id?: string
  /** Merged after the component classes. */
  className?: string
}
