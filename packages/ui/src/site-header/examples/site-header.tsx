import * as React from "react"
import { SquaresFour } from "@phosphor-icons/react"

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

export function SiteHeaderExample() {
  const [current, setCurrent] = React.useState("docs")
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <div className="grid w-full gap-3">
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
