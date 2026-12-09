import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. The root is a
   full-width section column (frame + caption row below) — it carries no
   card surface of its own. `quiet` drops the frame surface for embedding
   inside an already-framed stage. */
export const embedBlockVariants = cva(
  "group/embed-block flex w-full min-w-0 flex-col gap-3 text-sm font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet:
          "[&_[data-slot=embed-block-frame]]:border-transparent [&_[data-slot=embed-block-frame]]:bg-transparent [&_[data-slot=embed-block-frame]]:shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

/* The frame surface. `aspect` sets the frame ratio only — the caption
   row below is never squeezed by it. The dot grid is the matte obsidian
   well used across stage surfaces. */
export const embedBlockFrameVariants = cva(
  "relative w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-muted shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]",
  {
    variants: {
      aspect: {
        "16/9": "aspect-video",
        "4/3": "aspect-[4/3]",
        "21/9": "aspect-[21/9]",
      },
    },
    defaultVariants: { aspect: "16/9" },
  },
)

export type EmbedBlockVariantProps = VariantProps<typeof embedBlockVariants>
export type EmbedBlockFrameVariantProps = VariantProps<
  typeof embedBlockFrameVariants
>
