import { Spinner } from "@kumi/ui/spinner"
import { useDemoValues } from "@kumi/ui/playground"

type SpinnerValues = { size: "sm" | "default" | "lg" | "xl" }

const SIZE_CLASS: Record<SpinnerValues["size"], string> = {
  sm: "size-3",
  default: "size-4",
  lg: "size-6",
  xl: "size-8",
}

export default function SpinnerDemo() {
  const v = useDemoValues<SpinnerValues>("spinner")

  return (
    <div className="flex items-center gap-4">
      <Spinner className={SIZE_CLASS[v.size]} />
      <span className="font-dotmatrix text-xs text-muted-foreground">
        {v.size.toUpperCase()}
      </span>
    </div>
  )
}
