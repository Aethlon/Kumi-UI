import { cn } from "@kumi/utils"

/* Skeleton — matte shimmer; reduced motion is handled globally. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("shimmer-surface rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
