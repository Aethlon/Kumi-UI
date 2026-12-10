import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: a page-level section slice inside LayoutBody. `divided`
   draws a hairline between stacked sections; density owns page padding
   so a flush body does not double-pad. Page titles run one size up
   from the FrameSection instrument slice. */
export const layoutSectionVariants = cva(
  "min-w-0 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/30",
        divided: "border-t border-border/35 first:border-t-0",
      },
      density: {
        flush: "p-0",
        compact: "px-3 py-3 sm:px-4",
        comfortable: "px-4 py-4 sm:px-6 sm:py-5",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type LayoutSectionVariantProps = VariantProps<typeof layoutSectionVariants>
