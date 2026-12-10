import * as React from "react"

import { ApiCard } from "@kumi/ui/api-card"

export default function ApiCardDemo() {
  const [lastAction, setLastAction] = React.useState("")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ApiCard
        name="Create invoice"
        method="POST"
        path="/v1/invoices"
        description="Creates a draft invoice and optionally finalizes it in the same request."
        version="v1.4"
        auth="Bearer"
        tags={["billing", "idempotent"]}
        stability="stable"
        onTry={() => setLastAction("Tried Create invoice")}
        onOpen={() => setLastAction("Opened Create invoice docs")}
      />
      <ApiCard
        name="List webhooks"
        method="GET"
        path="/v1/webhooks?limit=25"
        description="Returns webhook endpoints owned by the current workspace."
        version="v1.4"
        auth="API key"
        tags={["webhooks"]}
        stability="beta"
        deprecated
      />
      {lastAction ? (
        <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {lastAction}
        </p>
      ) : null}
    </div>
  )
}
