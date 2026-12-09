import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. The `default`
   variant is the matte ash card panel; `quiet` drops the surface for
   embedding in an already-framed stage. `size` caps the panel width —
   the panel itself always stays fluid below that cap (390px-safe). */
export const videoPreviewVariants = cva(
  "group/video-preview flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] hover:border-border/60",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet:
          "border-transparent bg-transparent shadow-none hover:border-transparent",
      },
      size: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type VideoPreviewVariantProps = VariantProps<typeof videoPreviewVariants>
