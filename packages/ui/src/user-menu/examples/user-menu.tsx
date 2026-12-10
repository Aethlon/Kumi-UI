import * as React from "react"

import { UserMenu } from "@kumi/ui/user-menu"

export default function UserMenuDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <UserMenu
        user={{ name: "Ada Lovelace", email: "ada@example.com", role: "Admin" }}
        onSelect={(id) => setLast(id)}
        onSignOut={() => setLast("sign-out")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
