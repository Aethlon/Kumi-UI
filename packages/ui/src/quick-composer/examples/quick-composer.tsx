import * as React from "react"

import { QuickComposer } from "@kumi/ui/quick-composer"

export default function QuickComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [voice, setVoice] = React.useState(false)
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <QuickComposer
        onAttach={() => setSent((c) => [...c, "attach requested"])}
        onVoiceToggle={setVoice}
        onSubmit={(text) => setSent((c) => [...c, text])}
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground" role="status">
        {voice ? "MIC ON" : "MIC OFF"}
      </p>
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Quick messages">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
