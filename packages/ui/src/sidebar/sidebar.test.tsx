import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/sidebar"

const Story = () => <Example />

describe("sidebar", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("toggles expanded/collapsed state through the trigger", () => {
    const { container } = render(<Story />)
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" })
    fireEvent.click(trigger)
    expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeTruthy()
    const root = container.querySelector('[data-slot="sidebar"]')
    expect(root?.getAttribute("data-state")).toBe("collapsed")
    fireEvent.click(screen.getByRole("button", { name: "Expand sidebar" }))
    expect(screen.getByRole("button", { name: "Collapse sidebar" })).toBeTruthy()
  })

  it("marks the active menu item and gives menu buttons touch targets and press feedback", () => {
    render(<Story />)
    const active = screen.getByRole("button", { name: /telemetry/i })
    expect(active.getAttribute("data-active")).not.toBeNull()
    expect(active.className).toContain("data-active:before:scale-y-100")
    expect(active.className).toContain("pointer-coarse:min-h-11")
    expect(active.className).toContain("active:scale-[0.98]")
    expect(active.className).toContain("focus-visible:ring-3")
  })
})
