import type * as React from "react"

export interface FlagToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Human label for the flag, e.g. "New checkout flow". */
  label: string
  /** Stable flag key shown in dotmatrix, e.g. "flags/checkout.v2". */
  flagKey?: string
  /** Optional supporting copy under the label. */
  description?: string
  /** Environment badge text, e.g. "production". */
  environment?: string
  /** Controlled on/off state. Uses internal state when omitted. */
  checked?: boolean
  /** Initial state for uncontrolled use. */
  defaultChecked?: boolean
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
}
