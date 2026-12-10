/** One actionable improvement card rendered by the tips panel. */
export interface TipItem {
  /** Stable identity used for the applied map. */
  id: string
  /** Card heading. */
  title: string
  /** Supporting copy under the heading. */
  description: string
  /** Label for the apply button before the tip is done. */
  actionLabel: string
}
