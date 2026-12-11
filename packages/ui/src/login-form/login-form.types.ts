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
  /** Initial email for uncontrolled use (e.g. remembered account). */
  defaultEmail?: string
  /** Initial password for uncontrolled use. */
  defaultPassword?: string
  /** Initial remember-me state. Defaults to `true`. */
  defaultRemember?: boolean
  children?: React.ReactNode
}
