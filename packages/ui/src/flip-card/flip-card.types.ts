import type * as React from "react"

export interface FlipCardProps {
  /** Face shown before flipping. */
  front: React.ReactNode
  /** Face shown after flipping. */
  back: React.ReactNode
  /** Additional classes merged onto the root element. */
  className?: string
  /** Controlled flipped state. Omit for the internal state. */
  flipped?: boolean
  /** Initial flipped state when uncontrolled. @default false */
  defaultFlipped?: boolean
  /** Called whenever the card flips from hover, tap or keyboard. */
  onFlippedChange?: (flipped: boolean) => void
}
