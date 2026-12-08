import { cva, type VariantProps } from "class-variance-authority"

import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const chipVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-normal whitespace-nowrap transition-[transform,box-shadow,background-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none select-none hover:-translate-y-px hover:shadow-[var(--shadow-surface)] focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-[var(--shadow-surface)]",
        muted: "bg-muted text-muted-foreground",
        outline: "bg-transparent text-foreground shadow-[inset_0_0_0_1px_var(--border)]",
        brand: "bg-brand/10 text-brand",
      },
    },
    defaultVariants: { variant: "muted" },
  },
)

function Chip({
  className,
  variant,
  selected = false,
  onRemove,
  removeLabel = "Remove",
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof chipVariants> & {
    selected?: boolean
    onRemove?: () => void
    removeLabel?: string
  }) {
  return (
    <span
      data-slot="chip"
      data-selected={selected || undefined}
      className={cn(
        chipVariants({ variant }),
        selected && "bg-primary text-primary-foreground shadow-none",
        className,
      )}
      {...props}
    >
      {children}
      {onRemove ? (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="ml-0.5 inline-flex items-center justify-center rounded-full opacity-70 outline-none transition-[opacity,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:rotate-90 hover:opacity-100 focus-visible:rotate-90 focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <XIcon className="size-3" />
        </button>
      ) : null}
    </span>
  )
}

export { Chip, chipVariants }
