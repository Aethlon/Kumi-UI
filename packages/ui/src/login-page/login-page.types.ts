import type * as React from "react"

import type { LoginFormValues } from "../login-form/login-form.types"

export interface LoginPageStat {
  label: string
  value: string
}

export interface LoginPageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  brandName?: string
  heading?: string
  subheading?: string
  /** Override the whole form column body below the heading. */
  form?: React.ReactNode
  /** Called when the composed login form submits validly. */
  onSubmit?: (values: LoginFormValues) => void
  footerText?: string
  footerHref?: string
  footerLabel?: string
  brandTagline?: string
  brandDescription?: string
  stats?: LoginPageStat[]
  /** Override the brand panel content entirely. */
  brandPanel?: React.ReactNode
  children?: React.ReactNode
}
