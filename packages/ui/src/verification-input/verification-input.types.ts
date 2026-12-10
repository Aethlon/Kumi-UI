import type * as React from "react"

export type VerificationStatus = "idle" | "verifying" | "success" | "error"

export interface VerificationInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  label?: string
  hint?: string
  error?: string
  name?: string
  /** Controlled code. Pair with `onChange`. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Number of boxes. Default 6. */
  length?: number
  groupSize?: number
  placeholder?: string
  /** Controlled verification status. Uncontrolled state is driven by `onVerify`. */
  status?: VerificationStatus
  onStatusChange?: (status: VerificationStatus, code: string) => void
  /** Verifies a complete code; return true for success. Enables the Verify button and auto-verify. */
  onVerify?: (code: string) => boolean | Promise<boolean>
  /** Verify automatically once every box is filled. Default true when `onVerify` is set. */
  autoVerify?: boolean
  onResend?: () => void
  verifyLabel?: string
  resendLabel?: string
  successMessage?: string
  errorMessage?: string
  verifyingMessage?: string
  showVerifyButton?: boolean
  disabled?: boolean
  readOnly?: boolean
  autoFocus?: boolean
  required?: boolean
  inputClassName?: string
}
