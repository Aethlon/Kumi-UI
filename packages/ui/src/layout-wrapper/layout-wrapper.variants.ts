import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: page-structure shell — centering + gutters, no border/fill.
   Width and gutter are separate axes so a contained column can still flush
   its inline padding when a child draws its own. */
export const layoutWrapperVariants = cva(
  "flex min-w-0 flex-col transition-[max-width] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      width: {
        contained: "mx-auto w-full max-w-6xl",
        narrow: "mx-auto w-full max-w-2xl",
        full: "w-full max-w-none",
      },
      gutter: {
        flush: "px-0",
        default: "px-4 sm:px-6 lg:px-8",
        roomy: "px-5 sm:px-10",
      },
    },
    defaultVariants: { width: "contained", gutter: "default" },
  },
)

export type LayoutWrapperVariantProps = VariantProps<typeof layoutWrapperVariants>
