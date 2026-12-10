import type * as React from "react"

export interface SignupFormValues {
  name: string
  email: string
  password: string
}

export interface SignupFormProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with validated values on a successful submit. */
  onSubmit?: (values: SignupFormValues) => void
  /** Destination for the terms link. */
  termsHref?: string
  submitLabel?: string
  children?: React.ReactNode
}
