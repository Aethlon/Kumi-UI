import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavLink } from "./nav-link"

describe("NavLink", () => {
  it("renders a real anchor with the href passthrough", () => {
    render(<NavLink href="/docs">Docs</NavLink>)
    const link = screen.getByRole("link", { name: "Docs" })
    expect(link.getAttribute("href")).toBe("/docs")
    expect(link.getAttribute("data-slot")).toBe("nav-link")
  })

  it("marks the active link with aria-current=page", () => {
    render(
      <NavLink href="/docs" active>
        Docs
      </NavLink>,
    )
    expect(screen.getByRole("link", { name: "Docs" }).getAttribute("aria-current")).toBe(
      "page",
    )
  })

  it("opens external links in a new tab with a safe rel", () => {
    render(
      <NavLink href="https://example.com" external>
        Example
      </NavLink>,
    )
    const link = screen.getByRole("link", { name: /Example/ })
    expect(link.getAttribute("target")).toBe("_blank")
    expect(link.getAttribute("rel")).toContain("noopener")
  })

  it("renders disabled links inert and swallows clicks", () => {
    const onClick = vi.fn()
    const { container } = render(
      <NavLink href="/docs" disabled onClick={onClick}>
        Docs
      </NavLink>,
    )
    // No href, so it is not a link role — query the anchor element directly.
    const link = container.querySelector('a[data-slot="nav-link"]')
    expect(link).toBeTruthy()
    expect(link?.getAttribute("href")).toBeNull()
    expect(link?.getAttribute("aria-disabled")).toBe("true")
    if (link) fireEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("carries the active state on a brand indicator, not on the label text", () => {
    const { container } = render(
      <NavLink href="/docs" active>
        Docs
      </NavLink>,
    )
    const link = screen.getByRole("link", { name: "Docs" })
    expect(link.getAttribute("data-active")).toBe("true")
    expect(link.className).toContain("min-h-11")
    expect(link.className).not.toContain("text-brand")
    const indicator = container.querySelector('[data-slot="nav-link-indicator"]')
    expect(indicator?.className).toContain("bg-brand")
    expect(indicator?.className).toContain("scale-x-100")
    expect(indicator?.className).toContain("opacity-100")
  })

  it("fires onClick for enabled links", () => {
    const onClick = vi.fn()
    render(
      <NavLink href="/docs" onClick={onClick}>
        Docs
      </NavLink>,
    )
    fireEvent.click(screen.getByRole("link", { name: "Docs" }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
