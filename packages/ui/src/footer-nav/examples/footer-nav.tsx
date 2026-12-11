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

const LINK_IDS = columns.flatMap((column) => column.links.map((link) => link.id))

/* Living preview: a calm autoplay that cycles the active footer link. It pauses
   on hover/focus, hands over permanently on the first user interaction, and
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

export default function FooterNavDemo() {
  const [current, setCurrent] = React.useState("pricing")
  const loop = useLivingLoop(() => {
    setCurrent((id) => {
      const index = LINK_IDS.indexOf(id)
      return LINK_IDS[(index + 1) % LINK_IDS.length]!
    })
  })

  const withActive = columns.map((column) => ({
    ...column,
    links: column.links.map((link) => ({ ...link, active: link.id === current })),
  }))

  return (
    <div {...loop} className="grid w-full gap-4">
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
