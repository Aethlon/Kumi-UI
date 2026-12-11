import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NavPanel } from "./nav-panel"

describe("NavPanel", () => {
  it("renders title, description, actions, body and footer", () => {
    render(
      <NavPanel
        title="Workspace"
        description="3 projects"
        actions={<span className="font-dotmatrix text-xs">02</span>}
        footer={<a href="/settings">Workspace settings</a>}
      >
        <a href="/">Home</a>
      </NavPanel>,
    )
    const panel = screen.getByText("Workspace").closest('[data-slot="nav-panel"]')
    expect(panel).toBeTruthy()
    expect(screen.getByText("3 projects")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy()
    expect(screen.getByRole("link", { name: "Workspace settings" })).toBeTruthy()
  })

  it("renders a bare panel without a header", () => {
    const { container } = render(<NavPanel>Body only</NavPanel>)
    expect(container.querySelector('[data-slot="nav-panel"]')).toBeTruthy()
    expect(screen.getByText("Body only")).toBeTruthy()
  })

  it("applies variant and size classes", () => {
    const { container } = render(<NavPanel variant="inset" size="lg">x</NavPanel>)
    const panel = container.querySelector('[data-slot="nav-panel"]')
    expect(panel?.getAttribute("data-variant")).toBe("inset")
    expect(panel?.getAttribute("data-size")).toBe("lg")
    expect(panel?.className).toContain("bg-muted/40")
    expect(panel?.className).toContain("p-4")
  })
})
