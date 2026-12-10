import type * as React from "react"

export interface KbdRowProps extends React.ComponentProps<"div"> {
  /**
   * Key labels to render as `Kbd` primitives, in sequence order.
   * When omitted, `children` is rendered as the sequence instead.
   */
  keys?: readonly React.ReactNode[]
  /** Plain-language shortcut name shown beside the keys. */
  label?: React.ReactNode
  /** Whether the label leads or trails the keys. */
  labelPosition?: "start" | "end"
  /**
   * Node shown between keys, e.g. `"+"` for a chord. Pass `null` for
   * side-by-side keys with no connector.
   */
  separator?: React.ReactNode
  children?: React.ReactNode
}
