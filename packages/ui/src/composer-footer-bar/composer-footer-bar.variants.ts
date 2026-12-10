import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: the footer is a dotmatrix meta line on the shell surface. */
export const composerFooterBarVariants = cva(
  "flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1 px-2.5 pt-2 pb-0.5 font-dotmatrix text-[0.7rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        flush: "border-t border-border/35 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        compact: "gap-x-2 px-2 pt-1 pb-0",
      },
      size: {
        sm: "text-[0.65rem]",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type ComposerFooterBarVariantProps = VariantProps<typeof composerFooterBarVariants>
