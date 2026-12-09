import type * as React from "react"

export type EmbedProvider = "web" | "docs" | "video" | "code" | "social"

export interface EmbedLink {
  id: string
  url: string
  title: string
  /** One–two sentence preview copy. Clamped to two lines (one at `sm` size). */
  description?: string
  /** Drives the tonal tile glyph and the provider badge. Defaults to `web`. */
  provider?: EmbedProvider
  /** Explicit host override, e.g. `"github.com"`. Derived from `url` when omitted. */
  host?: string
  /** Optional favicon URL. Decorative; the provider glyph tile renders on error or when omitted. */
  faviconUrl?: string
}

export interface EmbedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  link: EmbedLink
  /** When given, the open action is a button calling this instead of a new-tab anchor. */
  onOpen?: (link: EmbedLink) => void
  /** Called after a copy attempt for `link.url`, whether or not the clipboard write succeeded. */
  onCopyLink?: (link: EmbedLink) => void
  /** Render the copy-link button (flips to “Copied” briefly). Defaults to `true`. */
  copyable?: boolean
}
