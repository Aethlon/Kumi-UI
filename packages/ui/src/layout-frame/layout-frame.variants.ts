import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: page-structure shell — a borderless column the
   LayoutHeader / LayoutBody / LayoutFooter slots assemble into. Unlike
   FrameLayout it draws no outline and owns no strips; children are the
   landmarks. `fillHeight` (data-fill) stretches the shell to its parent
   so body/footer pin correctly in app shells. */
export const layoutFrameVariants = cva(
  "s02-list-in flex w-full min-w-0 flex-col text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none data-[fill=true]:min-h-full data-[fill=true]:flex-1",
  {
    variants: {
      variant: {
        default: "bg-background",
        quiet: "bg-transparent",
        muted: "bg-muted/30",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type LayoutFrameVariantProps = VariantProps<typeof layoutFrameVariants>
