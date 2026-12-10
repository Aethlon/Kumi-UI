import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FooterNav } from "./footer-nav"
import type { FooterNavColumn } from "./footer-nav.types"

const columns: FooterNavColumn[] = [
  {
    id: "product",
    label: "Product",
    links: [
      { id: "features", label: "Features", href: "/features" },
      { id: "pricing", label: "Pricing", href: "/pricing", active: true },
    ],
  },
  {
    id: "company",
    label: "Company",
    links: [{ id: "about", label: "About", href: "/about" }],
  },
]

describe("FooterNav", () => {
  it("renders labelled columns with real anchors", () => {
    render(<FooterNav columns={columns} />)
    expect(screen.getByRole("navigation", { name: "Footer" })).toBeTruthy()
    expect(screen.getByText("Product")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Features" }).getAttribute("href")).toBe(
      "/features",
    )
  })

  it("marks the active link with aria-current=page", () => {
    render(<FooterNav columns={columns} />)
    expect(screen.getByRole("link", { name: "Pricing" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByRole("link", { name: "About" }).getAttribute("aria-current")).toBeNull()
  })

  it("falls back to a flat item list", () => {
    render(<FooterNav items={columns[1].links} layout="inline" />)
    expect(screen.getByRole("link", { name: "About" })).toBeTruthy()
    expect(screen.queryByText("Company")).toBeNull()
  })

  it("reports clicks through onNavigate", () => {
    const onNavigate = vi.fn()
    render(<FooterNav columns={columns} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole("link", { name: "Features" }))
    expect(onNavigate).toHaveBeenCalledOnce()
    expect(onNavigate.mock.calls[0]?.[0].id).toBe("features")
  })
})
