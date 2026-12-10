import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/escalation-card"

describe("escalation-card", () => {
  it("renders the severity and run context", () => {
    render(<Example />)
    expect(screen.getAllByText("HIGH").length).toBeGreaterThan(0)
    expect(screen.getByText("RUN-1842")).toBeTruthy()
  })

  it("acknowledging collapses to a resolved line and reports it", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(screen.getByText(/Acknowledged by Maya Chen/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /Undo/ })).toBeTruthy()
  })

  it("escalating further reports the escalation", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Escalate further/ }))
    expect(screen.getByText(/Escalated further — duty lead paged/)).toBeTruthy()
  })

  it("tweens between the pending and resolved regions, and undoes back", () => {
    const { container } = render(<Example />)
    const card = () => container.querySelector('[data-slot="escalation-card"]') as HTMLElement
    expect(card().getAttribute("data-phase")).toBe("pending")

    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }))
    expect(card().getAttribute("data-phase")).toBe("acknowledged")
    const regions = card().querySelectorAll("[data-open]")
    expect(regions[0]?.getAttribute("data-open")).toBe("false")
    expect(regions[0]?.hasAttribute("inert")).toBe(true)
    expect(regions[1]?.getAttribute("data-open")).toBe("true")
    expect(card().querySelector(".s02-check-pop")).toBeTruthy()
    expect(card().querySelector('[data-open="true"]')?.className).toContain("grid-rows-[1fr]")

    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(card().getAttribute("data-phase")).toBe("pending")
  })

  it("keeps 44px action targets and eased severity transitions", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: "Acknowledge" }).className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="escalation-card"] [class*="transition-colors"]')).toBeTruthy()
    // high severity carries the orange hue on the pill and icon tile, with "HIGH" printed
    expect(container.querySelector('[data-slot="escalation-card"] [class*="rx-orange"]')).toBeTruthy()
    expect(screen.getAllByText("HIGH").length).toBeGreaterThan(0)
  })
})
