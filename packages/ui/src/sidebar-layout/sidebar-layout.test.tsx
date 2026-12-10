import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SidebarLayout } from "./sidebar-layout"
import Example from "./examples/sidebar-layout"

describe("SidebarLayout", () => {
  it("renders the example shell with a labelled complementary rail", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sidebar-layout"]')).toBeTruthy()
    const rail = container.querySelector('[data-slot="sidebar-layout-sidebar"]')
    expect(rail?.tagName).toBe("ASIDE")
    expect(rail?.getAttribute("aria-label")).toBe("Workspace navigation")
    expect(screen.getByRole("button", { name: "Overview" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByText("Overview panel")).toBeTruthy()
  })

  it("switches the active section from the rail", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Queue" }))
    expect(screen.getByRole("button", { name: "Queue" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByText("Queue panel")).toBeTruthy()
  })

  it("collapses the rail content from the toggle", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    const rail = container.querySelector('[data-slot="sidebar-layout-sidebar"]')
    expect(rail?.getAttribute("data-collapsed")).toBe("true")
    expect(screen.queryByRole("button", { name: "Overview" })).toBeNull()
  })

  it("renders the rail at the end when position is end", () => {
    const { container } = render(
      <SidebarLayout position="end" sidebar={<span>Rail end</span>}>
        Main
      </SidebarLayout>,
    )
    const shell = container.querySelector('[data-slot="sidebar-layout"]')
    expect(shell?.getAttribute("data-position")).toBe("end")
    expect(screen.getByText("Rail end")).toBeTruthy()
    expect(screen.getByText("Main")).toBeTruthy()
  })
})
