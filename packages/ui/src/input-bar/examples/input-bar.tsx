import * as React from "react"

import { InputBar } from "@kumi/ui/input-bar"

export default function InputBarDemo() {
  const [value, setValue] = React.useState("")
  const [items, setItems] = React.useState<string[]>(["design-system", "tokens"])
  const [query, setQuery] = React.useState("")

  function add(text: string) {
    setItems((current) => [...current, text])
    setValue("")
  }

  const matches = query.trim()
    ? items.filter((item) => item.includes(query.trim().toLowerCase()))
    : items

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <InputBar
        value={value}
        onValueChange={setValue}
        onSubmit={add}
        label="Tag name"
        placeholder="Add a tag and press Enter…"
      />
      <InputBar
        variant="search"
        value={query}
        onValueChange={setQuery}
        label="Filter tags"
        showSubmit={false}
      />
      <div className="flex flex-wrap gap-1.5 px-1">
        {matches.map((item) => (
          <span
            key={item}
            className="inline-flex rounded-md bg-muted px-2 py-1 font-dotmatrix text-[0.7rem] text-foreground"
          >
            {item}
          </span>
        ))}
        {matches.length === 0 ? (
          <span className="font-dotmatrix text-[0.7rem] text-muted-foreground">no matches</span>
        ) : null}
      </div>
    </div>
  )
}
