import * as React from "react"

import { AttachmentButton } from "@kumi/ui/attachment-button"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function AttachmentButtonDemo() {
  const [names, setNames] = React.useState<string[]>(["notes.md"])
  const [disabled, setDisabled] = React.useState(false)
  const nextName = () => `file-${names.length + 1}.png`
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <AttachmentButton
          count={names.length}
          maxCount={5}
          disabled={disabled}
          onAttach={() => setNames((current) => [...current, nextName()])}
        />
        <AttachmentButton label="Images" variant="quiet" count={0} disabled={disabled} onAttach={() => setNames((c) => [...c, nextName()])} />
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Attached
          <Badge variant="secondary" className="font-dotmatrix">
            {names.length}/5
          </Badge>
        </span>
      </div>
      <ul className="grid gap-1" aria-label="Attached files">
        {names.map((name) => (
          <li
            key={name}
            className="flex items-center justify-between gap-2 rounded-lg border border-border/35 bg-card px-3 py-1.5 text-xs font-normal text-foreground"
          >
            <span className="font-dotmatrix">{name}</span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              disabled={disabled}
              aria-label={`Remove ${name}`}
              onClick={() => setNames((current) => current.filter((item) => item !== name))}
            >
              Remove
            </Button>
          </li>
        ))}
        {names.length === 0 ? <li className="text-xs font-normal text-muted-foreground">No files attached yet.</li> : null}
      </ul>
      <div>
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable attach" : "Disable attach"}
        </Button>
      </div>
    </div>
  )
}
