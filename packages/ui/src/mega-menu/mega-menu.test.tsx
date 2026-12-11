import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MegaMenu } from "./mega-menu"
import Example from "./examples/mega-menu"

const GROUPS = [
  {
    heading: "Platform",
    links: [
      { label: "Relays", description: "Live fleet and health" },
      { label: "Runs", description: "Agent executions in flight" },
    ],
  },
]

describe("MegaMenu", () => {
  it("opens on trigger click, expands it and rotates the chevron", () => {
    render(<MegaMenu label="Platform" groups={GROUPS} />)
    const trigger = screen.getByRole("button", { name: "Platform" })
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("link", { name: /Relays/ })).toBeTruthy()
    const rotated = Array.from(trigger.querySelectorAll("svg")).some((icon) =>
      icon.getAttribute("class")?.includes("rotate-180"),
    )
    expect(rotated).toBe(true)
  })

  it("opens on hover intent over the wrapper", () => {
    const { container } = render(<MegaMenu label="Platform" groups={GROUPS} />)
    const wrapper = container.querySelector('[data-slot="mega-menu"]')
    expect(wrapper).toBeTruthy()
    fireEvent.mouseEnter(wrapper as Element)
    expect(screen.getByRole("link", { name: /Runs/ })).toBeTruthy()
  })

  it("gives links and the promo action 44px touch targets with a focus tint", () => {
    render(
      <MegaMenu
        label="Platform"
        groups={GROUPS}
        promo={{ text: "New scheduled runs", ctaLabel: "See what's new" }}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Platform" }))
    const link = screen.getByRole("link", { name: /Relays/ })
    expect(link.className).toContain("min-h-11")
    expect(link.className).toContain("focus-visible:bg-muted")
    const promo = screen.getByRole("link", { name: /See what's new/ })
    expect(promo.className).toContain("min-h-11")
  })

  it("closes when a link is activated and reports the close", () => {
    const onOpenChange = vi.fn()
    render(<MegaMenu label="Platform" groups={GROUPS} onOpenChange={onOpenChange} />)
    const trigger = screen.getByRole("button", { name: "Platform" })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("link", { name: /Relays/ }))
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("renders the living example statically under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("PANEL / CLOSED")).toBeTruthy()
  })
})
