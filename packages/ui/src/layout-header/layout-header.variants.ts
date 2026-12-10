import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: page banner header. A single bottom hairline, roomier than
   the FrameHeader instrument strip, and no muted strip fill by default.
   `sticky` pins it to the top with an opaque background fill. */
export const layoutHeaderVariants = cva(
  "s02-list-in flex min-w-0 items-center justify-between gap-3 text-foreground transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-[sticky=true]:sticky data-[sticky=true]:top-0 data-[sticky=true]:z-10 data-[sticky=true]:bg-background data-[sticky=true]:shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "border-b border-border/35 bg-background",
        quiet: "bg-transparent",
        muted: "border-b border-border/35 bg-muted/30",
      },
      size: {
        sm: "px-3 py-2",
        default: "px-4 py-3 sm:px-6",
        lg: "px-4 py-4 sm:px-6 sm:py-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type LayoutHeaderVariantProps = VariantProps<typeof layoutHeaderVariants>
