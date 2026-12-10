import { cn } from "@kumi/utils"

/* Skeleton - matte shimmer; reduced motion is handled globally. It is
   decorative by default, so it stays out of the accessibility tree unless the
   consumer labels it explicitly. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("shimmer-surface rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
