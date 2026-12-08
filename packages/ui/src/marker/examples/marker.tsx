import { Marker, MarkerContent, MarkerIcon } from "@kumi/ui/marker"
import { Spinner } from "@kumi/ui/spinner"
import { CheckIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type MarkerValues = { variant: "default" | "separator" | "border" }

export default function MarkerDemo() {
  const v = useDemoValues<MarkerValues>("marker")

  return (
    <div className="grid w-full max-w-md gap-4">
      <Marker variant={v.variant}>
        {v.variant === "separator" ? null : (
          <MarkerIcon>
            {v.variant === "border" ? <Spinner className="size-3.5" /> : <CheckIcon />}
          </MarkerIcon>
        )}
        <MarkerContent
          className={
            v.variant === "separator" ? "font-dotmatrix text-xs" : undefined
          }
        >
          {v.variant === "separator"
            ? "08:41:32 / ROUND 01"
            : v.variant === "border"
              ? "Synthesizing response"
              : "Run completed in 2.4s"}
        </MarkerContent>
      </Marker>
    </div>
  )
}
