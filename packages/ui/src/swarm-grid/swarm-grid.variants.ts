import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const swarmGridVariants = cva(
  "grid w-full gap-2.5 font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "grid-cols-1 min-[480px]:grid-cols-2",
        single: "grid-cols-1",
        wide: "grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3",
      },
      size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SwarmGridVariantProps = VariantProps<typeof swarmGridVariants>
