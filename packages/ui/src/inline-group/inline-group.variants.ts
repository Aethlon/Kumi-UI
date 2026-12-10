import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: inline row joined by a decorative separator node. The
   separator is `aria-hidden`; meaning lives in the children themselves. */
export const inlineGroupVariants = cva(
  "s02-list-in flex min-w-0 font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      align: {
        start: "items-center justify-start",
        center: "items-center justify-center",
        end: "items-center justify-end",
      },
      gap: {
        sm: "gap-1.5",
        default: "gap-2.5",
        lg: "gap-3.5",
      },
      wrap: {
        true: "flex-wrap",
        false: "flex-nowrap overflow-x-auto",
      },
    },
    defaultVariants: { align: "start", gap: "default", wrap: true },
  },
)

export type InlineGroupVariantProps = VariantProps<typeof inlineGroupVariants>
