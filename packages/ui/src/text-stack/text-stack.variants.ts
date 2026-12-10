import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: title / subtitle / dotmatrix meta stack. Inter carries the
   language lines, OpenMono (`font-dotmatrix`) carries the meta line. */
export const textStackVariants = cva(
  "flex min-w-0 flex-col font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      align: {
        start: "items-start text-left",
        center: "items-center text-center",
        end: "items-end text-right",
      },
      size: {
        sm: "gap-0.5",
        default: "gap-1",
        lg: "gap-1.5",
      },
    },
    defaultVariants: { align: "start", size: "default" },
  },
)

export const textStackTitleVariants = cva(
  "min-w-0 max-w-full truncate font-normal text-foreground",
  {
    variants: {
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type TextStackVariantProps = VariantProps<typeof textStackVariants>
export type TextStackTitleVariantProps = VariantProps<
  typeof textStackTitleVariants
>
