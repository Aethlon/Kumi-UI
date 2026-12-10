import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SiteHeader } from "./site-header"

describe("SiteHeader", () => {
  it("renders the composite brand as a real anchor", () => {
    render(<SiteHeader brandHref="/" brandLabel="Acme" brandMeta="WS-01" />)
    const brand = screen.getByRole("link", { name: /Acme/ })
    expect(brand.getAttribute("href")).toBe("/")
    expect(screen.getByText("WS-01")).toBeTruthy()
  })

  it("renders brand, nav, meta and actions slots inside a sticky header", () => {
    const { container } = render(
      <SiteHeader
        brand={<span>Brand slot</span>}
        nav={<a href="/docs">Docs</a>}
        meta="BUILD 42"
        actions={<button type="button">Sign in</button>}
      />,
    )
    const header = container.querySelector('[data-slot="site-header"]')
    expect(header?.tagName).toBe("HEADER")
    expect(header?.className).toContain("sticky")
    expect(screen.getByText("Brand slot")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Docs" })).toBeTruthy()
    expect(screen.getByText("BUILD 42")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy()
  })

  it("toggles the mobile panel with aria-expanded staying in sync", () => {
    const onMenuOpenChange = vi.fn()
    render(
      <SiteHeader
        brandLabel="Acme"
        brandHref="/"
        mobileNav={<a href="/settings">Settings</a>}
        onMenuOpenChange={onMenuOpenChange}
      />,
    )
    const toggle = screen.getByRole("button", { name: "Open navigation" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("link", { name: "Settings" })).toBeNull()

    fireEvent.click(toggle)
    expect(onMenuOpenChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("link", { name: "Settings" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Close navigation" }).getAttribute("aria-expanded")).toBe(
      "true",
    )
  })

  it("honours a controlled open panel and the bare variant", () => {
    const { container } = render(
      <SiteHeader variant="bare" sticky={false} menuOpen mobileNav={<a href="/x">X</a>} />,
    )
    expect(screen.getByRole("link", { name: "X" })).toBeTruthy()
    const header = container.querySelector('[data-slot="site-header"]')
    expect(header?.className).toContain("border-transparent")
    expect(header?.className).not.toContain("sticky")
  })
})
