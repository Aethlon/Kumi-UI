import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte secondary surface (matches the base Tooltip arrow),
   hairline ring, no palette utilities, no bold. Motion lives on the base
   Tooltip popup so every tooltip family member shares one choreography. */
export const annotatedTooltipVariants = cva(
  "z-50 origin-(--transform-origin) rounded-lg border border-border/35 bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "",
        accent: "border-rx-cyan/45",
      },
      size: {
        sm: "w-56 max-w-[calc(100vw-1.5rem)] p-2.5",
        md: "w-64 max-w-[calc(100vw-1.5rem)] p-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AnnotatedTooltipVariantProps = VariantProps<
  typeof annotatedTooltipVariants
>
