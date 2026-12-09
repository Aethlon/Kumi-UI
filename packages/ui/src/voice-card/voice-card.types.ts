import type * as React from "react"

/**
 * Public props for {@link VoiceCard}.
 *
 * Selection and preview playback are controlled when the matching prop is
 * passed, and fall back to internal state seeded by the `default*` prop
 * otherwise — callbacks fire in both modes.
 */
export interface VoiceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Voice display name. The first letters of the first two words become the avatar initials. */
  name: string
  /** Language badge, e.g. "English · US". */
  language?: string
  /** Voice-style badge, e.g. "Warm narrator". Named `voiceStyle` so the CSS `style` attribute stays free. */
  voiceStyle?: string
  /** Sample rate shown as dotmatrix meta: a number in Hz (`44100` → `44.1 KHZ`) or a ready label. */
  sampleRate?: string | number
  /** Optional preview length label appended to the meta line, e.g. "00:12". */
  previewDuration?: string
  /** Optional avatar image rendered over the initials fallback. */
  avatarSrc?: string
  /** Alt text for `avatarSrc`. Defaults to the voice name. */
  avatarAlt?: string
  /** Controlled selected state; draws the brand ring when true. */
  selected?: boolean
  /** Initial selected state when uncontrolled. Defaults to `false`. */
  defaultSelected?: boolean
  /** Fires with the next selected value when the Select button is pressed. */
  onSelectionChange?: (selected: boolean) => void
  /** Controlled speaking/preview state; animates the speaking bars when true. */
  playing?: boolean
  /** Initial playing state when uncontrolled. Defaults to `false`. */
  defaultPlaying?: boolean
  /** Fires with the next playing value when the preview button is pressed. */
  onPreviewToggle?: (playing: boolean) => void
  /** Disables the preview and select buttons. */
  disabled?: boolean
  /** Extra content rendered between the badges and the footer actions. */
  children?: React.ReactNode
}
