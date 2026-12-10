import { cva, type VariantProps } from "class-variance-authority"

export const orchestratorPanelVariants = cva("text-sm font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      plain: "border-transparent bg-transparent p-0 shadow-none",
    },
    size: {
      sm: "gap-2.5 text-xs",
      default: "",
      lg: "gap-4",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export type OrchestratorPanelVariantProps = VariantProps<typeof orchestratorPanelVariants>
