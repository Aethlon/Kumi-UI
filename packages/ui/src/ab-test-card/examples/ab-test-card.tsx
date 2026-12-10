import * as React from "react"

import { AbTestCard } from "@kumi/ui/ab-test-card"

function AbTestCardExample() {
  const [winner, setWinner] = React.useState<string | undefined>(undefined)
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <AbTestCard
        winnerId={winner}
        onPickWinner={(id) => {
          setWinner(id)
          setLast(`winner=${id.toUpperCase()}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { AbTestCardExample }
export default AbTestCardExample
