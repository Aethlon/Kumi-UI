/* Generated smoke test plus interaction coverage: renders the canonical
   example from ./examples in jsdom and checks that its aria references
   resolve, then asserts the primary selection state contract. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NavigationRail } from "./navigation-rail"
import Example from "./examples/navigation-rail"

const Story = () => <Example />

const ITEMS = [
  { id: "home", label: "Home", icon: <span>H</span> },
  { id: "runs", label: "Runs", icon: <span>R</span> },
]

describe("navigation-rail", () => {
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

  it("moves aria-current and the brand edge indicator on select", () => {
    render(<NavigationRail items={ITEMS} defaultValue="home" />)
    const home = screen.getByRole("button", { name: "Home" })
    const runs = screen.getByRole("button", { name: "Runs" })
    expect(home.getAttribute("aria-current")).toBe("page")
    expect(home.className).toContain("size-11")
    expect(home.className).toContain("active:scale-[0.98]")

    fireEvent.click(runs)
    expect(runs.getAttribute("aria-current")).toBe("page")
    expect(home.getAttribute("aria-current")).toBeNull()
    const activeIndicator = runs.querySelector("span[aria-hidden]")
    expect(activeIndicator?.className).toContain("bg-brand")
    expect(activeIndicator?.className).toContain("scale-y-100")
    const inactiveIndicator = home.querySelector("span[aria-hidden]")
    expect(inactiveIndicator?.className).toContain("scale-y-0")
    expect(inactiveIndicator?.className).toContain("group-focus-visible:scale-y-50")
  })

  it("example stays static under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
