import { cn } from "@kumi/utils"

type AspectRatioPreset = "16/9" | "19/9" | "21/9" | "4/3" | "1/1" | "9/16" | "3/2" | "2/3"

const ASPECT_RATIO_PRESETS: Record<AspectRatioPreset, number> = {
  "16/9": 16 / 9,
  "19/9": 19 / 9,
  "21/9": 21 / 9,
  "4/3": 4 / 3,
  "1/1": 1,
  "9/16": 9 / 16,
  "3/2": 3 / 2,
  "2/3": 2 / 3,
}

function AspectRatio({
  ratio,
  preset,
  className,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Explicit ratio (width / height). Wins over `preset` when both are given. */
  ratio?: number
  /** Named ratio preset, used when `ratio` is not given. */
  preset?: AspectRatioPreset
}) {
  const resolvedRatio = ratio ?? (preset ? ASPECT_RATIO_PRESETS[preset] : 16 / 9)

  return (
    <div
      data-slot="aspect-ratio"
      data-preset={preset}
      data-ratio={resolvedRatio}
      style={
        {
          ...style,
          "--ratio": resolvedRatio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio, ASPECT_RATIO_PRESETS }
export type { AspectRatioPreset }
