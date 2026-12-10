import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ClusterLayout } from "./cluster-layout"
import Example from "./examples/cluster-layout"

describe("ClusterLayout", () => {
  it("renders the example tags with start justification", () => {
    const { container } = render(<Example />)
    const cluster = container.querySelector('[data-slot="cluster-layout"]')
    expect(cluster?.getAttribute("data-justify")).toBe("start")
    expect(screen.getByRole("button", { name: "Routing" })).toBeTruthy()
    expect(screen.getByText(/1 selected/i)).toBeTruthy()
  })

  it("changes justification and toggles tags", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Spread" }))
    const cluster = container.querySelector('[data-slot="cluster-layout"]')
    expect(cluster?.getAttribute("data-justify")).toBe("between")

    const tag = screen.getByRole("button", { name: "Telemetry" })
    expect(tag.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(tag)
    expect(tag.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/2 selected/i)).toBeTruthy()
  })

  it("applies alignment and gap classes", () => {
    const { container } = render(<ClusterLayout align="end" justify="center" size="lg" />)
    const cluster = container.querySelector('[data-slot="cluster-layout"]')
    expect(cluster?.className).toContain("items-end")
    expect(cluster?.className).toContain("justify-center")
    expect(cluster?.className).toContain("flex-wrap")
  })
})
