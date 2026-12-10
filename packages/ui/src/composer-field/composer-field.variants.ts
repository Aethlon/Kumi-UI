import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: the field itself inherits the shipped Textarea surface;
   `bare` strips it for use inside a ComposerBar/PromptComposer-style shell. */
export const composerFieldVariants = cva(
  "max-h-48 min-h-0 w-full min-w-0 resize-none overflow-y-auto overscroll-contain px-2.5 pt-1.5 pb-2 text-sm font-normal text-foreground caret-foreground transition-[background-color,color,box-shadow,height] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        bare: "bg-transparent shadow-none outline-none hover:bg-transparent focus-visible:bg-transparent focus-visible:text-foreground focus-visible:shadow-none focus-visible:outline-none",
        boxed: "",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "",
        lg: "px-3 py-2 text-base",
      },
    },
    defaultVariants: { variant: "bare", size: "md" },
  }
)

export type ComposerFieldVariantProps = VariantProps<typeof composerFieldVariants>
