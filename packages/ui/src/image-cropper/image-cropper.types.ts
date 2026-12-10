import type * as React from "react"

export type ImageCropAspect = "free" | "square" | "4:3" | "16:9" | "3:2"

/** Crop rectangle expressed as percentages of the stage (0–100). */
export interface ImageCropRect {
  x: number
  y: number
  width: number
  height: number
}

export interface ImageCropperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Image source. When omitted, a placeholder tile is shown. */
  src?: string
  /** Alt text for the image. */
  alt?: string
  /** Visible label rendered above the stage. */
  label?: string
  /** Optional hint linked to the crop box with aria-describedby. */
  description?: string
  /** Controlled aspect. */
  aspect?: ImageCropAspect
  /** Initial aspect for uncontrolled use. */
  defaultAspect?: ImageCropAspect
  /** Controlled crop rectangle (percentages). */
  crop?: ImageCropRect
  /** Initial crop for uncontrolled use. */
  defaultCrop?: ImageCropRect
  /** Blocks dragging, keyboard moves and aspect changes. */
  disabled?: boolean
  /** Show the percentage readout. */
  showReadout?: boolean
  onAspectChange?: (aspect: ImageCropAspect) => void
  onCropChange?: (crop: ImageCropRect) => void
}
