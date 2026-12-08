import * as React from "react"

import { ProfileMenu } from "@/components/ui/profile-menu"

export default function ProfileMenuDemo() {
  const [lastAction, setLastAction] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)]">
        <span className="text-sm font-normal text-foreground">Acme workspace</span>
        <ProfileMenu
          user={{
            name: "Ada Merritt",
            email: "ada@acme.example",
            initials: "AM",
            plan: "TEAM",
          }}
          profileCompletion={60}
          onSelect={(item) => setLastAction(item.label)}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {lastAction ? `LAST ACTION — ${lastAction.toUpperCase()}` : "OPEN THE AVATAR MENU"}
      </p>
    </div>
  )
}
