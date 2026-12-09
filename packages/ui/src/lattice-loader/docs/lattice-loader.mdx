# Lattice loader

Programmable 3x3, 4x4, and 5x5 matrix dot loader with 7 wave presets and semantic tones. Core components are the everyday primitives other Kumi surfaces compose from.

## Installation

```bash
npx shadcn@latest add @kumi/lattice-loader
```

## Usage

```tsx
import { LatticeLoader, type LatticeGridSize, type LatticePattern, type LatticeShape, type LatticeSpeed, type LatticeTone } from "@/components/ui/lattice-loader"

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
    // …
  )
}
```

## API

- `grid` — 3 | 4 | 5. Matrix dimension (3x3, 4x4, or 5x5 dot grid). Defaults to `3`.
- `pattern` — "diagonal" | "wave" | "spiral" | "ripple" | "snake" | "corners" | "pulse". Mathematical phase choreography function. Defaults to `"diagonal"`.
- `tone` — "mono" | "sky" | "emerald" | "amber" | "violet" | "spectrum". Dot matrix color tone. Defaults to `"sky"`.
- `shape` — "circle" | "rounded" | "square". Cell dot shape. Defaults to `"rounded"`.
- `speed` — "slow" | "normal" | "fast". Cycle speed preset. Defaults to `"normal"`.

## Accessibility

- Carries role="status" and describes active label when provided.
- Collapses continuous pulse animation cleanly under prefers-reduced-motion: reduce.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move focus to the control; `Enter / Space` — Activate the focused control.

## Motion

- Micro-interactions use ease-snappy (250ms); entrances use ease-smooth (550ms) — eased tweens only, never spring physics.
- prefers-reduced-motion collapses animation globally; new motion must not fight it.

## When to use

- Agent thinking, streaming synthesis, or multi-step tool waits needing geometric structure.
- Compact inline indicators alongside labels in headers or status bars.

## When not to use

- Determinate progress with a known percentage — use Progress or RadialProgress.

## Related

- [`resizable`](#/docs/resizable) — Resizable
- [`tips-panel`](#/docs/tips-panel) — Tips panel
