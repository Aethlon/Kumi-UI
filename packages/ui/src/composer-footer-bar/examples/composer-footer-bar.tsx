import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ComposerField } from "@kumi/ui/composer-field"
import { ComposerFooterBar } from "@kumi/ui/composer-footer-bar"

export default function ComposerFooterBarDemo() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState("")

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <ComposerField
          value={value}
          onValueChange={setValue}
          onSubmit={(text) => {
            setSent(text)
            setValue("")
          }}
          label="Draft message"
          placeholder="Type — watch the footer counter…"
        />
        <ComposerFooterBar
          counter={value.length > 0 ? value.length + "/280" : undefined}
          actions={
            <Button
              type="button"
              variant="ghost"
              size="xs"
              disabled={value.length === 0}
              onClick={() => setValue("")}
              className="font-dotmatrix text-[0.65rem]"
            >
              clear
            </Button>
          }
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent ? "last sent: " + sent : "enter to send · footer tracks the draft"}
      </p>
    </div>
  )
}
