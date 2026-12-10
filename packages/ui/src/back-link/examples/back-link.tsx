import * as React from "react"

import { BackLink } from "@kumi/ui/back-link"

export default function BackLinkExample() {
  const [message, setMessage] = React.useState("")

  return (
    <div className="flex flex-col items-start gap-4">
      <BackLink
        onClick={() => setMessage("RETURNED TO PREVIOUS VIEW")}
      />
      <div className="flex items-center gap-4">
        <BackLink href="#/overview">Overview</BackLink>
        <BackLink disabled>Disabled</BackLink>
      </div>
      {message ? (
        <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {message}
        </p>
      ) : null}
    </div>
  )
}

export { BackLinkExample }
