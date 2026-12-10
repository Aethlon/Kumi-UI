import * as React from "react"

import { SecondaryNav, SecondaryNavItem } from "@kumi/ui/secondary-nav"

const SECTIONS = [
  { id: "overview", label: "Overview", meta: "NODES / 12" },
  { id: "runs", label: "Runs", meta: "RUNS / 48" },
  { id: "deployments", label: "Deployments", meta: "BUILDS / 214" },
  { id: "settings", label: "Settings", meta: "POLICY / STD" },
] as const

export function SecondaryNavExample() {
  const [active, setActive] = React.useState<string>("overview")
  const current = SECTIONS.find((section) => section.id === active) ?? SECTIONS[0]

  return (
    <div className="w-full min-w-0">
      <SecondaryNav
        aria-label="Section"
        end={
          <span className="hidden font-dotmatrix text-xs text-muted-foreground sm:inline">
            {current.meta}
          </span>
        }
      >
        {SECTIONS.map((section) => (
          <SecondaryNavItem
            key={section.id}
            href={`#${section.id}`}
            active={section.id === active}
            onClick={(event) => {
              event.preventDefault()
              setActive(section.id)
            }}
          >
            {section.label}
          </SecondaryNavItem>
        ))}
      </SecondaryNav>
      <div className="px-1 pt-4">
        <p className="text-sm font-normal text-muted-foreground">
          {current.label} section for this workspace.
        </p>
        <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">
          SECTION / {current.label.toUpperCase()}
        </p>
      </div>
    </div>
  )
}

export default SecondaryNavExample
