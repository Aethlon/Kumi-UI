import * as React from "react"

import { CreatableSelect } from "../creatable-select"

const INITIAL = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "product", label: "Product" },
]

export default function CreatableSelectExample() {
  const [options, setOptions] = React.useState(INITIAL)
  const [value, setValue] = React.useState("design")
  const [created, setCreated] = React.useState("")
  return (
    <div className="grid w-full max-w-sm gap-3">
      <CreatableSelect
        label="Team"
        options={options}
        value={value}
        onValueChange={setValue}
        onCreate={(label) => {
          setCreated(label)
          setOptions((prev) => [...prev, { value: label, label }])
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        VALUE: {value || "—"}
        {created ? ` · CREATED: ${created.toUpperCase()}` : ""}
      </p>
    </div>
  )
}
