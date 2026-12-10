import type * as React from "react"

export interface LoginFormValues {
  email: string
  password: string
  remember: boolean
}

export interface LoginFormProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with validated values on a successful submit. */
  onSubmit?: (values: LoginFormValues) => void
  /** Destination for the forgot-password link. */
  forgotHref?: string
  forgotLabel?: string
  submitLabel?: string
  children?: React.ReactNode
}
