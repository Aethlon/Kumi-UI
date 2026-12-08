import { SkeletonText } from "@/components/ui/skeleton-text"

export default function SkeletonTextDemo() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <p className="text-sm font-normal text-muted-foreground">Loading the run summary…</p>
      <SkeletonText lines={4} />
    </div>
  )
}
