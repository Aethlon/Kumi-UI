import type * as React from "react"

export type ImageEditorToolId =
  | "crop"
  | "rotate-left"
  | "rotate-right"
  | "flip-horizontal"
  | "flip-vertical"
  | "brightness"
  | "contrast"
  | "saturation"
  | "blur"
  | "enhance"

export interface ImageEditorTool {
  id: ImageEditorToolId | string
  label: string
  /** Toggle tools stay pressed; momentary actions do not. Defaults to false. */
  toggle?: boolean
  disabled?: boolean
  shortcut?: string
}

export interface ImageEditorBarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  tools?: ImageEditorTool[]
  label?: string
  activeTool?: string | null
  defaultActiveTool?: string | null
  onActiveToolChange?: (toolId: string | null, tool: ImageEditorTool) => void
  /** Fired for every tool press, including momentary actions. */
  onToolAction?: (toolId: string) => void
  onReset?: () => void
  onApply?: () => void
  applyLabel?: string
  showApply?: boolean
  showReset?: boolean
  density?: "default" | "compact"
}
