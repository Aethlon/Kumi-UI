import { Skeleton } from "@kumi/ui/skeleton"

export default function SkeletonDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3 rounded-xl bg-card p-4 shadow-[var(--shadow-card)]">
      <Skeleton className="h-28 w-full rounded-lg" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 shrink-0 rounded-full" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="h-3.5 w-3/4 rounded-md" />
          <Skeleton className="h-3 w-1/2 rounded-md" />
        </div>
      </div>
    </div>
  )
}
