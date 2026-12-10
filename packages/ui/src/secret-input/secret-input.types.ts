import type * as React from "react"

export type SecretStrength = 0 | 1 | 2 | 3 | 4

export interface SecretInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: string
  hint?: string
  error?: string
  /** Render the password-strength meter (Progress) below the field. Default true. */
  showStrength?: boolean
  /** Show / hide button label override. */
  toggleLabel?: string
  onStrengthChange?: (score: SecretStrength, label: string) => void
  controlClassName?: string
  inputClassName?: string
}
