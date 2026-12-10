import type * as React from "react"

import type { SignupFormValues } from "../signup-form/signup-form.types"

export interface SignupPageStat {
  label: string
  value: string
}

export interface SignupPageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  brandName?: string
  heading?: string
  subheading?: string
  /** Override the whole form column body below the heading. */
  form?: React.ReactNode
  /** Called when the composed signup form submits validly. */
  onSubmit?: (values: SignupFormValues) => void
  footerText?: string
  footerHref?: string
  footerLabel?: string
  brandTagline?: string
  brandDescription?: string
  stats?: SignupPageStat[]
  /** Override the brand panel content entirely. */
  brandPanel?: React.ReactNode
  children?: React.ReactNode
}
