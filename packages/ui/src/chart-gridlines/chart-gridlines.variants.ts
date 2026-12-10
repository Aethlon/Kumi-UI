import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline strokes from the border var; variant tunes opacity/dash. */
export const chartGridlinesVariants = cva("h-full w-full min-w-0 font-normal", {
  variants: {
    variant: {
      solid: "",
      dashed: "",
      quiet: "opacity-60",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: { variant: "solid", size: "md" },
})

export type ChartGridlinesVariantProps = VariantProps<typeof chartGridlinesVariants>
