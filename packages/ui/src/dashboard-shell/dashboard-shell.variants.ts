import { cva, type VariantProps } from "class-variance-authority"

export const dashboardShellVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "",
      framed: "",
    },
  },
  defaultVariants: { variant: "default" },
})

export type DashboardShellVariantProps = VariantProps<typeof dashboardShellVariants>
