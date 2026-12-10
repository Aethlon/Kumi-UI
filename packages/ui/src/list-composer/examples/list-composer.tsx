import * as React from "react"

import { ListComposer } from "@kumi/ui/list-composer"

export function ListComposerExample() {
  const [text, setText] = React.useState("Launch checklist\n")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <ListComposer label="Build a list" value={text} onValueChange={setText} />
      <ListComposer label="Numbered, disabled" defaultKind="numbered" disabled />
    </div>
  )
}

export default ListComposerExample
