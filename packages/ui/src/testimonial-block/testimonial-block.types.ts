import type * as React from "react"

import type { TestimonialBlockGridVariantProps } from "./testimonial-block.variants"

/** One customer quote shown as a card in a {@link TestimonialBlock}. */
export interface Testimonial {
  /** Stable key for the card, also matched by `highlightedId`. */
  id: string
  /** The quote text. */
  quote: string
  /** Author display name, also used for the avatar initials. */
  name: string
  /** Author role line, for example "Product Lead, Northwind". */
  role: string
  /** Optional 0–5 rating rendered as a star row. Values are clamped and rounded. */
  rating?: number
  /** Optional avatar image; initials render underneath if it is absent or fails. */
  avatarSrc?: string
  /** Optional short label shown as a badge, for example "Verified". */
  tag?: string
}

export interface TestimonialBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children">,
    TestimonialBlockGridVariantProps {
  /** Quotes to render. When empty or omitted, `children` render instead. */
  testimonials?: readonly Testimonial[]
  /** Small dotmatrix label above the heading, for example "Customer stories". */
  eyebrow?: string
  /** Section heading. When set, the section is labelled by it. */
  title?: string
  /** Supporting line under the heading. */
  description?: string
  /** Id of the one testimonial to feature with a highlighted border and badge. */
  highlightedId?: string
  /** Fallback content rendered when no testimonials are provided. */
  children?: React.ReactNode
}
