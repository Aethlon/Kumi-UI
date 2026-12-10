export interface TokenCountProps {
  /** Controlled text. When omitted the field manages its own state. */
  value?: string
  defaultValue?: string
  onChange?: (value: string, tokens: number) => void
  /** Soft token budget for the bar. Defaults to 4096. */
  maxTokens?: number
  /** Ratio of the budget at which the readout turns amber. Defaults to 0.85. */
  warnRatio?: number
  label?: string
  placeholder?: string
  id?: string
  /** When false only the token readout + bar render. */
  showInput?: boolean
  /** Explicit token override for readout-only mode. */
  tokens?: number
  disabled?: boolean
  className?: string
}
