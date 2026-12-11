/* Renders the canonical example from ./examples in jsdom, checks its aria
   references resolve, and covers the primary toggle interaction. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/setup-guide"

const Story = () => <Example />

describe("setup-guide", () => {
  it("renders its canonical example with progress state", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
    expect(screen.getByText("2/5 complete")).toBeTruthy()
    const section = container.querySelector('[data-slot="setup-guide"]')
    expect(section?.getAttribute("data-complete-pct")).toBe("40")
    expect(section?.getAttribute("data-done-count")).toBe("2")
    const trigger = screen.getByRole("button", { name: /Workspace/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("hover:bg-accent/60")
    expect(trigger.className).toContain("focus-visible:ring-3")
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

  it("toggles a task, updates progress, and keeps rows at 44px", () => {
    const { container } = render(<Story />)
    const checkbox = screen.getByRole("checkbox", { name: "Set default notifications" })
    expect(checkbox.getAttribute("aria-checked")).toBe("false")
    const row = checkbox.closest("li")
    expect(row?.className).toContain("min-h-11")
    expect(row?.getAttribute("data-done")).toBeNull()
    fireEvent.click(checkbox)
    expect(screen.getByRole("checkbox", { name: "Set default notifications" }).getAttribute("aria-checked")).toBe(
      "true",
    )
    expect(screen.getByText("3/5 complete")).toBeTruthy()
    const section = container.querySelector('[data-slot="setup-guide"]')
    expect(section?.getAttribute("data-complete-pct")).toBe("60")
    expect(section?.getAttribute("data-done-count")).toBe("3")
  })

  it("collapses a group through its trigger", () => {
    render(<Story />)
    const trigger = screen.getByRole("button", { name: /Team/ })
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(trigger)
    expect(screen.getByRole("button", { name: /Team/ }).getAttribute("aria-expanded")).toBe("false")
  })

  it("renders the living example and hands over on interaction", () => {
    const { container } = render(<Story />)
    const wrap = container.querySelector("[data-autoplay]")
    // The jsdom setup reports prefers-reduced-motion, so the loop is static.
    expect(wrap?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(wrap as Element)
    expect(wrap?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
