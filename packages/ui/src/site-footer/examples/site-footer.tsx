import * as React from "react"
import { LayoutGridIcon as SquaresFour } from "@kumi/icons"

import { Badge } from "../../badge/badge"
import { SiteFooter, type SiteFooterColumn, type SiteFooterLink } from "@kumi/ui/site-footer"

const columns: SiteFooterColumn[] = [
  {
    id: "product",
    label: "Product",
    links: [
      { id: "features", label: "Features", href: "/features" },
      { id: "pricing", label: "Pricing", href: "/pricing" },
      { id: "changelog", label: "Changelog", href: "/changelog" },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    links: [
      { id: "docs", label: "Docs", href: "/docs" },
      { id: "guides", label: "Guides", href: "/guides" },
      { id: "support", label: "Support", href: "/support" },
    ],
  },
  {
    id: "company",
    label: "Company",
    links: [
      { id: "about", label: "About", href: "/about" },
      { id: "careers", label: "Careers", href: "/careers" },
      { id: "contact", label: "Contact", href: "/contact" },
    ],
  },
]

const legal: SiteFooterLink[] = [
  { id: "privacy", label: "Privacy", href: "/privacy" },
  { id: "terms", label: "Terms", href: "/terms" },
  { id: "cookies", label: "Cookies", href: "/cookies" },
]

const LINK_IDS = columns.flatMap((column) => column.links.map((link) => link.id))

/* Living preview: a calm autoplay of the active footer link. It pauses on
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

export function SiteFooterExample() {
  const [current, setCurrent] = React.useState("pricing")
  const currentRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    currentRef.current = (currentRef.current + 1) % LINK_IDS.length
    setCurrent(LINK_IDS[currentRef.current])
  })

  const withActive = columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, active: link.id === current })),
  }))

  return (
    <div {...loop.loopProps} className="grid w-full gap-3">
      <SiteFooter
        brandHref="/"
        brandLabel="Acme"
        brandMeta="WS-01"
        brandMark={<SquaresFour weight="light" />}
        description="The workspace where teams ship with agents."
        meta={`ACTIVE / ${current.toUpperCase()}`}
        columns={withActive}
        legalItems={legal}
        copyright="© 2026 Acme, Inc."
        actions={<Badge variant="secondary">v2.4.0</Badge>}
        onNavigate={(link, event) => {
          event.preventDefault()
          setCurrent(link.id)
          currentRef.current = LINK_IDS.indexOf(link.id)
        }}
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        COLUMNS STACK AT 390PX · LEGAL ROW WRAPS BELOW SM
      </p>
    </div>
  )
}

export default SiteFooterExample
