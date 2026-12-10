import * as React from "react"

import { AppHeader, AppHeaderNavLink, AppHeaderSearch } from "@kumi/ui/app-header"

import { Avatar, AvatarFallback } from "../../avatar/avatar"
import { Badge } from "../../badge/badge"
import { Button } from "../../button/button"

const NAV_ITEMS = ["Overview", "Runs", "Settings"] as const
const VARIANTS = ["bordered", "muted", "default"] as const

type Variant = (typeof VARIANTS)[number]

export function AppHeaderExample() {
  const [sticky, setSticky] = React.useState(true)
  const [variant, setVariant] = React.useState<Variant>("bordered")
  const [query, setQuery] = React.useState("")
  const [active, setActive] = React.useState<string>("Overview")
  const [count, setCount] = React.useState(2)

  return (
    <div className="w-full min-w-0">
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
