import {
  LatticeLoader,
  type LatticeGridSize,
  type LatticePattern,
  type LatticeShape,
  type LatticeSpeed,
  type LatticeTone,
} from "@kumi/ui/lattice-loader"
import { useDemoValues } from "@kumi/ui/playground"

type LatticeValues = {
  pattern: LatticePattern
  tone: LatticeTone
  shape: LatticeShape
  speed: LatticeSpeed
}

export default function LatticeLoaderDemo() {
  const v = useDemoValues<LatticeValues>("lattice-loader")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      {/* Live comparison across 3x3, 4x4, 5x5 */}
      <div className="grid gap-3 sm:grid-cols-3">
        {([3, 4, 5] as LatticeGridSize[]).map((g) => (
          <div
            key={g}
            className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/30 bg-card/85 py-7"
          >
            <LatticeLoader
              grid={g}
              pattern={v.pattern}
              tone={v.tone}
              shape={v.shape}
              speed={v.speed}
              size="lg"
            />
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {g}×{g} · {v.pattern}
            </span>
          </div>
        ))}
      </div>

      {/* Inline status strip preview */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/30 bg-card/70 px-4 py-3">
        <LatticeLoader
          grid={4}
          pattern={v.pattern}
          tone={v.tone}
          shape={v.shape}
          speed={v.speed}
          size="sm"
          label="Synthesizing execution graph"
          detail="WAVE 3/4 · 16 CELLS"
        />
        <span className="font-dotmatrix text-[0.62rem] text-muted-foreground uppercase">
          {v.tone} · {v.speed}
        </span>
      </div>
    </div>
  )
}
