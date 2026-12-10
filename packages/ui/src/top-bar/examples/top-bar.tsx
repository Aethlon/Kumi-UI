import * as React from "react"
import { Bell } from "@phosphor-icons/react"

import { TopBar } from "@kumi/ui/top-bar"

const LINKS = ["Overview", "Runs", "Deployments", "Settings"] as const
const VARIANTS = ["default", "muted", "quiet"] as const

type Variant = (typeof VARIANTS)[number]

export function TopBarExample() {
  const [active, setActive] = React.useState<string>("Overview")
  const [variant, setVariant] = React.useState<Variant>("default")
  const [alerts, setAlerts] = React.useState(2)

  return (
    <div className="w-full min-w-0">
      <TopBar
        variant={variant}
        start={
          <>
            <span className="shrink-0 text-sm font-normal">Kumi Console</span>
            <nav aria-label="Primary" className="hidden min-w-0 items-center gap-1 sm:flex">
              {LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  aria-current={link === active ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    setActive(link)
                  }}
                  className="inline-flex shrink-0 items-center rounded-lg px-2.5 py-1.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
                >
                  {link}
                </a>
              ))}
            </nav>
          </>
        }
        end={
          <button
            type="button"
            onClick={() => setAlerts((value) => value + 1)}
            aria-label={`Notifications, ${alerts} unread`}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Bell size={16} weight="light" aria-hidden />
            <span className="font-dotmatrix text-xs">{alerts}</span>
          </button>
        }
      />
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3 sm:px-6">
        {VARIANTS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={variant === option}
            onClick={() => setVariant(option)}
            className="inline-flex cursor-pointer items-center rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal whitespace-nowrap text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-muted"
          >
            {option}
          </button>
        ))}
        <span className="font-dotmatrix text-xs text-muted-foreground">
          ACTIVE / {active.toUpperCase()} · VARIANT / {variant.toUpperCase()}
        </span>
      </div>
    </div>
  )
}

export default TopBarExample
