import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"
import { CheckIcon } from "@/lib/icons"

export default function MarkerDemo() {
  return (
    <div className="grid max-w-md gap-4">
      <Marker>
        <MarkerIcon>
          <CheckIcon />
        </MarkerIcon>
        <MarkerContent>Run completed in 2.4s</MarkerContent>
      </Marker>
      <Marker role="status">
        <Spinner className="size-3.5" />
        <MarkerContent>Thinking…</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent className="font-dotmatrix text-xs">
          08:41:32 / ROUND 01
        </MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerContent>Synthesizing response</MarkerContent>
      </Marker>
    </div>
  )
}
