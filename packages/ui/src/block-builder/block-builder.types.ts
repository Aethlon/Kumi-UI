import type * as React from "react"

/** Page block kinds the palette can append to the canvas. */
export type BlockBuilderBlockType = "hero" | "features" | "pricing" | "cta"

/** Device preview width for the canvas. */
export type BlockBuilderDevice = "desktop" | "mobile"

export interface BlockBuilderBlock {
  /** Stable caller-owned identifier, unique within the canvas. */
  id: string
  /** Kind of placeholder rendered for this block. */
  type: BlockBuilderBlockType
  /** Whether the block is shown on the page preview. */
  visible: boolean
}

export interface BlockBuilderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue" | "title"> {
  /** Accessible builder label and heading text. */
  title?: string
  /** Controlled blocks. When omitted, `defaultBlocks` seeds internal state. */
  blocks?: BlockBuilderBlock[]
  /** Initial blocks for uncontrolled use. Defaults to a hero and a features block. */
  defaultBlocks?: BlockBuilderBlock[]
  /** Called with the next blocks after add, remove, reorder, or visibility changes. */
  onBlocksChange?: (blocks: BlockBuilderBlock[]) => void
  /** Controlled device preview. */
  device?: BlockBuilderDevice
  /** Initial device preview for uncontrolled use. */
  defaultDevice?: BlockBuilderDevice
  /** Called when the device preview changes. */
  onDeviceChange?: (device: BlockBuilderDevice) => void
}
