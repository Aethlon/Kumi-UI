import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: outer instrument on a page. `rounded-2xl` + `/35` hairline,
   header/footer strips come from frame-header / frame-footer. The body slot
   is unpadded so children (panels, FrameBody) own their spacing. */
export const frameLayoutVariants = cva(
  "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/25 bg-background",
        muted: "border-border/35 bg-muted/40",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type FrameLayoutVariantProps = VariantProps<typeof frameLayoutVariants>
