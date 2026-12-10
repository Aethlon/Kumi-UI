import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel surface, hairline ring, no palette utilities. */
export const emptyOverlayVariants = cva(
  "s02-pop-in flex w-full flex-col items-center gap-2 rounded-2xl border border-border/35 bg-card px-4 text-center shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-dashed bg-transparent shadow-none",
      },
      size: {
        sm: "max-w-xs py-5",
        md: "max-w-sm py-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type EmptyOverlayVariantProps = VariantProps<typeof emptyOverlayVariants>
