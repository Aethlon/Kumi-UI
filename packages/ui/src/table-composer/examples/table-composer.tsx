import * as React from "react"

import { TableComposer } from "@kumi/ui/table-composer"

export function TableComposerExample() {
  const [text, setText] = React.useState("Quarterly summary\n")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <TableComposer label="Insert a table" value={text} onValueChange={setText} />
      <TableComposer label="Disabled" defaultValue="Locked draft" disabled initialRows={2} initialColumns={2} />
    </div>
  )
}

export default TableComposerExample
