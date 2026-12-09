import type * as React from "react"

export interface GeneratedListItem {
  id: string
  label: string
  /** Optional dotmatrix detail shown at the row end. */
  detail?: string
}

export type GeneratedListCardTone = "sky" | "emerald" | "amber" | "violet" | "cyan" | "rose" | "orange"

export interface GeneratedListCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect" | "defaultValue"> {
  /** Card heading. */
  title?: string
  /** Header badge text (dotmatrix). */
  badgeLabel?: string
  /** Reactive hue for the header badge. */
  tone?: GeneratedListCardTone
  /** Generated rows to render with a staggered entrance. */
  items: GeneratedListItem[]
  /**
   * Controlled checked ids. Omit for uncontrolled behaviour, seeded by
   * `defaultCheckedIds`.
   */
  checkedIds?: readonly string[]
  /** Initial checked ids when uncontrolled. */
  defaultCheckedIds?: readonly string[]
  /** Fired when a row checkbox toggles, with the next checked id list. */
  onCheckedChange?: (item: GeneratedListItem, checked: boolean, nextCheckedIds: string[]) => void
  /**
   * Fired by the copy-all button with the checked labels (or every label
   * when nothing is checked). When omitted, the card copies to the
   * clipboard itself, guarded for non-browser environments.
   */
  onCopyAll?: (labels: string[]) => void
  /** When given, a Regenerate button cycles the caller's item set. */
  onRegenerate?: () => void
  /** Controlled copied state; flips internally when omitted. */
  copied?: boolean
  /** Show the copy-all button. */
  showCopyAll?: boolean
  /** Force the regenerate button even without `onRegenerate`. */
  showRegenerate?: boolean
  /** Footer dotmatrix model readout. */
  model?: string
  /** Footer dotmatrix token count readout. */
  tokens?: number | string
  /** Footer dotmatrix latency readout, e.g. "1.2S" or milliseconds. */
  latencyMs?: number | string
  /** Footer dotmatrix generation / run number. */
  generation?: number | string
  /** Overrides the composed footer meta line. */
  footerMeta?: string
  /** Text for the empty state. */
  emptyLabel?: string
  /**
   * Changing this value remounts the list and replays the staggered
   * entrance. The example bumps it on every regenerate.
   */
  cycleKey?: string | number
  /** Disables checkboxes and footer actions. */
  disabled?: boolean
}
