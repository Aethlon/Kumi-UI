import * as React from "react"
import { LayoutGridIcon as SquaresFour } from "@kumi/icons"

import { Avatar, AvatarFallback } from "../../avatar/avatar"
import { Button } from "../../button/button"
import { HeaderNav } from "../../header-nav/header-nav"
import { NavItem } from "../../nav-item/nav-item"
import { SiteHeader } from "@kumi/ui/site-header"

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "docs", label: "Docs", href: "/docs" },
  { id: "components", label: "Components", href: "/components" },
  { id: "agents", label: "Agents", href: "/agents" },
]

/* Living preview: a calm autoplay of the active route (the header meta and
   nav highlight follow). It pauses on hover/focus, hands over permanently on
   the first user interaction, and stays static under prefers-reduced-motion.
   The mobile menu toggle remains fully user-driven below `md`. */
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

export function SiteHeaderExample() {
  const [current, setCurrent] = React.useState("docs")
  const [menuOpen, setMenuOpen] = React.useState(false)
  const routeRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    routeRef.current = (routeRef.current + 1) % items.length
    setCurrent(items[routeRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="grid w-full gap-3">
      <SiteHeader
        sticky={false}
        brandHref="/"
        brandLabel="Acme"
        brandMeta="WS-01"
        brandMark={<SquaresFour weight="light" />}
        meta={`ROUTE / ${current.toUpperCase()}`}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        nav={
          <HeaderNav
            items={items}
            activeId={current}
            collapse={false}
            onNavigate={(item, event) => {
              event.preventDefault()
              setCurrent(item.id)
              routeRef.current = items.findIndex((entry) => entry.id === item.id)
            }}
          />
        }
        mobileNav={
          <ul className="grid list-none gap-1 p-0" aria-label="Mobile">
            {items.map((item) => (
              <li key={item.id}>
                <NavItem
                  href={item.href}
                  active={item.id === current}
                  onClick={(event) => {
                    event.preventDefault()
                    setCurrent(item.id)
                    setMenuOpen(false)
                  }}
                >
                  {item.label}
                </NavItem>
              </li>
            ))}
          </ul>
        }
        actions={
          <>
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </Button>
            <Avatar size="sm" aria-label="Maya Chen">
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
          </>
        }
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · MENU{" "}
        {menuOpen ? "OPEN (PANEL BELOW MD)" : "CLOSED"} · NAV COLLAPSES AT 390PX
      </p>
    </div>
  )
}

export default SiteHeaderExample
