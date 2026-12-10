import { cva, type VariantProps } from "class-variance-authority"

/* Dashboard shell: sidebar + header/main/footer column on matte surfaces. */
export const dashboardLayoutVariants = cva(
  "flex min-h-svh w-full min-w-0 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      surface: {
        default: "bg-background",
        muted: "bg-muted/30",
      },
    },
    defaultVariants: { surface: "default" },
  },
)

export const dashboardSidebarVariants = cva(
  "shrink-0 overflow-y-auto border-border/35 bg-card transition-[transform,width] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      side: {
        left: "border-r",
        right: "border-l",
      },
    },
    defaultVariants: { side: "left" },
  },
)

export type DashboardLayoutVariantProps = VariantProps<typeof dashboardLayoutVariants>
export type DashboardSidebarVariantProps = VariantProps<typeof dashboardSidebarVariants>
