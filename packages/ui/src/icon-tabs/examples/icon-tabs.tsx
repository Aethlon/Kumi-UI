import { Bell, Gear, House, User } from "@phosphor-icons/react"

import {
  IconTabs,
  IconTabsContent,
  IconTabsList,
  IconTabsTrigger,
} from "@kumi/ui/icon-tabs"

const VIEWS = {
  home: {
    label: "Home",
    icon: <House size={18} weight="light" aria-hidden />,
    body: "Workspace home with aggregate relay state.",
    meta: "NODES / 12 — RELAYS / 4",
  },
  alerts: {
    label: "Alerts",
    icon: <Bell size={18} weight="light" aria-hidden />,
    body: "Two active alerts need acknowledgement.",
    meta: "ACTIVE / 2 — ACKED / 9",
  },
  profile: {
    label: "Profile",
    icon: <User size={18} weight="light" aria-hidden />,
    body: "Operator profile, sessions and access scope.",
    meta: "ROLE / OPERATOR",
  },
  settings: {
    label: "Settings",
    icon: <Gear size={18} weight="light" aria-hidden />,
    body: "Workspace defaults and retention policy.",
    meta: "POLICY / STANDARD",
  },
} as const

export function IconTabsExample() {
  return (
    <IconTabs defaultValue="home" className="max-w-md">
      <IconTabsList aria-label="Workspace view">
        {(Object.entries(VIEWS) as Array<[keyof typeof VIEWS, (typeof VIEWS)[keyof typeof VIEWS]]>).map(
          ([value, view]) => (
            <IconTabsTrigger key={value} value={value} label={view.label}>
              {view.icon}
            </IconTabsTrigger>
          ),
        )}
      </IconTabsList>
      {(Object.entries(VIEWS) as Array<[keyof typeof VIEWS, (typeof VIEWS)[keyof typeof VIEWS]]>).map(
        ([value, view]) => (
          <IconTabsContent key={value} value={value} className="mt-5">
            <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
            <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
          </IconTabsContent>
        ),
      )}
    </IconTabs>
  )
}

export default IconTabsExample
