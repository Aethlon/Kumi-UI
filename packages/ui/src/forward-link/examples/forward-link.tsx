import * as React from "react"

import { ForwardLink } from "@kumi/ui/forward-link"

export default function ForwardLinkExample() {
  const [message, setMessage] = React.useState("")

  return (
    <div className="flex flex-col items-start gap-4">
      <ForwardLink onClick={() => setMessage("MOVED FORWARD IN HISTORY")} />
      <div className="flex items-center gap-4">
        <ForwardLink href="#/next-step">Next step</ForwardLink>
        <ForwardLink disabled>Unavailable</ForwardLink>
      </div>
      {message ? (
        <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {message}
        </p>
      ) : null}
    </div>
  )
}

export { ForwardLinkExample }
