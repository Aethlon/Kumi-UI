import * as React from "react"

import { AccountMenu } from "@kumi/ui/account-menu"

export default function AccountMenuDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <AccountMenu onSelect={(id) => setLast(id)} onSignOut={() => setLast("sign-out")} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
