import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SystemMessage } from "@kumi/ui/system-message"

export default function SystemMessageExample() {
  const [quiet, setQuiet] = React.useState(false)
  const [small, setSmall] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <SystemMessage variant={quiet ? "quiet" : "default"} size={small ? "sm" : "md"}>
        Channel created · 4 members joined
      </SystemMessage>
      <div className="flex flex-wrap items-center gap-1.5 px-1" role="group" aria-label="System message style">
        <Button
          type="button"
          size="sm"
          variant={quiet ? "secondary" : "ghost"}
          aria-pressed={quiet}
          onClick={() => setQuiet((value) => !value)}
        >
          Quiet
        </Button>
        <Button
          type="button"
          size="sm"
          variant={small ? "secondary" : "ghost"}
          aria-pressed={small}
          onClick={() => setSmall((value) => !value)}
        >
          Small
        </Button>
      </div>
    </div>
  )
}
