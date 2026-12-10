import type * as React from "react"

export type ParameterType = "string" | "number" | "boolean" | "select"

export type ParameterOption = string | { value: string; label?: string }

export interface ParameterDefinition {
  /** Record key this parameter writes to. */
  name: string
  label?: string
  type?: ParameterType
  placeholder?: string
  options?: ParameterOption[]
  required?: boolean
  description?: string
  defaultValue?: string
}

export interface ParameterInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Group label announced above the fields. */
  label?: string
  /** Field definitions, rendered in order. */
  parameters: ParameterDefinition[]
  /** Controlled values keyed by parameter name. Booleans are `"true"` / `"false"`. */
  value?: Record<string, string>
  /** Initial values for uncontrolled use. */
  defaultValue?: Record<string, string>
  onValueChange?: (value: Record<string, string>) => void
  disabled?: boolean
}
