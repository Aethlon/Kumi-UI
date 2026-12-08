import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

const bannerVariants = cva(
  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-normal shadow-[var(--shadow-surface)]",
  {
    variants: {
      variant: {
        default: "bg-muted text-foreground",
        brand: "bg-brand/10 text-foreground",
        destructive: "bg-muted text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

function Banner({
  className,
  variant,
  action,
  dismissible = false,
  onDismiss,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & {
    action?: React.ReactNode
    dismissible?: boolean
    onDismiss?: () => void
  }) {
  const [visible, setVisible] = React.useState(true)
  if (!visible) return null

  function dismiss() {
    setVisible(false)
    onDismiss?.()
  }

  return (
    <div
      data-slot="banner"
      role="region"
      className={cn(bannerVariants({ variant }), className)}
      {...props}
    >
      <div className="min-w-0 flex-1">{children}</div>
      {action}
      {dismissible ? (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={dismiss}
          className="inline-flex shrink-0 items-center justify-center rounded-md p-1 opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <XIcon className="size-4" />
        </button>
      ) : null}
    </div>
  )
}

export { Banner, bannerVariants }
