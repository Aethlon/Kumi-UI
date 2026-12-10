import * as React from "react"

import { AppHeader, AppHeaderNavLink, AppHeaderSearch } from "@kumi/ui/app-header"

import { Avatar, AvatarFallback } from "../../avatar/avatar"
import { Badge } from "../../badge/badge"
import { Button } from "../../button/button"

const NAV_ITEMS = ["Overview", "Runs", "Settings"] as const
const VARIANTS = ["bordered", "muted", "default"] as const

type Variant = (typeof VARIANTS)[number]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function AppHeaderExample() {
  const [sticky, setSticky] = React.useState(true)
  const [variant, setVariant] = React.useState<Variant>("bordered")
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState<string>("Overview")
  const [count, setCount] = React.useState(2)
  const activeRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    activeRef.current = (activeRef.current + 1) % NAV_ITEMS.length
    setActive(NAV_ITEMS[activeRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <AppHeader
        sticky={sticky}
        variant={variant}
        title="Kumi Console"
        subtitle="Workspace"
        meta={query ? `QUERY / ${query.toUpperCase()}` : "ENV / PRODUCTION"}
        nav={NAV_ITEMS.map((item) => (
          <AppHeaderNavLink
            key={item}
            href={`#${item.toLowerCase()}`}
            active={item === active}
            onClick={(event) => {
              event.preventDefault()
              loop.handOver()
              setActive(item)
            }}
          >
            {item}
          </AppHeaderNavLink>
        ))}
        search={
          <AppHeaderSearch
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search runs…"
            aria-label="Search runs"
          />
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setCount((value) => value + 1)}>
              Notify
              <Badge variant="secondary" aria-label={`${count} unread`}>
                {count}
              </Badge>
            </Button>
            <Avatar size="sm" aria-label="Jordan Kim">
              <AvatarFallback>JK</AvatarFallback>
            </Avatar>
          </>
        }
      />
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3 sm:px-6">
        <Button variant="secondary" size="sm" aria-pressed={sticky} onClick={() => setSticky((v) => !v)}>
          Sticky: {sticky ? "on" : "off"}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            setVariant((current) => VARIANTS[(VARIANTS.indexOf(current) + 1) % VARIANTS.length])
          }
        >
          Variant: {variant}
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          ACTIVE / {active.toUpperCase()} · UNREAD / {count}
        </span>
      </div>
    </div>
  )
}

export default AppHeaderExample
