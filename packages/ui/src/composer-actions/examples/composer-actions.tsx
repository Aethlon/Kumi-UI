import * as React from "react"

import { ComposerActions } from "@kumi/ui/composer-actions"
import { ComposerField } from "@kumi/ui/composer-field"

export default function ComposerActionsDemo() {
  const [value, setValue] = React.useState("")
  const [log, setLog] = React.useState<string[]>([])
  const [recording, setRecording] = React.useState(false)

  function submit() {
    const text = value.trim()
    if (!text) return
    setLog((current) => [...current.slice(-2), "sent: " + text])
    setValue("")
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <ComposerField
          value={value}
          onValueChange={setValue}
          onSubmit={() => submit()}
          label="Draft message"
          placeholder="Type to enable send…"
        />
        <ComposerActions
          canSend={value.trim().length > 0}
          onAttach={() => setLog((current) => [...current.slice(-2), "attach tapped"])}
          onMic={() => {}}
          micPressed={recording}
          onMicPressChange={setRecording}
          onSubmit={submit}
          className="px-1 pt-1"
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {recording ? "mic on · " : "mic off · "}
        {log.length === 0 ? "no actions yet" : log[log.length - 1]}
      </p>
    </div>
  )
}
