import type * as React from "react"

export interface QuoteAttribution {
  name: string
  role?: string
  initials?: string
  avatarSrc?: string
}

export interface QuoteCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string
  attribution: QuoteAttribution
  source?: string
  context?: string
}
