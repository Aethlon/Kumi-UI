import { useState } from "react"

import { OrganizationSwitcher, type OrganizationOption } from "@kumi/ui/organization-switcher"

export default function OrganizationSwitcherExample() {
  const [org, setOrg] = useState<OrganizationOption | null>(null)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <OrganizationSwitcher
          onValueChange={(id, organization) => setOrg({ ...organization, id })}
        />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {org ? `ORG · ${org.code} · ${org.plan}` : "ORG · AT-01 · PRO"}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Workspace for{" "}
        <span className="text-foreground">{org ? org.name : "Aethlon Labs"}</span> — switch from
        the menu above.
      </p>
      <OrganizationSwitcher variant="quiet" size="sm" label="Small organization switcher" />
    </div>
  )
}
