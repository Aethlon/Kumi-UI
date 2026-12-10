import * as React from "react"

import { ComposerBar } from "@kumi/ui/composer-bar"
import { ComposerActions } from "@kumi/ui/composer-actions"
import { ComposerField } from "@kumi/ui/composer-field"
import { ComposerFooterBar } from "@kumi/ui/composer-footer-bar"

export default function ComposerBarDemo() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [attached, setAttached] = React.useState(false)

  function submit(text: string) {
    setSent((current) => [...current, text])
    setValue("")
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <ComposerBar
        attachments={
          attached ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
              brief.md
            </span>
          ) : undefined
        }
        leadingActions={
          <ComposerActions
            canSend={value.trim().length > 0}
            onAttach={() => setAttached((current) => !current)}
            onSubmit={() => submit(value)}
          />
        }
        footer={<ComposerFooterBar counter={value.length > 0 ? `${value.length} chars` : undefined} />}
      >
        <ComposerField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          label="Draft message"
          placeholder="Write inside the bar shell…"
        />
      </ComposerBar>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {attached ? "attached · " : "no attachment · "}
        {sent.length === 0
          ? "nothing sent yet"
          : "sent: " + sent[sent.length - 1]}
      </p>
    </div>
  )
}
