import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CollapseToggle } from "./collapse-toggle"
import Example from "./examples/collapse-toggle"

describe("CollapseToggle", () => {
  it("renders the example collapsed with an Expand name", () => {
    render(<Example />)
    const toggle = screen.getByRole("button", { name: "Expand Run details" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
  })

  it("toggles aria-expanded, name and callback", () => {
    const onExpandedChange = vi.fn()
    render(<CollapseToggle label="Advanced" onExpandedChange={onExpandedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand Advanced" }))
    expect(onExpandedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Collapse Advanced" }).getAttribute("aria-expanded")).toBe("true")
  })

  it("honors controlled state, controlsId and disabled", () => {
    render(<CollapseToggle label="Logs" expanded controlsId="logs" disabled />)
    const toggle = screen.getByRole("button", { name: "Collapse Logs" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.getAttribute("aria-controls")).toBe("logs")
    expect((toggle as HTMLButtonElement).disabled).toBe(true)
  })

  it("animates the example region with grid rows and exposes data-expanded", () => {
    const { container } = render(<Example />)
    const region = container.querySelector('[data-slot="collapse-toggle-region"]') as HTMLElement
    expect(region.style.gridTemplateRows).toBe("0fr")
    expect(region.className).toContain("transition-[grid-template-rows,opacity]")

    const toggle = screen.getByRole("button", { name: "Expand Run details" })
    expect(toggle.getAttribute("data-expanded")).toBeNull()
    fireEvent.click(toggle)
    expect(region.style.gridTemplateRows).toBe("1fr")
    expect(screen.getByRole("button", { name: "Collapse Run details" }).getAttribute("data-expanded")).toBe("true")
    expect(screen.getByText("SECTION / OPEN")).toBeTruthy()
  })

  it("rotates the chevron with an eased tween", () => {
    render(<CollapseToggle label="Logs" />)
    const toggle = screen.getByRole("button", { name: "Expand Logs" })
    const chevron = toggle.querySelector("svg")
    expect(chevron?.className.baseVal ?? chevron?.getAttribute("class") ?? "").toContain("-rotate-90")
    fireEvent.click(toggle)
    const expandedToggle = screen.getByRole("button", { name: "Collapse Logs" })
    const expandedChevron = expandedToggle.querySelector("svg")
    expect(
      expandedChevron?.className.baseVal ?? expandedChevron?.getAttribute("class") ?? "",
    ).toContain("rotate-0")
    expect(expandedChevron?.className.baseVal ?? expandedChevron?.getAttribute("class") ?? "").toContain(
      "duration-200",
    )
  })

  it("exposes data-slot", () => {
    const { container } = render(<CollapseToggle />)
    expect(container.querySelector('[data-slot="collapse-toggle"]')).toBeTruthy()
  })
})
