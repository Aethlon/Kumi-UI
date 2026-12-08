import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

const WIDTH_PATTERN = ["w-full", "w-11/12", "w-4/5", "w-3/5", "w-5/6", "w-2/3"]

function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number
  className?: string
}) {
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden
      className={cn("grid w-full max-w-md gap-2.5", className)}
    >
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-3.5",
            index === lines - 1
              ? "w-2/5"
              : WIDTH_PATTERN[index % WIDTH_PATTERN.length],
          )}
        />
      ))}
    </div>
  )
}

export { SkeletonText }
