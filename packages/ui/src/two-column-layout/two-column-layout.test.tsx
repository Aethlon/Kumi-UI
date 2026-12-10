import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TwoColumnLayout } from "./two-column-layout"
import Example from "./examples/two-column-layout"

describe("TwoColumnLayout", () => {
  it("renders lead and trail columns in the example", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-variant")).toBe("lead")
    expect(root?.getAttribute("data-size")).toBe("default")
    expect(root?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="two-column-layout-lead"]')?.textContent).toContain(
      "primary reading flow",
    )
    expect(container.querySelector('[data-slot="two-column-layout-trail"]')?.textContent).toContain(
      "Side notes",
    )
    expect(screen.getByText("Ratio / Lead wide")).toBeTruthy()
  })

  it("acknowledges from the trail", () => {
    render(<Example />)
    const acknowledge = screen.getByRole("button", { name: "Acknowledge" })
    expect(acknowledge.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(acknowledge)
    expect(acknowledge.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Acknowledged" })).toBeTruthy()
  })

  it("switches ratio through the variant prop", () => {
    const { container } = render(
      <TwoColumnLayout variant="equal" lead={<span>Lead</span>} trail={<span>Trail</span>} />,
    )
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-variant")).toBe("equal")
    expect(root?.className).toContain("md:grid-cols-2")
  })

  it("renders children in the lead when lead is not supplied", () => {
    render(<TwoColumnLayout>Only child</TwoColumnLayout>)
    expect(screen.getByText("Only child")).toBeTruthy()
  })

  it("keeps source order lead-then-trail when reversed", () => {
    const { container } = render(
      <TwoColumnLayout reverse lead={<span>Lead</span>} trail={<span>Trail</span>} />,
    )
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-reverse")).toBe("true")
    const lead = container.querySelector('[data-slot="two-column-layout-lead"]')
    expect(lead?.className).toContain("md:order-2")
    const slots = Array.from(root?.children ?? []).map((child) =>
      child.getAttribute("data-slot"),
    )
    expect(slots).toEqual([
      "two-column-layout-lead",
      "two-column-layout-trail",
    ])
  })

  it("parks the living loop under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
