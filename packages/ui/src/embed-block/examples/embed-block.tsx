import * as React from "react"

import { Button } from "@kumi/ui/button"
import { EmbedBlock, type EmbedBlockAspect } from "@kumi/ui/embed-block"
import { useDemoValues } from "@kumi/ui/playground"

const ASPECTS: EmbedBlockAspect[] = ["16/9", "4/3", "21/9"]

export function EmbedBlockExample() {
  const v = useDemoValues<{ aspect: EmbedBlockAspect; variant: "default" | "quiet" }>("embed-block")
  const [aspect, setAspect] = React.useState<EmbedBlockAspect>(v.aspect)
  const [readout, setReadout] = React.useState(`READY · ${v.aspect.replace("/", ":")}`)

  React.useEffect(() => {
    setAspect(v.aspect)
    setReadout(`READY · ${v.aspect.replace("/", ":")}`)
  }, [v.aspect])

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-3">
      <div
        role="group"
        aria-label="Embed aspect ratio"
        className="flex flex-wrap items-center gap-1.5"
      >
        {ASPECTS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={aspect === value ? "secondary" : "ghost"}
            aria-pressed={aspect === value}
            onClick={() => {
              setAspect(value)
              setReadout(`READY · ${value.replace("/", ":")}`)
            }}
            className="font-dotmatrix tabular-nums focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {value.replace("/", ":")}
          </Button>
        ))}
      </div>

      <EmbedBlock
        variant={v.variant}
        aspect={aspect}
        title="Agent run walkthrough — embeds at section scale"
        host="youtube.com"
        meta="12:04"
        provider="YouTube"
        onPlayingChange={(playing) =>
          setReadout(playing ? "PLAYING" : "PAUSED")
        }
        onOpen={() => setReadout("OPEN · youtube.com")}
      />

      <p
        aria-live="polite"
        className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase tabular-nums"
      >
        {readout}
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Switch the aspect chips to resize the frame (16:9, 4:3, 21:9), press
        play to toggle the embed state, or use Open in the caption row.
      </p>

      <EmbedBlock
        variant="quiet"
        aspect="4/3"
        title="Motion study — quiet frame, link open"
        host="vimeo.com"
        provider="Vimeo"
        href="https://example.com/vimeo/motion-study"
      />
    </div>
  )
}

export default EmbedBlockExample
