export interface CostEstimateProps {
  /** Text to estimate tokens from. Ignored when `tokens` is given. */
  text?: string
  /** Explicit token count. Takes precedence over `text`. */
  tokens?: number
  /** USD (or `currency`) per 1,000 tokens. Defaults to 0.003. */
  ratePer1K?: number
  /** Optional second rate (e.g. output tokens) blended 50/50 when set. */
  outputRatePer1K?: number
  currency?: string
  /** Optional budget; when exceeded the readout turns rose and says “over”. */
  budget?: number
  label?: string
  className?: string
}
