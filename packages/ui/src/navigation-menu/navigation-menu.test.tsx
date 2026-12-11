/* Generated smoke test plus interaction coverage: renders the canonical
   example from ./examples in jsdom and checks that its aria references
   resolve, then asserts the primary open/close state contract. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavigationMenu } from "./navigation-menu"
import Example from "./examples/navigation-menu"

const Story = () => <Example />

const ITEMS = [
  {
    label: "Platform",
    links: [
      { label: "Relays", description: "Live fleet and health" },
      { label: "Runs", description: "Agent executions in flight" },
    ],
  },
  {
    label: "Company",
    links: [{ label: "About", description: "What Kumi is building" }],
  },
]

describe("navigation-menu", () => {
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

  it("opens on click with staged data-open state and closes on Escape through data-closed", () => {
    const { container } = render(<NavigationMenu items={ITEMS} />)
    const trigger = screen.getByRole("button", { name: /Platform/ })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-slot="navigation-menu-panel"]')).toBeNull()

    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const panel = container.querySelector('[data-slot="navigation-menu-panel"]')
    expect(panel?.getAttribute("data-open")).toBe("true")
    expect(panel?.className).toContain("data-open:s02-menu-in")
    expect(screen.getByRole("link", { name: /Relays/ })).toBeTruthy()

    fireEvent.keyDown(container.querySelector('[data-slot="navigation-menu"]') as Element, {
      key: "Escape",
    })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    // The panel stays mounted through its exit tween before unmounting.
    const exiting = container.querySelector('[data-slot="navigation-menu-panel"]')
    expect(exiting?.getAttribute("data-closed")).toBe("true")
    expect(exiting?.className).toContain("data-closed:s02-menu-out")
    expect(exiting?.hasAttribute("inert")).toBe(true)
  })

  it("closes on outside press and reports changes when controlled", () => {
    const onOpenIndexChange = vi.fn()
    render(<NavigationMenu items={ITEMS} openIndex={0} onOpenIndexChange={onOpenIndexChange} />)
    expect(screen.getByRole("link", { name: /Relays/ })).toBeTruthy()
    fireEvent.pointerDown(document.body)
    expect(onOpenIndexChange).toHaveBeenCalledWith(null)
  })

  it("opens on focus so keyboard users get the panel without hover", () => {
    render(<NavigationMenu items={ITEMS} />)
    const trigger = screen.getByRole("button", { name: /Company/ })
    fireEvent.focus(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("link", { name: /About/ })).toBeTruthy()
    expect(trigger.className).toContain("min-h-11")
  })

  it("example starts static under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
