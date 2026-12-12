import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const engineGridVariants = cva(
  "flex flex-col gap-4 rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-5 shadow-[var(--shadow-surface)] sm:p-6",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "text-sm",
        md: "text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* One engine cell well. `size` controls cell padding density. */
export const engineGridCellVariants = cva(
  "min-w-0 rounded-lg border border-border/35 bg-muted/25",
  {
    variants: {
      size: {
        sm: "p-2.5",
        md: "p-3",
      },
    },
    defaultVariants: { size: "md" },
  },
)

/* Neon status dot per engine state. The running pulse is `motion-safe` only,
   so it collapses under `prefers-reduced-motion`. */
export const engineGridDotVariants = cva("size-2 shrink-0 rounded-full", {
  variants: {
    tone: {
      online: "bg-rx-emerald shadow-[0_0_6px_var(--rx-emerald)]",
      running:
        "bg-brand shadow-[0_0_6px_var(--brand)] motion-safe:animate-[s02-breathe_1.6s_ease-in-out_infinite]",
      degraded: "bg-rx-amber shadow-[0_0_6px_var(--rx-amber)]",
      offline: "bg-foreground/25",
    },
  },
  defaultVariants: { tone: "online" },
})

export type EngineGridVariantProps = VariantProps<typeof engineGridVariants>
export type EngineGridCellVariantProps = VariantProps<typeof engineGridCellVariants>
export type EngineGridDotVariantProps = VariantProps<typeof engineGridDotVariants>
