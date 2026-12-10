import { cva, type VariantProps } from "class-variance-authority"

export const figureVariants = cva(
  "flex w-full min-w-0 flex-col gap-2 transition-[border-color,background-color,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        framed: "rounded-2xl border border-border/35 bg-card p-2 shadow-[var(--shadow-surface)]",
      },
      align: {
        start: "mr-auto text-left",
        center: "mx-auto items-center text-center",
        end: "ml-auto items-end text-right",
      },
    },
    defaultVariants: { variant: "default", align: "start" },
  },
)

export type FigureVariantProps = VariantProps<typeof figureVariants>
