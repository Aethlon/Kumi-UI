import { cn } from "@kumi/utils"
import { Loader2Icon } from "@kumi/icons"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(
        "pointer-events-none size-4 shrink-0 animate-spin motion-reduce:animate-none",
        className,
      )}
      {...(props as React.ComponentProps<typeof Loader2Icon>)}
    />
  )
}

export { Spinner }
