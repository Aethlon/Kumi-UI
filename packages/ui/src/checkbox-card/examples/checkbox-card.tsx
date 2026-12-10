import * as React from "react"

import { CheckboxCard } from "../checkbox-card"

const ADDONS = [
  { id: "sso", title: "SSO / SAML", description: "Single sign-on for your team", meta: "+$4" },
  { id: "audit", title: "Audit log", description: "Immutable activity history", meta: "+$2" },
  { id: "support", title: "Priority support", description: "Answers within one hour", meta: "+$9" },
]

export default function CheckboxCardExample() {
  const [selected, setSelected] = React.useState<string[]>(["sso"])
  function toggle(id: string, checked: boolean) {
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((v) => v !== id)))
  }
  return (
    <div className="grid w-full max-w-sm gap-2" role="group" aria-label="Add-ons">
      {ADDONS.map((addon) => (
        <CheckboxCard
          key={addon.id}
          title={addon.title}
          description={addon.description}
          meta={addon.meta}
          checked={selected.includes(addon.id)}
          onCheckedChange={(checked) => toggle(addon.id, checked)}
        />
      ))}
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED: {selected.length ? selected.join(", ").toUpperCase() : "—"}
      </p>
    </div>
  )
}
