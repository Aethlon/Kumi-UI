import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: neutral discharge callout. Matte muted fill, hairline /35,
   rounded-lg; `quiet` drops the box for inline contexts. */
export const noteVariants = cva(
  "flex w-full min-w-0 items-start gap-2.5 rounded-lg border font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-muted/50 text-foreground",
        outline: "border-border/35 bg-transparent text-foreground",
        quiet: "border-transparent bg-transparent text-muted-foreground",
      },
      size: {
        sm: "px-2.5 py-2 text-xs",
        default: "px-3 py-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type NoteVariantProps = VariantProps<typeof noteVariants>
