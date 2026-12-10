import { cva, type VariantProps } from "class-variance-authority"

/* Matte segmented shell: hairline ring, muted well, no shadow mud.
   Item pressed styling comes from the shared toggleVariants. */
export const viewSwitcherVariants = cva(
  "inline-flex max-w-full items-center rounded-lg border border-border/35 bg-muted/40 shadow-[var(--shadow-surface)] transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-0.5",
        default: "p-1",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ViewSwitcherVariantProps = VariantProps<typeof viewSwitcherVariants>
