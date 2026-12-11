import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SiteFooter } from "./site-footer"
import type { SiteFooterColumn } from "./site-footer.types"

const columns: SiteFooterColumn[] = [
  {
    id: "product",
    label: "Product",
    links: [
      { id: "features", label: "Features", href: "/features" },
      { id: "pricing", label: "Pricing", href: "/pricing", active: true },
    ],
  },
]

describe("SiteFooter", () => {
  it("renders brand, columns and the legal row with real anchors", () => {
    render(
      <SiteFooter
        brandHref="/"
        brandLabel="Acme"
        description="Ship with agents."
        columns={columns}
        legalItems={[{ id: "privacy", label: "Privacy", href: "/privacy" }]}
        copyright="© 2026 Acme, Inc."
      />,
    )
    expect(screen.getByRole("link", { name: /Acme/ }).getAttribute("href")).toBe("/")
    expect(screen.getByText("Ship with agents.")).toBeTruthy()
    expect(screen.getByText("Product")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Features" }).getAttribute("href")).toBe("/features")
    expect(screen.getByRole("link", { name: "Privacy" }).getAttribute("href")).toBe("/privacy")
    expect(screen.getByText("© 2026 Acme, Inc.")).toBeTruthy()
  })

  it("marks only the active link with aria-current=page", () => {
    render(<SiteFooter columns={columns} />)
    expect(screen.getByRole("link", { name: "Pricing" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: "Features" }).getAttribute("aria-current")).toBeNull()
  })

  it("marks the active link with a brand underline (indicator only) and gives links touch targets", () => {
    render(<SiteFooter columns={columns} />)
    const active = screen.getByRole("link", { name: "Pricing" })
    expect(active.className).toContain("decoration-brand")
    expect(active.className).toContain("text-foreground")
    expect(active.className).not.toContain("text-brand")
    expect(screen.getByRole("link", { name: "Features" }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("stacks columns to one column on narrow screens", () => {
    const { container } = render(<SiteFooter columns={columns} />)
    const area = container.querySelector('[data-slot="site-footer-columns"]')
    expect(area?.querySelector("div")?.className).toContain("grid-cols-1")
    expect(container.querySelector('[data-slot="site-footer"]')?.tagName).toBe("FOOTER")
  })

  it("reports clicks through onNavigate", () => {
    const onNavigate = vi.fn()
    render(<SiteFooter columns={columns} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole("link", { name: "Features" }))
    expect(onNavigate).toHaveBeenCalledOnce()
    expect(onNavigate.mock.calls[0]?.[0].id).toBe("features")
  })
})
