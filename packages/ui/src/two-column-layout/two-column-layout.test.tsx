import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TwoColumnLayout } from "./two-column-layout"
import Example from "./examples/two-column-layout"

describe("TwoColumnLayout", () => {
  it("renders lead and trail columns in the example", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-variant")).toBe("lead")
    expect(container.querySelector('[data-slot="two-column-layout-lead"]')?.textContent).toContain(
      "primary reading flow",
    )
    expect(container.querySelector('[data-slot="two-column-layout-trail"]')?.textContent).toContain(
      "Side notes",
    )
    expect(screen.getByText("Ratio / lead")).toBeTruthy()
  })

  it("switches ratio and acknowledges from the trail", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Equal" }))
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-variant")).toBe("equal")

    const acknowledge = screen.getByRole("button", { name: "Acknowledge" })
    fireEvent.click(acknowledge)
    expect(acknowledge.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Acknowledged" })).toBeTruthy()
  })

  it("renders children in the lead when lead is not supplied", () => {
    render(<TwoColumnLayout>Only child</TwoColumnLayout>)
    expect(screen.getByText("Only child")).toBeTruthy()
  })

  it("applies the reverse order classes", () => {
    const { container } = render(
      <TwoColumnLayout reverse lead={<span>Lead</span>} trail={<span>Trail</span>} />,
    )
    const root = container.querySelector('[data-slot="two-column-layout"]')
    expect(root?.getAttribute("data-reverse")).toBe("true")
    const lead = container.querySelector('[data-slot="two-column-layout-lead"]')
    expect(lead?.className).toContain("md:order-2")
  })
})
