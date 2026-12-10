import * as React from "react"

import { SubmitActions } from "@kumi/ui/submit-actions"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function SubmitActionsDemo() {
  const [status, setStatus] = React.useState("Unsaved changes")
  const [loading, setLoading] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)
  const [saves, setSaves] = React.useState(0)

  function submit() {
    setLoading(true)
    setStatus("Submitting…")
    window.setTimeout(() => {
      setLoading(false)
      setStatus("Submitted just now")
      setSaves((value) => value + 1)
    }, 800)
  }
  return (
    <div className="grid w-full max-w-lg gap-3">
      <SubmitActions
        submitLabel="Publish"
        secondaryLabel="Save draft"
        status={status}
        loading={loading}
        disabled={disabled}
        onSubmit={submit}
        onSecondary={() => setStatus("Draft saved")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={loading} onClick={() => setLoading((v) => !v)}>
          {loading ? "Stop loading" : "Simulate loading"}
        </Button>
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable actions" : "Disable actions"}
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Published
          <Badge variant="secondary" className="font-dotmatrix">
            {saves}
          </Badge>
        </span>
      </div>
    </div>
  )
}
