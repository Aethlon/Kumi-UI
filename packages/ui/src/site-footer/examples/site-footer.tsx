import * as React from "react"
import { SquaresFour } from "@phosphor-icons/react"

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

export function SiteFooterExample() {
  const [current, setCurrent] = React.useState("pricing")

  const withActive = columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, active: link.id === current })),
  }))

  return (
    <div className="grid w-full gap-3">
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
        }}
      />
      <p className="font-dotmatrix text-xs font-normal text-muted-foreground">
        COLUMNS STACK AT 390PX · LEGAL ROW WRAPS BELOW SM
      </p>
    </div>
  )
}

export default SiteFooterExample
