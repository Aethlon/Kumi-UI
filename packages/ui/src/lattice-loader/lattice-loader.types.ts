export type LatticeGridSize = 3 | 4 | 5

export type LatticePattern =
  | "diagonal"
  | "wave"
  | "spiral"
  | "ripple"
  | "snake"
  | "corners"
  | "pulse"

export type LatticeTone =
  | "mono"
  | "sky"
  | "emerald"
  | "amber"
  | "violet"
  | "spectrum"

export type LatticeShape = "circle" | "rounded" | "square"

export type LatticeSpeed = "slow" | "normal" | "fast"

export interface LatticeLoaderProps {
  /** Grid dimensions: 3 (3x3), 4 (4x4), or 5 (5x5). Default: 3. */
  grid?: LatticeGridSize
  /** Choreography pattern driving dot phase delays. Default: "diagonal". */
  pattern?: LatticePattern
  /** Color tone: crisp monochrome silver or semantic/spectrum hues. Default: "sky". */
  tone?: LatticeTone
  /** Cell dot geometry. Default: "rounded". */
  shape?: LatticeShape
  /** Overall sizing preset. Default: "md". */
  size?: "sm" | "md" | "lg"
  /** Cycle cadence. Default: "normal". */
  speed?: LatticeSpeed
  /** Accessible status text displayed next to the grid when provided. */
  label?: string
  /** Optional mono subtext beneath the label. */
  detail?: string
  /** Freeze motion while preserving visible matrix. */
  paused?: boolean
  className?: string
}
