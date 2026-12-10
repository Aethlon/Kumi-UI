import * as React from "react"

import { AsyncSelect } from "../async-select"

const PEOPLE = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "alan", label: "Alan Turing" },
  { value: "grace", label: "Grace Hopper" },
  { value: "edsger", label: "Edsger Dijkstra" },
]

export default function AsyncSelectExample() {
  const [value, setValue] = React.useState("")
  return (
    <div className="grid w-full max-w-sm gap-3">
      <AsyncSelect label="Assignee" options={PEOPLE} value={value} onValueChange={setValue} placeholder="Search people" />
      <p className="font-dotmatrix text-xs text-muted-foreground">VALUE: {value || "—"}</p>
    </div>
  )
}
