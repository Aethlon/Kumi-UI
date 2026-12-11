import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavSection } from "./nav-section"

describe("NavSection", () => {
  it("renders a labelled group with description, action and rows", () => {
    render(
      <NavSection
        label="Library"
        description="Shared drive files"
        action={<span className="font-dotmatrix text-xs">03</span>}
      >
        <a href="/files">Files</a>
      </NavSection>,
    )
    const group = screen.getByRole("group", { name: "Library" })
    expect(group.getAttribute("data-slot")).toBe("nav-section")
    expect(screen.getByText("Shared drive files")).toBeTruthy()
    expect(screen.getByText("03")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
  })

  it("wires aria-describedby from the label to the description", () => {
    render(
      <NavSection label="Library" description="Shared drive files">
        <a href="/files">Files</a>
      </NavSection>,
    )
    const group = screen.getByRole("group", { name: "Library" })
    const describedBy = group.getAttribute("aria-describedby")
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy ?? "")?.textContent).toBe("Shared drive files")
  })

  it("renders rows without a header when no label, description or action is given", () => {
    const { container } = render(
      <NavSection>
        <a href="/files">Files</a>
      </NavSection>,
    )
    expect(container.querySelector('[data-slot="nav-section-header"]')).toBeNull()
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
  })

  it("applies the bordered variant classes", () => {
    const { container } = render(<NavSection variant="bordered" label="Library" />)
    const section = container.querySelector('[data-slot="nav-section"]')
    expect(section?.getAttribute("data-variant")).toBe("bordered")
    expect(section?.className).toContain("border-border/35")
    expect(section?.className).toContain("bg-card")
    expect(section?.className).toContain("rounded-2xl")
  })

  it("keeps rows interactive: active state is the consumer's to move", () => {
    const onClick = vi.fn()
    render(
      <NavSection label="Library">
        <a href="/files" onClick={onClick}>
          Files
        </a>
      </NavSection>,
    )
    fireEvent.click(screen.getByRole("link", { name: "Files" }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})
