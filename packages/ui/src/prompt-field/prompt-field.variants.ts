import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: prompt fields are transparent inside a prompt shell by
   default; `boxed` keeps the shipped Textarea surface for standalone use. */
export const promptFieldVariants = cva(
  "max-h-50 min-h-11 w-full min-w-0 resize-none overflow-y-auto overscroll-contain px-2.5 pt-1.5 pb-2 text-sm font-normal text-foreground caret-foreground transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        bare: "bg-transparent shadow-none outline-none hover:bg-transparent focus-visible:bg-transparent focus-visible:text-foreground focus-visible:shadow-none focus-visible:outline-none",
        boxed: "",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "bare", size: "md" },
  }
)

export type PromptFieldVariantProps = VariantProps<typeof promptFieldVariants>
