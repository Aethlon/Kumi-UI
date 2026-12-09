import type * as React from "react"

export type PageBuilderDevice = "desktop" | "tablet" | "mobile"

export type PageBuilderZoom = 50 | 75 | 100 | 150

export type PageBuilderPublishState = "idle" | "publishing" | "published"

export type PageBuilderSaveState = "saved" | "saving" | "unsaved" | "error"

export interface PageBuilderBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Page title shown at the left of the bar; truncates instead of overflowing. */
  title?: string
  /** Controlled preview device. */
  device?: PageBuilderDevice
  defaultDevice?: PageBuilderDevice
  onDeviceChange?: (device: PageBuilderDevice) => void
  /** Controlled canvas zoom percent. */
  zoom?: PageBuilderZoom
  defaultZoom?: PageBuilderZoom
  onZoomChange?: (zoom: PageBuilderZoom) => void
  /** History availability, normally derived from the builder's undo stack. */
  canUndo?: boolean
  canRedo?: boolean
  onUndo?: () => void
  onRedo?: () => void
  /** Controlled preview-mode switch. */
  preview?: boolean
  defaultPreview?: boolean
  onPreviewChange?: (preview: boolean) => void
  previewLabel?: string
  /** Controlled publish lifecycle state. Uncontrolled bars cycle internally. */
  publishState?: PageBuilderPublishState
  defaultPublishState?: PageBuilderPublishState
  onPublishStateChange?: (state: PageBuilderPublishState) => void
  onPublish?: () => void
  publishLabel?: string
  publishingLabel?: string
  publishedLabel?: string
  /** Milliseconds the uncontrolled publish cycle stays in `publishing`. */
  publishDelayMs?: number
  /** Controlled save status shown as dotmatrix telemetry. */
  saveState?: PageBuilderSaveState
  defaultSaveState?: PageBuilderSaveState
  /** Time shown beside a `saved` status, e.g. `"12:04"`. */
  savedAt?: string
  disabled?: boolean
}
