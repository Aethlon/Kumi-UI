import { cn } from "@kumi/utils"

import { computeLatticePhases } from "./lattice-loader-patterns"
import type {
  LatticeLoaderProps,
  LatticeSpeed,
  LatticeTone,
} from "./lattice-loader.types"
import {
  latticeDotShapeVariants,
  latticeLoaderVariants,
} from "./lattice-loader.variants"

const DURATION_MS: Record<LatticeSpeed, number> = {
  slow: 1850,
  normal: 1250,
  fast: 760,
}

const DOT_PX: Record<"sm" | "md" | "lg", Record<3 | 4 | 5, string>> = {
  sm: { 3: "size-1", 4: "size-[3px]", 5: "size-[2.5px]" },
  md: { 3: "size-1.5", 4: "size-[5px]", 5: "size-1" },
  lg: { 3: "size-2.5", 4: "size-2", 5: "size-1.5" },
}

const GAP_PX: Record<"sm" | "md" | "lg", string> = {
  sm: "gap-[2.5px]",
  md: "gap-[3.5px]",
  lg: "gap-[5px]",
}

const SPECTRUM_CLASSES = [
  "bg-rx-sky",
  "bg-rx-violet",
  "bg-rx-emerald",
  "bg-rx-amber",
  "bg-rx-cyan",
] as const

const TONE_CLASS: Record<Exclude<LatticeTone, "spectrum">, string> = {
  mono: "bg-foreground",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  violet: "bg-rx-violet",
}

function LatticeLoader({
  grid = 3,
  pattern = "diagonal",
  tone = "sky",
  shape = "rounded",
  size = "md",
  speed = "normal",
  label,
  detail,
  paused = false,
  className,
}: LatticeLoaderProps) {
  const phases = computeLatticePhases(grid, pattern)
  const duration = DURATION_MS[speed]
  const dotClass = DOT_PX[size][grid]

  return (
    <div
      data-slot="lattice-loader"
      data-grid={grid}
      data-pattern={pattern}
      data-paused={paused || undefined}
      role="status"
      aria-label={label ?? `Loading (${grid} by ${grid} lattice)`}
      className={cn(latticeLoaderVariants({ size }), className)}
    >
      <span
        aria-hidden
        className={cn("inline-grid shrink-0", GAP_PX[size])}
        style={{ gridTemplateColumns: `repeat(${grid}, minmax(0, 1fr))` }}
      >
        {phases.map((phase, idx) => {
          const delayMs = -Math.round((1 - phase) * duration)
          const colorCls =
            tone === "spectrum"
              ? SPECTRUM_CLASSES[idx % SPECTRUM_CLASSES.length]
              : TONE_CLASS[tone]
          /* Inline opacity is the representative static frame: while the CSS
             animation runs it wins the cascade, and under reduced motion
             (animation: none) the matrix still reads as a graded wave. */
          return (
            <span
              key={idx}
              className={cn(
                "block",
                dotClass,
                colorCls,
                latticeDotShapeVariants({ shape }),
                "transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                !paused && "s02-lattice-dot",
              )}
              style={{
                opacity: 0.28 + phase * 0.65,
                ...(paused
                  ? null
                  : {
                      animationDuration: `${duration}ms`,
                      animationDelay: `${delayMs}ms`,
                    }),
              }}
            />
          )
        })}
      </span>

      {label || detail ? (
        <span className="flex min-w-0 flex-col">
          {label ? (
            <span className="truncate font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              {label}
            </span>
          ) : null}
          {detail ? (
            <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              {detail}
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  )
}

export { LatticeLoader }
