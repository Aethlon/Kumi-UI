import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/agent-sequence"

describe("agent-sequence", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("exposes every hop as a keyboard-operable button with a 44px hit area", () => {
    const { container } = render(<Example />)
    const hops = screen.getAllByRole("button", { name: /Hop \d+:/ })
    expect(hops.length).toBe(8)
    for (const hop of hops) expect(hop.getAttribute("tabindex")).toBe("0")
    const hitAreas = container.querySelectorAll('svg rect[fill="transparent"]')
    expect(hitAreas.length).toBe(8)
    expect(hitAreas[0]?.getAttribute("height")).toBe("44")
  })

  it("selects a hop by click and by keyboard, and resets to the first hop", () => {
    render(<Example />)
    const hop1 = screen.getByRole("button", { name: /Hop 1:/ })
    const hop3 = screen.getByRole("button", { name: /Hop 3:/ })
    const hop5 = screen.getByRole("button", { name: /Hop 5:/ })

    fireEvent.click(hop3)
    expect(hop3.getAttribute("aria-pressed")).toBe("true")
    expect(hop1.getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText(/orchestrator → coder/)).toBeTruthy()

    fireEvent.keyDown(hop5, { key: "Enter" })
    expect(hop5.getAttribute("aria-pressed")).toBe("true")
    expect(hop3.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(screen.getByRole("button", { name: "Reset sequence" }))
    expect(hop1.getAttribute("aria-pressed")).toBe("true")
  })

  it("stages message hops on mount and tweens the active hop", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("svg g.s02-list-in")).toBeTruthy()
    const hop = screen.getByRole("button", { name: /Hop 1:/ })
    expect(hop.getAttribute("class")).toContain("transition-opacity")
    expect(hop.getAttribute("class")).toContain("duration-200")
  })
})
