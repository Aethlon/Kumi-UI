import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: a section slice inside a frame. `divided` draws a hairline
   between stacked sections; density owns padding so the frame body does not
   need to. */
export const frameSectionVariants = cva(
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
        compact: "px-3 py-3",
        comfortable: "px-4 py-4",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type FrameSectionVariantProps = VariantProps<typeof frameSectionVariants>
