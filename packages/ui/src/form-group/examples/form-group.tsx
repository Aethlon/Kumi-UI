import * as React from "react"

import { Button } from "@kumi/ui/button"

import { FormGroup } from "@kumi/ui/form-group"

const OPTIONS = ["Digest", "Weekly report", "Mentions only"] as const

export function FormGroupExample() {
  const [selected, setSelected] = React.useState<string[]>(["Digest"])

  function toggle(option: string) {
    setSelected((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    )
  }

  return (
    <div className="grid w-full max-w-sm gap-3">
      <FormGroup legend="Email notifications" description="Choose what lands in your inbox.">
        <div className="grid gap-2">
          {OPTIONS.map((option) => {
            const checked = selected.includes(option)
            return (
              <label key={option} className="flex cursor-pointer items-center gap-2.5 text-sm font-normal text-foreground">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(option)}
                  className="size-4 shrink-0 accent-[var(--brand)]"
                />
                <span className="min-w-0 flex-1">{option}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {checked ? "ON" : "OFF"}
                </span>
              </label>
            )
          })}
        </div>
      </FormGroup>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => setSelected([...OPTIONS])}>
          Select all
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setSelected([])}>
          Clear
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">{selected.length}/3 on</span>
      </div>
    </div>
  )
}

export default FormGroupExample
