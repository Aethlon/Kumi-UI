import { cva, type VariantProps } from "class-variance-authority"

/* Word-cloud shell variants. Kept beside the component's public types so
   docs, tests and consumers import them without touching the component file. */
export const wordCloudVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      mono: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type WordCloudVariantProps = VariantProps<typeof wordCloudVariants>
