import * as React from "react"

import { TreeSelect } from "../tree-select"

const TREE = [
  {
    value: "fruit",
    label: "Fruit",
    children: [
      { value: "apple", label: "Apple" },
      {
        value: "citrus",
        label: "Citrus",
        children: [
          { value: "lemon", label: "Lemon" },
          { value: "lime", label: "Lime" },
        ],
      },
    ],
  },
  {
    value: "vegetables",
    label: "Vegetables",
    children: [{ value: "carrot", label: "Carrot" }],
  },
]

export default function TreeSelectExample() {
  const [value, setValue] = React.useState("lemon")
  return (
    <div className="grid w-full max-w-sm gap-3">
      <TreeSelect label="Category" options={TREE} value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">VALUE: {value}</p>
    </div>
  )
}
