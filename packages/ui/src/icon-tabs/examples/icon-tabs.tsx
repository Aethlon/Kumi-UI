import * as React from "react"
import {
  BellIcon as Bell,
  SettingsIcon as Gear,
  HouseIcon as House,
  UserIcon as User,
} from "@kumi/icons"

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
    meta: "NODES / 12",
  },
  alerts: {
    label: "Alerts",
    icon: <Bell size={18} weight="light" aria-hidden />,
    body: "Two active alerts need acknowledgement.",
    meta: "ACTIVE / 2",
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

type ViewKey = keyof typeof VIEWS
const ORDER: ViewKey[] = ["home", "alerts", "profile", "settings"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function IconTabsExample() {
  const [value, setValue] = React.useState<ViewKey>("home")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ORDER.length
    setValue(ORDER[indexRef.current] ?? "home")
  })

  return (
    <div {...loop} className="w-full min-w-0">
      <IconTabs value={value} onValueChange={(next) => setValue(next as ViewKey)} className="max-w-md">
        <IconTabsList aria-label="Workspace view">
          {ORDER.map((key) => {
            const view = VIEWS[key]
            return (
              <IconTabsTrigger key={key} value={key} label={view.label}>
                {view.icon}
              </IconTabsTrigger>
            )
          })}
        </IconTabsList>
        {ORDER.map((key) => {
          const view = VIEWS[key]
          return (
            <IconTabsContent key={key} value={key} className="mt-5">
              <p className="text-sm font-normal text-muted-foreground">{view.body}</p>
              <p className="mt-2 font-dotmatrix text-xs text-muted-foreground">{view.meta}</p>
            </IconTabsContent>
          )
        })}
      </IconTabs>
    </div>
  )
}

export default IconTabsExample
