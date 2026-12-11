/* Generated smoke test plus interaction coverage: renders the canonical
   example from ./examples in jsdom and checks that its aria references
   resolve, then asserts the primary navigation state contract. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Navbar } from "./navbar"
import Example from "./examples/navbar"

const Story = () => <Example />

describe("navbar", () => {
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

  it("marks the active link and keeps every link reachable on small screens", () => {
    const { container } = render(
      <Navbar links={[{ label: "Runs", href: "/runs", active: true }, { label: "Relays", href: "/relays" }]} />,
    )
    const active = screen.getByRole("link", { name: /Runs/ })
    expect(active.getAttribute("aria-current")).toBe("page")
    expect(active.getAttribute("data-active")).toBe("true")
    expect(active.className).toContain("min-h-11")
    const indicator = container.querySelector('[data-slot="navbar-link-indicator"]')
    expect(indicator?.className).toContain("bg-brand")
    expect(indicator?.className).toContain("scale-x-100")
    // Links stay in the tab order at 390px instead of hiding behind a hover affordance.
    const nav = screen.getByRole("navigation", { name: "Primary" })
    expect(nav.className).toContain("overflow-x-auto")
    expect(screen.getByRole("link", { name: /Relays/ })).toBeTruthy()
  })

  it("example cycles the active link and stays static under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("link", { name: /Runs/ }).getAttribute("aria-current")).toBe("page")
    fireEvent.pointerDown(container.firstElementChild as Element)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
