import * as React from "react"

import { CascadeSelect } from "../cascade-select"

const PARENTS = [
  { value: "fruit", label: "Fruit" },
  { value: "vegetables", label: "Vegetables" },
]
const CHILDREN: Record<string, { value: string; label: string }[]> = {
  fruit: [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
  ],
  vegetables: [
    { value: "carrot", label: "Carrot" },
    { value: "kale", label: "Kale" },
  ],
}

export default function CascadeSelectExample() {
  const [parent, setParent] = React.useState("")
  const [child, setChild] = React.useState("")
  return (
    <div className="grid w-full max-w-lg gap-3">
      <CascadeSelect
        parents={PARENTS}
        childrenByParent={CHILDREN}
        parentValue={parent}
        childValue={child}
        onParentChange={setParent}
        onChildChange={setChild}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        PATH: {parent || "—"} / {child || "—"}
      </p>
    </div>
  )
}
