import { cva } from "class-variance-authority"

/* Presence badge: one semantic tone per meaning, a one-shot pop on mount and
   an eased tone tween on change. */
export const avatarBadgeVariants = cva(
  "s02-check-pop absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-blend-color ring-2 ring-background select-none transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        default: "bg-primary text-primary-foreground",
        emerald: "bg-rx-emerald text-background",
        amber: "bg-rx-amber text-background",
        rose: "bg-rx-rose text-background",
        sky: "bg-rx-sky text-background",
        violet: "bg-rx-violet text-background",
      },
    },
    defaultVariants: { tone: "default" },
  },
)
