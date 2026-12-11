import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NavList } from "./nav-list"

describe("NavList", () => {
  it("renders a semantic list with an accessible name", () => {
    render(
      <NavList label="Primary">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/docs">Docs</a>
        </li>
      </NavList>,
    )
    const list = screen.getByRole("list", { name: "Primary" })
    expect(list.tagName).toBe("UL")
    expect(list.getAttribute("data-slot")).toBe("nav-list")
    expect(screen.getAllByRole("listitem")).toHaveLength(2)
  })

  it("applies the horizontal orientation classes", () => {
    const { container } = render(
      <NavList orientation="horizontal" size="lg">
        <li>One</li>
      </NavList>,
    )
    const list = container.querySelector('[data-slot="nav-list"]')
    expect(list?.getAttribute("data-orientation")).toBe("horizontal")
    expect(list?.className).toContain("flex-row")
    expect(list?.className).toContain("gap-2")
  })

  it("defaults to a vertical stack", () => {
    const { container } = render(
      <NavList>
        <li>One</li>
      </NavList>,
    )
    expect(
      container.querySelector('[data-slot="nav-list"]')?.className,
    ).toContain("flex-col")
  })
})
