import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: visual matte cards, one column at phone widths. */
export const agentGalleryGridVariants = cva(
  "grid w-full min-w-0 grid-cols-1 gap-3 font-normal sm:grid-cols-2 lg:grid-cols-3",
  {
    variants: {
      variant: {
        default: "",
        plain: "[&_[data-slot=agent-gallery-card]]:border-transparent [&_[data-slot=agent-gallery-card]]:bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const agentGalleryCardVariants = cva(
  "group/gallery-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground transition-[transform,background-color] duration-300 ease-[var(--ease-smooth)] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none",
  {
    variants: {
      state: {
        default: "hover:bg-accent/30",
        selected: "bg-accent/40 ring-1 ring-border/35",
      },
    },
    defaultVariants: { state: "default" },
  },
)

export const agentGalleryPlateVariants = cva(
  "relative flex h-28 shrink-0 items-center justify-center bg-muted/45 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        auto: "",
        mono: "",
        sky: "bg-rx-sky/10",
        emerald: "bg-rx-emerald/10",
        amber: "bg-rx-amber/10",
        rose: "bg-rx-rose/10",
        violet: "bg-rx-violet/10",
        cyan: "bg-rx-cyan/10",
        orange: "bg-rx-orange/10",
      },
    },
    defaultVariants: { tone: "auto" },
  },
)

export type AgentGalleryGridVariantProps = VariantProps<typeof agentGalleryGridVariants>
export type AgentGalleryCardVariantProps = VariantProps<typeof agentGalleryCardVariants>
export type AgentGalleryPlateVariantProps = VariantProps<typeof agentGalleryPlateVariants>
