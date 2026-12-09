import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Hairline border at /35. */
export const schemaBuilderVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3 text-sm font-normal text-foreground sm:p-4",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0 sm:p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SchemaBuilderVariantProps = VariantProps<typeof schemaBuilderVariants>
