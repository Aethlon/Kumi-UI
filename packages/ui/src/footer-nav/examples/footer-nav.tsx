import * as React from "react"

import { FooterNav, type FooterNavColumn } from "@kumi/ui/footer-nav"

const columns: FooterNavColumn[] = [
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

export default function FooterNavDemo() {
  const [current, setCurrent] = React.useState("pricing")

  const withActive = columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, active: link.id === current })),
  }))

  return (
    <div className="grid w-full gap-4">
      <FooterNav
        columns={withActive}
        onNavigate={(link, event) => {
          event.preventDefault()
          setCurrent(link.id)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {current.toUpperCase()} · COLUMNS STACK AT 390PX
      </p>
    </div>
  )
}
