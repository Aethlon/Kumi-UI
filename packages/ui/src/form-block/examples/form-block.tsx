import { useEffect, useState } from "react"

import { Button } from "@kumi/ui/button"
import { FormBlock, type FormBlockValues } from "@kumi/ui/form-block"
import { useDemoValues } from "@kumi/ui/playground"

type Surface = "card" | "flat" | "tonal"

const SURFACES: Surface[] = ["card", "tonal", "flat"]

export function FormBlockExample() {
  const v = useDemoValues<{
    surface: Surface
    showNameField: boolean
    disabled: boolean
  }>("form-block")
  const [surface, setSurface] = useState<Surface>(v.surface)
  const [showNameField, setShowNameField] = useState(v.showNameField)
  const [disabled, setDisabled] = useState(v.disabled)
  const [submissions, setSubmissions] = useState<FormBlockValues[]>([])

  useEffect(() => {
    setSurface(v.surface)
  }, [v.surface])

  useEffect(() => {
    setShowNameField(v.showNameField)
  }, [v.showNameField])

  useEffect(() => {
    setDisabled(v.disabled)
  }, [v.disabled])

  const last = submissions[submissions.length - 1]

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="font-dotmatrix text-xs text-muted-foreground">SURFACE</span>
        {SURFACES.map((value) => (
          <Button
            key={value}
            size="sm"
            variant={surface === value ? "secondary" : "ghost"}
            aria-pressed={surface === value}
            onClick={() => setSurface(value)}
          >
            {value}
          </Button>
        ))}
        <Button
          size="sm"
          variant={showNameField ? "secondary" : "ghost"}
          aria-pressed={showNameField}
          onClick={() => setShowNameField((current) => !current)}
        >
          Name field
        </Button>
        <Button
          size="sm"
          variant={disabled ? "secondary" : "ghost"}
          aria-pressed={disabled}
          onClick={() => setDisabled((current) => !current)}
        >
          Fields disabled
        </Button>
      </div>

      <FormBlock
        surface={surface}
        disabled={disabled}
        showNameField={showNameField}
        badgeLabel="Newsletter"
        title="Get the weekly briefing"
        description="One short email a week on agent tooling — what's new, what shipped, and what to try next."
        hint="Try an invalid address to see the error, then a valid one like jane@example.com."
        meta={
          last
            ? `SUBMISSIONS · ${submissions.length} — LAST · ${last.email.toUpperCase()}`
            : `SUBMISSIONS · ${submissions.length}`
        }
        onSubmitSuccess={(values) =>
          setSubmissions((current) => [...current, values])
        }
      />
    </div>
  )
}

export default FormBlockExample
