import { cn } from "@kumi/utils"

import { actionRowVariants, type ActionRowVariantProps } from "./action-row.variants"
import type { ActionRowProps } from "./action-row.types"

function ActionRow({
  leading,
  variant,
  align,
  className,
  children,
  ...props
}: ActionRowProps & ActionRowVariantProps) {
  return (
    <div
      data-slot="action-row"
      className={cn(actionRowVariants({ variant, align }), className)}
      {...props}
    >
      {leading ? (
        <div
          data-slot="action-row-leading"
          className="flex min-w-0 flex-1 items-center gap-2 text-sm font-normal text-muted-foreground"
        >
          {leading}
        </div>
      ) : null}
      <div
        data-slot="action-row-actions"
        className="flex shrink-0 flex-wrap items-center gap-2"
      >
        {children}
      </div>
    </div>
  )
}

export { ActionRow }
