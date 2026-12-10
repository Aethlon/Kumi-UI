import * as React from "react"

import { SubNav, SubNavItem } from "@kumi/ui/sub-nav"

const TABS = [
  { id: "overview", label: "Overview", body: "Aggregate state for this project." },
  { id: "activity", label: "Activity", body: "Recent project events, newest first." },
  { id: "members", label: "Members", body: "Workspace members and their roles." },
  { id: "settings", label: "Settings", body: "Project defaults and integrations." },
] as const

export function SubNavExample() {
  const [active, setActive] = React.useState<string>("overview")
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0]

  return (
    <div className="w-full min-w-0">
      <SubNav aria-label="Project">
        {TABS.map((tab) => (
          <SubNavItem
            key={tab.id}
            href={`#${tab.id}`}
            active={tab.id === active}
            onClick={(event) => {
              event.preventDefault()
              setActive(tab.id)
            }}
          >
            {tab.label}
          </SubNavItem>
        ))}
      </SubNav>
      <div className="px-1 pt-4">
        <p className="text-sm font-normal text-muted-foreground">{current.body}</p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          SECTION / {current.label.toUpperCase()}
        </p>
      </div>
    </div>
  )
}

export default SubNavExample
