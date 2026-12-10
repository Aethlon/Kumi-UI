import * as React from "react"

import { MicButtonPress } from "@kumi/ui/mic-button-press"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function MicButtonPressDemo() {
  const [clips, setClips] = React.useState<number[]>([])
  const [recording, setRecording] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <MicButtonPress
          disabled={disabled}
          onRecordingChange={setRecording}
          onPressEnd={(duration) => setClips((current) => [...current, duration])}
        />
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          {recording ? "Recording — keep holding" : "Hold the mic, release to finish"}
          <Badge variant="secondary" className="font-dotmatrix">
            {clips.length} {clips.length === 1 ? "clip" : "clips"}
          </Badge>
        </span>
      </div>
      {clips.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Recorded clips">
          {clips.map((seconds, index) => (
            <li
              key={`${seconds}-${index}`}
              className="rounded-md border border-border/35 bg-card px-2 py-1 font-dotmatrix text-xs text-muted-foreground"
            >
              clip {index + 1} · 00:{String(seconds).padStart(2, "0")}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable mic" : "Disable mic"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setClips([])}>
          Clear clips
        </Button>
      </div>
    </div>
  )
}
