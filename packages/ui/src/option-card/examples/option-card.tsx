import * as React from "react"
import { ChartBar, ShieldCheck } from "@phosphor-icons/react"

import { OptionCard } from "../option-card"

export default function OptionCardExample() {
  const [selected, setSelected] = React.useState("analytics")
  return (
    <div className="grid w-full max-w-sm gap-2" role="group" aria-label="Add-on">
      <OptionCard
        value="analytics"
        title="Analytics"
        description="Product usage dashboards"
        meta="+$6"
        icon={<ChartBar size={18} weight="light" aria-hidden />}
        selected={selected === "analytics"}
        onSelectedChange={(_, value) => { if (value) setSelected(value) }}
      />
      <OptionCard
        value="security"
        title="Security review"
        description="Quarterly access audit"
        meta="+$12"
        icon={<ShieldCheck size={18} weight="light" aria-hidden />}
        selected={selected === "security"}
        onSelectedChange={(_, value) => { if (value) setSelected(value) }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED: {selected.toUpperCase()}</p>
    </div>
  )
}
