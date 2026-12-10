import type * as React from "react"

export interface InputSuffixProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visible label linked to the input. */
  label?: string
  /** Supporting text rendered below the control. */
  hint?: string
  /** Error text; also marks the input invalid. */
  error?: string
  /** Adornment pinned to the inline-end of the field (text, icon, or action). */
  suffix?: React.ReactNode
  suffixClassName?: string
  controlClassName?: string
  inputClassName?: string
}
