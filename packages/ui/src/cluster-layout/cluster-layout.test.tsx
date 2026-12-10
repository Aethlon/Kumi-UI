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

  it("toggles tags and hands the living loop over", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")

    const tag = screen.getByRole("button", { name: "Telemetry" })
    expect(tag.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(tag)
    expect(tag.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/2 selected/i)).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("applies alignment and gap classes", () => {
    const { container } = render(<ClusterLayout align="end" justify="center" size="lg" />)
    const cluster = container.querySelector('[data-slot="cluster-layout"]')
    expect(cluster?.className).toContain("items-end")
    expect(cluster?.className).toContain("justify-center")
    expect(cluster?.className).toContain("flex-wrap")
  })
})
